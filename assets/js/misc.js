document.addEventListener('DOMContentLoaded', function() {
    const showMoreBtn = document.getElementById('show-more-movies');
    const moreMovies = document.getElementById('more-movies');

    if (showMoreBtn && moreMovies) {
        showMoreBtn.addEventListener('click', function(e) {
            e.preventDefault();
            moreMovies.classList.toggle('hidden');
            showMoreBtn.textContent = moreMovies.classList.contains('hidden') ? 'Show more ↓' : 'Show less ↑';
        });
    }

    const profileImg = document.querySelector('.profile-img');
    if (profileImg) {
        const images = [
            '/assets/images/profile.jpg',
            '/assets/images/profile_sunglass.png',
            '/assets/images/profile_oakley.png'
        ];
        let idx = 0;

        profileImg.addEventListener('click', function() {
            if (profileImg.dataset.switching) return;
            profileImg.dataset.switching = 'true';

            profileImg.style.opacity = '0';
            setTimeout(() => {
                idx = (idx + 1) % images.length;
                profileImg.src = images[idx];
                profileImg.style.opacity = '1';
                delete profileImg.dataset.switching;
            }, 150);
        });
    }
}); 
// Expand shortened author lists
document.addEventListener('click', function(e) {
    const btn = e.target.closest('.authors-toggle');
    if (!btn) return;
    const p = btn.closest('.authors');
    p.querySelector('.authors-short').hidden = true;
    p.querySelector('.authors-full').hidden = false;
});

// Inline citation previews ("+" next to a citation in the bio)
(function () {
    const cites = document.querySelectorAll('.cite');
    if (!cites.length) return;
    const canHover = window.matchMedia('(hover: hover)').matches;
    let open = null, closeTimer = null;

    function place(pop) {
        // Keep the popup inside the viewport horizontally
        pop.style.left = '0px';
        const r = pop.getBoundingClientRect();
        const over = r.right - (document.documentElement.clientWidth - 16);
        if (over > 0) pop.style.left = `${-Math.min(over, r.left - 16)}px`;
    }
    function show(c) {
        clearTimeout(closeTimer);
        if (open && open !== c) hide(open);
        const btn = c.querySelector('.cite-plus'), pop = c.querySelector('.cite-pop');
        pop.hidden = false;
        btn.setAttribute('aria-expanded', 'true');
        place(pop);
        open = c;
    }
    function hide(c) {
        c.querySelector('.cite-pop').hidden = true;
        c.querySelector('.cite-plus').setAttribute('aria-expanded', 'false');
        if (open === c) open = null;
    }

    cites.forEach(c => {
        const btn = c.querySelector('.cite-plus');
        btn.addEventListener('click', e => {
            e.preventDefault();
            open === c ? hide(c) : show(c);
        });
        if (canHover) {
            c.addEventListener('mouseenter', () => show(c));
            c.addEventListener('mouseleave', () => { closeTimer = setTimeout(() => hide(c), 200); });
        }
    });
    document.addEventListener('click', e => { if (open && !open.contains(e.target)) hide(open); });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && open) { const b = open.querySelector('.cite-plus'); hide(open); b.focus(); }
    });
})();

// Homepage: fade sections in as they scroll into view (and reset them when scrolled back above); hide the scroll cue once scrolling starts
(function () {
    const sections = document.querySelectorAll('.reveal');
    if (sections.length) {
        if (!('IntersectionObserver' in window)) {
            sections.forEach(s => s.classList.add('is-visible'));
        } else {
            const io = new IntersectionObserver(entries => {
                entries.forEach(e => {
                    if (e.isIntersecting) {
                        e.target.classList.add('is-visible');
                    } else if (e.boundingClientRect.top > 0) {
                        // Hide again only once it's back below the screen (scrolling up),
                        // so sections above never vanish while reading further down
                        e.target.classList.remove('is-visible');
                    }
                });
            }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
            sections.forEach(s => io.observe(s));
        }
    }

    const cue = document.querySelector('.scroll-cue');
    if (cue) {
        const update = () => cue.classList.toggle('is-hidden', window.scrollY > 40);
        window.addEventListener('scroll', update, { passive: true });
        update();
        cue.addEventListener('click', e => {
            const target = document.getElementById('more');
            if (!target) return;
            e.preventDefault();
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        });
    }
})();
