"""Pull a small summary of site traffic from Google Analytics (GA4) and write
it to assets/data/siteviews.json, which the /siteviews/ page renders.

Runs daily from .github/workflows/siteviews.yml. Needs:
  GA_PROPERTY_ID                  numeric GA4 property ID (not the G-... ID);
                                  set in the workflow file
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

import sys


def fail(msg):
    print("::error::" + msg)
    sys.exit(1)


prop = os.environ.get("GA_PROPERTY_ID", "").strip()
if not prop:
    fail("GA_PROPERTY_ID is not set in .github/workflows/siteviews.yml.")
if not prop.isdigit():
    fail(f"GA_PROPERTY_ID should be the numeric Property ID (Admin > Property details), "
         f"not the G-... measurement ID or the stream ID. Got something starting with {prop[:2]!r}.")

key = os.environ.get("GOOGLE_APPLICATION_CREDENTIALS", "")
try:
    with open(key) as fh:
        key_data = json.load(fh)
except (OSError, ValueError):
    fail("GA_CREDENTIALS secret is missing or is not valid JSON. Paste the whole service-account .json file into it.")
if key_data.get("type") != "service_account":
    fail("GA_CREDENTIALS is JSON but not a service-account key (expected \"type\": \"service_account\").")
print(f"Using property {prop} as {key_data.get('client_email')}")

PROPERTY = "properties/" + prop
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
    try:
        res = client.run_report(RunReportRequest(**kwargs))
    except Exception as e:  # turn Google's long errors into a pointer at the setup step
        text = str(e)
        if "has not been used" in text or "SERVICE_DISABLED" in text or "is disabled" in text:
            fail("The Google Analytics Data API is not enabled in the Google Cloud project that owns "
                 "this service account. Enable it under APIs & Services > Library. Details: " + text[:300])
        if "PERMISSION_DENIED" in text or "403" in text or "permission" in text.lower():
            fail(f"The service account {key_data.get('client_email')} cannot read property {prop}. "
                 "In Google Analytics go to Admin > Property access management and add it as Viewer. "
                 "Details: " + text[:300])
        fail("Google Analytics request failed: " + text[:500])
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
