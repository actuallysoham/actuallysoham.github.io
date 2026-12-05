// Renders /siteviews/ from assets/data/siteviews.json, which a daily GitHub
// Action pulls from Google Analytics (.github/scripts/fetch_siteviews.py).
// Everything that comes from the data (paths, referrers, names) is written
// with textContent, never as HTML.
(function () {
    var root = document.getElementById('siteviews');
    if (!root) return;

    var SVG = 'http://www.w3.org/2000/svg';
    var BUCKETS = 5;
    var $ = function (id) { return document.getElementById(id); };
    var fmt = function (n) { return Number(n).toLocaleString('en-US'); };
    var plural = function (n, word) { return fmt(n) + ' ' + word + (n === 1 ? '' : 's'); };
    var tip = $('sv-tip');

    function el(tag, cls, text) {
        var node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text != null) node.textContent = text;
        return node;
    }

    function svg(tag, attrs) {
        var node = document.createElementNS(SVG, tag);
        for (var k in attrs) node.setAttribute(k, attrs[k]);
        return node;
    }

    function parseDay(s) {
        var p = s.split('-');
        return new Date(+p[0], +p[1] - 1, +p[2]);
    }

    function shortDate(s, withYear) {
        return parseDay(s).toLocaleDateString('en-US', withYear
            ? { month: 'short', day: 'numeric', year: 'numeric' }
            : { month: 'short', day: 'numeric' });
    }

    // Single-hue ramp drawn from the active theme's own ink, so the map
    // follows whichever of the five themes is on without any JS.
    function rampFill(step) {
        var pct = [18, 36, 54, 72, 90][step - 1];
        return 'color-mix(in oklab, var(--text-color) ' + pct + '%, var(--bg-light))';
    }

    // ---- tooltip ----------------------------------------------------------
    function showTip(evt, title, lines) {
        tip.textContent = '';
        tip.appendChild(el('strong', null, title));
        lines.forEach(function (l) { tip.appendChild(el('span', null, l)); });
        tip.hidden = false;
        var box = root.getBoundingClientRect();
        var x = evt.clientX - box.left;
        var y = evt.clientY - box.top;
        var w = tip.offsetWidth;
        var left = Math.min(Math.max(x - w / 2, 0), box.width - w);
        tip.style.left = left + 'px';
        tip.style.top = (y - tip.offsetHeight - 14) + 'px';
    }
    function hideTip() { tip.hidden = true; }

    // ---- pieces -----------------------------------------------------------
    function renderStats(t) {
        var host = $('sv-stats');
        [
            [t.all.views, 'views', 'all time'],
            [t.all.visitors, 'visitors', 'all time'],
            [t.d30.views, 'views', 'last 30 days'],
            [t.d30.visitors, 'visitors', 'last 30 days']
        ].forEach(function (s) {
            var tile = el('div', 'sv-stat');
            tile.appendChild(el('div', 'sv-num', fmt(s[0])));
            tile.appendChild(el('div', 'sv-label', s[1] + ' · ' + s[2]));
            host.appendChild(tile);
        });
    }

    function niceMax(v) {
        if (v <= 4) return 4;
        var mag = Math.pow(10, Math.floor(Math.log10(v)));
        var steps = [1, 2, 2.5, 5, 10];
        for (var i = 0; i < steps.length; i++) {
            if (steps[i] * mag >= v) return steps[i] * mag;
        }
        return 10 * mag;
    }

    // Bar with a rounded top and a square base on the baseline.
    function barPath(x, y, w, h, r) {
        r = Math.min(r, w / 2, h);
        return 'M' + x + ',' + (y + h) + 'V' + (y + r) +
            'Q' + x + ',' + y + ' ' + (x + r) + ',' + y +
            'H' + (x + w - r) +
            'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) +
            'V' + (y + h) + 'Z';
    }

    function renderChart(daily) {
        var host = $('sv-chart');
        host.textContent = '';
        var W = host.clientWidth || 700;
        var H = 200, padL = 34, padR = 4, padT = 10, padB = 26;
        var plotW = W - padL - padR, plotH = H - padT - padB;
        var max = niceMax(Math.max.apply(null, daily.map(function (d) { return d[1]; })));
        var slot = plotW / daily.length;
        var gap = slot > 6 ? 2 : 1;
        var s = svg('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, role: 'img',
            'aria-label': 'Daily page views over the last ' + daily.length + ' days' });

        [0, max / 2, max].forEach(function (v) {
            var y = padT + plotH - (v / max) * plotH;
            s.appendChild(svg('line', { x1: padL, x2: W - padR, y1: y, y2: y, class: v ? 'sv-grid' : 'sv-base' }));
            var t = svg('text', { x: padL - 8, y: y + 4, class: 'sv-axis', 'text-anchor': 'end' });
            t.textContent = fmt(v);
            s.appendChild(t);
        });

        var bars = [];
        daily.forEach(function (d, i) {
            var x = padL + i * slot + gap / 2;
            var h = (d[1] / max) * plotH;
            var bar = svg('path', { d: barPath(x, padT + plotH - h, slot - gap, h, 2), class: 'sv-bar' });
            if (h > 0) s.appendChild(bar);
            bars.push(bar);
            var hit = svg('rect', { x: padL + i * slot, y: padT, width: slot, height: plotH, class: 'sv-hit' });
            hit.addEventListener('pointermove', function (e) {
                bars.forEach(function (b) { b.classList.toggle('is-dim', b !== bar); });
                showTip(e, shortDate(d[0], true), [plural(d[1], 'view'), plural(d[2], 'visitor')]);
            });
            hit.addEventListener('pointerleave', function () {
                bars.forEach(function (b) { b.classList.remove('is-dim'); });
                hideTip();
            });
            s.appendChild(hit);
        });

        [0, Math.floor((daily.length - 1) / 2), daily.length - 1].forEach(function (i, k) {
            var t = svg('text', { x: padL + (i + 0.5) * slot, y: H - 6, class: 'sv-axis',
                'text-anchor': ['start', 'middle', 'end'][k] });
            if (k === 0) t.setAttribute('x', padL);
            if (k === 2) t.setAttribute('x', W - padR);
            t.textContent = shortDate(daily[i][0]);
            s.appendChild(t);
        });

        host.appendChild(s);
    }

    function renderMap(map, countries) {
        var byCode = {};
        countries.forEach(function (c) { byCode[c[0]] = c; });
        var max = countries.reduce(function (m, c) { return Math.max(m, c[2]); }, 0);
        var step = function (v) {
            return v <= 0 ? 0 : Math.max(1, Math.ceil(Math.log(v + 1) / Math.log(max + 1) * BUCKETS));
        };

        var s = svg('svg', { viewBox: '0 0 ' + map.w + ' ' + map.h, role: 'img',
            'aria-label': 'World map of visitors by country' });
        Object.keys(map.c).forEach(function (code) {
            var name = map.c[code][0];
            var row = byCode[code];
            var p = svg('path', { d: map.c[code][1], class: 'sv-country' });
            if (row && row[2] > 0) {
                p.style.fill = rampFill(step(row[2]));
                p.classList.add('has-data');
            }
            p.addEventListener('pointermove', function (e) {
                showTip(e, name, row ? [plural(row[2], 'visitor'), plural(row[3], 'view')] : ['No visits yet']);
            });
            p.addEventListener('pointerleave', hideTip);
            s.appendChild(p);
        });
        $('sv-map').appendChild(s);

        var scale = $('sv-scale');
        scale.appendChild(el('span', null, 'fewer'));
        for (var i = 1; i <= BUCKETS; i++) {
            var sw = el('i');
            sw.style.background = rampFill(i);
            scale.appendChild(sw);
        }
        scale.appendChild(el('span', null, 'more visitors'));
    }

    function renderList(id, rows, unit, linkify) {
        var host = $(id);
        if (!rows.length) { host.appendChild(el('li', 'sv-empty', 'Nothing yet')); return; }
        rows.forEach(function (r) {
            var li = el('li');
            var label;
            if (linkify && (r[0] === '/' || /^\/[^/]/.test(r[0]))) {
                label = el('a', 'sv-name', r[0]);
                label.href = r[0];
            } else {
                label = el('span', 'sv-name', r[0]);
            }
            label.title = r[0];
            li.appendChild(label);
            li.appendChild(el('span', 'sv-count', fmt(r[1]) + (unit ? ' ' + unit : '')));
            host.appendChild(li);
        });
    }

    function render(data, map) {
        var meta = $('sv-meta');
        if (!data || !data.updated) {
            meta.textContent = 'No data yet. Numbers will show up here after the first daily update.';
            root.classList.add('is-empty');
            renderMap(map, []);
            return;
        }
        meta.textContent = 'Since ' + shortDate(data.since, true) + ' · updated ' +
            new Date(data.updated).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

        renderStats(data.totals);
        renderChart(data.daily);
        renderMap(map, data.countries);
        renderList('sv-countries', data.countries.filter(function (c) { return c[0] && c[0] !== '(not set)'; })
            .slice(0, 8).map(function (c) { return [c[1], c[2]]; }), 'visitors');
        renderList('sv-pages', data.pages, '', true);
        renderList('sv-sources', data.sources, '');

        var lastW = $('sv-chart').clientWidth;
        window.addEventListener('resize', function () {
            var w = $('sv-chart').clientWidth;
            if (w !== lastW) { lastW = w; renderChart(data.daily); }
        });
    }

    Promise.all([
        fetch('/assets/data/siteviews.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }),
        fetch('/assets/data/world-map.json').then(function (r) { return r.json(); })
    ]).then(function (res) { render(res[0], res[1]); })
      .catch(function () { $('sv-meta').textContent = 'Could not load the stats right now.'; });
})();
