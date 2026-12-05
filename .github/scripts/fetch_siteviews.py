"""Pull a small summary of site traffic from Google Analytics (GA4) and write
it to assets/data/siteviews.json, which the /siteviews/ page renders.

Runs daily from .github/workflows/siteviews.yml. Needs:
  GA_PROPERTY_ID                  numeric GA4 property ID (not the G-... ID)
  GOOGLE_APPLICATION_CREDENTIALS  path to a service-account JSON key that has
                                  Viewer access on that property
"""
import datetime as dt
import json
import os

from google.analytics.data_v1beta import BetaAnalyticsDataClient
from google.analytics.data_v1beta.types import (
    DateRange, Dimension, Metric, OrderBy, RunReportRequest,
)

PROPERTY = "properties/" + os.environ["GA_PROPERTY_ID"].strip()
SINCE = os.environ.get("SINCE", "2026-12-04")  # day tracking started
OUT = os.environ.get("OUT", "assets/data/siteviews.json")
DAYS = 90

client = BetaAnalyticsDataClient()


def report(dims, metrics, start, order_by=None, limit=None):
    kwargs = dict(
        property=PROPERTY,
        dimensions=[Dimension(name=d) for d in dims],
        metrics=[Metric(name=m) for m in metrics],
        date_ranges=[DateRange(start_date=start, end_date="today")],
    )
    if order_by:
        kwargs["order_bys"] = [OrderBy(metric=OrderBy.MetricOrderBy(metric_name=order_by), desc=True)]
    if limit:
        kwargs["limit"] = limit
    res = client.run_report(RunReportRequest(**kwargs))
    return [
        ([d.value for d in r.dimension_values], [int(float(m.value)) for m in r.metric_values])
        for r in res.rows
    ]


def totals(start):
    rows = report([], ["screenPageViews", "activeUsers"], start)
    views, visitors = rows[0][1] if rows else (0, 0)
    return {"views": views, "visitors": visitors}


today = dt.date.today()
first_day = max(today - dt.timedelta(days=DAYS - 1), dt.date.fromisoformat(SINCE))

daily = {d[0]: m for d, m in report(["date"], ["screenPageViews", "activeUsers"], first_day.isoformat())}
daily_rows = []
day = first_day
while day <= today:
    views, visitors = daily.get(day.strftime("%Y%m%d"), (0, 0))
    daily_rows.append([day.isoformat(), views, visitors])
    day += dt.timedelta(days=1)

data = {
    "updated": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
    "since": SINCE,
    "totals": {
        "all": totals(SINCE),
        "d30": totals((today - dt.timedelta(days=29)).isoformat()),
        "d7": totals((today - dt.timedelta(days=6)).isoformat()),
    },
    "daily": daily_rows,
    "countries": [
        [d[0], d[1], m[0], m[1]]
        for d, m in report(["countryId", "country"], ["activeUsers", "screenPageViews"], SINCE,
                           order_by="activeUsers", limit=250)
    ],
    "pages": [
        [d[0], m[0]]
        for d, m in report(["pagePath"], ["screenPageViews"], SINCE, order_by="screenPageViews", limit=10)
    ],
    "sources": [
        [d[0], m[0]]
        for d, m in report(["sessionSource"], ["sessions"], SINCE, order_by="sessions", limit=8)
    ],
}

with open(OUT, "w") as f:
    json.dump(data, f, indent=1)
    f.write("\n")
print(f"Wrote {OUT}: {data['totals']['all']}")
