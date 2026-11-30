#!/usr/bin/env bash
set -euo pipefail

# Query Cloudflare Web Analytics (RUM) for simpainai.isamare.app (+ legacy esim.whytobe.com) and run live site health checks.
# Uses personal-secrets so tokens never touch disk or stdout.

SITE_URL="https://simpainai.isamare.app"
ACCOUNT_ID="658e36def0db06256556a4a3f7e4ef0f"
SITE_TAG="e0a17b2c4e814f0aab89e7fa469a95ad"

echo "=== 1. Live HTTP, Redirects & SEO Endpoints ==="
python3 - <<'PY'
import urllib.error, urllib.request
import xml.etree.ElementTree as ET

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None

opener_no_redir = urllib.request.build_opener(NoRedirect())

def head_or_get(url):
    req = urllib.request.Request(url, headers={"Cache-Control": "no-cache", "User-Agent": "curl/8.0"})
    try:
        with urllib.request.urlopen(req, timeout=15) as r:
            return r.status, r.read().decode("utf-8", "ignore")
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode("utf-8", "ignore")

def check_redirect(url):
    req = urllib.request.Request(url, headers={"Cache-Control": "no-cache", "User-Agent": "curl/8.0"})
    try:
        with opener_no_redir.open(req, timeout=15) as r:
            return r.status, r.headers.get("Location", "")
    except urllib.error.HTTPError as e:
        return e.code, e.headers.get("Location", "")

st_home, _ = head_or_get("https://simpainai.isamare.app/")
st_robots, robots = head_or_get("https://simpainai.isamare.app/robots.txt")
st_sm, sm = head_or_get("https://simpainai.isamare.app/sitemap.xml")
st_404, _ = head_or_get("https://simpainai.isamare.app/nonexistent-healthcheck/")
r_old_st, r_old_loc = check_redirect("https://esim.whytobe.com/blog/esim-china/?utm_source=healthcheck")
r_esim_st, r_esim_loc = check_redirect("https://esim.isamare.app/blog/esim-japan/?utm_source=healthcheck")

urls = []
if st_sm == 200:
    root = ET.fromstring(sm)
    ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    urls = [el.text for el in root.findall("sm:url/sm:loc", ns)]

print(f"Home: HTTP {st_home}")
print(f"robots.txt: HTTP {st_robots} (has sitemap: {'https://simpainai.isamare.app/sitemap.xml' in robots})")
print(f"sitemap.xml: HTTP {st_sm} ({len(urls)} URLs)")
print(f"404 check: HTTP {st_404}")
print(f"Redirect esim.whytobe.com: HTTP {r_old_st} -> {r_old_loc}")
print(f"Redirect esim.isamare.app: HTTP {r_esim_st} -> {r_esim_loc}")
PY

echo ""
echo "=== 2. Cloudflare Web Analytics (Last 30 Days · simpainai.isamare.app + legacy esim.whytobe.com) ==="

personal-secrets run --passthrough --agent antigravity --secret WHYTOBE_CLOUDFLARE_API_TOKEN --timeout 30 -- /bin/bash -c '
python3 - <<'"'"'PY'"'"'
from datetime import datetime, timedelta, timezone
import json, os, urllib.request

account_id = "658e36def0db06256556a4a3f7e4ef0f"
site_tag = "e0a17b2c4e814f0aab89e7fa469a95ad"
start_iso = (datetime.now(timezone.utc) - timedelta(days=30)).strftime("%Y-%m-%dT%H:%M:%SZ")

query = """
{
  viewer {
    accounts(filter: {accountTag: "%s"}) {
      rumPageloadEventsAdaptiveGroups(
        limit: 100,
        filter: {
          datetime_geq: "%s",
          siteTag: "%s",
          requestHost_in: ["simpainai.isamare.app", "esim.whytobe.com"]
        },
        orderBy: [count_DESC]
      ) {
        count
        sum { visits }
        dimensions { requestHost requestPath }
      }
    }
  }
}
""" % (account_id, start_iso, site_tag)

req = urllib.request.Request(
    "https://api.cloudflare.com/client/v4/graphql",
    data=json.dumps({"query": query}).encode("utf-8"),
    headers={
        "Authorization": "Bearer " + os.environ["WHYTOBE_CLOUDFLARE_API_TOKEN"],
        "Content-Type": "application/json",
    },
    method="POST",
)
with urllib.request.urlopen(req, timeout=20) as r:
    data = json.loads(r.read().decode("utf-8"))

if data.get("errors"):
    print("GraphQL errors:", data["errors"])
    raise SystemExit(1)

groups = data["data"]["viewer"]["accounts"][0]["rumPageloadEventsAdaptiveGroups"]
if not groups:
    print("No RUM pageviews recorded yet.")
else:
    by_host = {}
    by_path = {}
    for g in groups:
        host = g["dimensions"]["requestHost"]
        path = g["dimensions"]["requestPath"]
        views = g["count"]
        visits = (g.get("sum") or {}).get("visits", 0)
        hv, hvis = by_host.get(host, (0, 0))
        by_host[host] = (hv + views, hvis + visits)
        pv, pvis = by_path.get(path, (0, 0))
        by_path[path] = (pv + views, pvis + visits)

    total_views = sum(v for v, _ in by_host.values())
    total_visits = sum(vis for _, vis in by_host.values())
    print(f"Total Pageviews: {total_views} | Total Visits: {total_visits}")
    for host, (v, vis) in sorted(by_host.items(), key=lambda x: -x[1][0]):
        print(f"  [{host}] views={v} visits={vis}")
    print("Top paths (combined):")
    for path, (v, vis) in sorted(by_path.items(), key=lambda x: -x[1][0]):
        print(f"  {path:40s} views={v} visits={vis}")
PY
'
