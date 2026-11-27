#!/bin/sh
# Fresh-install test: an empty bitmagnet from docker-compose.yml, set up only
# through the API the setup wizard uses, must end up importing torrents from
# Prowlarr and answering searches made through Prowlarr. Run before a release.
#
# Required environment:
#   PROWLARR_URL      e.g. http://192.168.1.10:9696 (add the URL base if it has one)
#   PROWLARR_API_KEY  Prowlarr: Settings > General > Security
#   BITMAGNET_URL     how Prowlarr reaches the test instance, e.g. http://192.168.1.10:3345
# Optional:
#   IMAGE (default ghcr.io/o51r15/bitmagnet:latest)  PORT (default 3345)
#   DHT=1             also run the DHT crawler (only behind a VPN!)
#   KEEP=1            leave the containers and the Prowlarr indexer in place
#   TIMEOUT_MIN       minutes to wait for torrents (default 15)
set -u

: "${PROWLARR_URL:?set PROWLARR_URL}" "${PROWLARR_API_KEY:?set PROWLARR_API_KEY}" "${BITMAGNET_URL:?set BITMAGNET_URL}"
IMAGE=${IMAGE:-ghcr.io/o51r15/bitmagnet:latest}
PORT=${PORT:-3345}
TIMEOUT_MIN=${TIMEOUT_MIN:-15}
HERE=$(cd "$(dirname "$0")/.." && pwd)
WORK=$(mktemp -d)
B="http://localhost:$PORT"
J="$WORK/cookies"
PROJECT=bm-freshtest
FAIL=0

say() { printf '%s\n' "$*"; }
ok() { say "  ok   $*"; }
bad() { say "  FAIL $*"; FAIL=1; }
api() { curl -s -b "$J" -c "$J" -H 'Content-Type: application/json' "$@"; }
json() { python3 -c "import json,sys; d=json.load(sys.stdin); print($1)"; }

workers="http_server,queue_server,prowlarr_crawler,rssfeed_poller,db_trim"
[ "${DHT:-0}" = "1" ] && workers="$workers,dht_crawler"

say "== compose up ($IMAGE on port $PORT, workers: $workers)"
mkdir -p "$WORK/postgres"
sed -e "s#ghcr.io/o51r15/bitmagnet:latest#$IMAGE#" \
    -e "s#\"3333:3333\"#\"$PORT:3333\"#" \
    -e '/3334:3334/d' \
    -e "s#/srv/bitmagnet/postgres#$WORK/postgres#" \
    -e "s#container_name: bitmagnet-postgres#container_name: $PROJECT-postgres#" \
    -e "s#container_name: bitmagnet\$#container_name: $PROJECT#" \
    -e "0,/      - TZ=UTC/s##      - TZ=UTC\n      - WORKERS_ENABLED=$workers#" \
    "$HERE/docker-compose.yml" > "$WORK/docker-compose.yml"
docker compose -p "$PROJECT" -f "$WORK/docker-compose.yml" up -d >/dev/null 2>&1 || { bad "compose up"; exit 1; }

cleanup() {
  if [ "${KEEP:-0}" = "1" ]; then
    say "== KEEP=1: leaving $PROJECT running (data in $WORK)"
    return
  fi
  if [ -n "${REG_ID:-}" ]; then
    curl -s -o /dev/null -X DELETE -H "X-Api-Key: $PROWLARR_API_KEY" "$PROWLARR_URL/api/v1/indexer/$REG_ID" \
      && say "== removed test indexer $REG_ID from Prowlarr"
  fi
  docker compose -p "$PROJECT" -f "$WORK/docker-compose.yml" down -v >/dev/null 2>&1
  docker run --rm -v "$WORK:/w" alpine rm -rf /w/postgres >/dev/null 2>&1
  rm -rf "$WORK"
}
trap cleanup EXIT

say "== waiting for /status"
i=0; until curl -sf "$B/status" >/dev/null; do i=$((i+1)); [ $i -gt 90 ] && { bad "never became healthy"; exit 1; }; sleep 2; done
ok "up after ~$((i*2))s"

st=$(api "$B/api/setup/status")
[ "$(echo "$st" | json 'd["completed"]')" = "False" ] && ok "wizard is due on a fresh install" || bad "fresh install marked complete: $st"

say "== 1. login"
PW=$(head -c 18 /dev/urandom | base64 | tr -d '/+=')
[ "$(api -o /dev/null -w '%{http_code}' -X PUT -d "{\"newPassword\":\"$PW\"}" "$B/api/auth/password")" = "200" ] && ok "password set" || bad "password"
[ "$(curl -s -o /dev/null -w '%{http_code}' "$B/api/settings")" = "401" ] && ok "API now needs a login" || bad "API still open"

say "== 3. storage mode"
r=$(api -X POST -d '{"mode":"recent","maxDatabaseSize":"100GB","dhtDays":90}' "$B/api/setup/mode")
echo "$r" | grep -q restartRequired && ok "recent cache, 100GB, 90 days" || bad "mode: $r"

say "== 4. connect Prowlarr"
r=$(api -X PUT -d "{\"url\":\"$PROWLARR_URL\",\"apiKey\":\"$PROWLARR_API_KEY\"}" "$B/api/prowlarr/connection")
[ "$(echo "$r" | json 'd.get("ok")')" = "True" ] && ok "connected ($(echo "$r" | json 'd.get("version")'))" || { bad "connect: $(echo "$r" | json 'd.get("error")')"; exit 1; }

api -o /dev/null -X POST -d '{"ids":[]}' "$B/api/prowlarr/indexers/test"
i=0
while :; do
  ix=$(api "$B/api/prowlarr/indexers")
  testing=$(echo "$ix" | json 'sum(1 for i in d if i["testing"])')
  compat=$(echo "$ix" | json 'sum(1 for i in d if i["compat"]["status"]=="compatible")')
  [ "$testing" = "0" ] && [ "$compat" -ge 2 ] && break
  i=$((i+1)); [ $i -gt 120 ] && break; sleep 5
done
PICK=$(echo "$ix" | json '",".join(str(i["id"]) for i in [x for x in d if x["compat"]["status"]=="compatible"][:2])')
[ -n "$PICK" ] && ok "$compat compatible indexers; selecting $PICK" || { bad "no compatible indexers"; exit 1; }
sel=$(python3 -c "import json;print(json.dumps([{'id':int(i),'selected':True,'intervalSecs':900,'categories':[]} for i in '$PICK'.split(',')]))")
code=$(api -o /dev/null -w '%{http_code}' -X PUT -d "$sel" "$B/api/prowlarr/indexers")
case "$code" in 200|204) ok "selection saved" ;; *) bad "selection (HTTP $code)" ;; esac

say "== 5. add bitmagnet to Prowlarr"
r=$(api -X POST -d "{\"bitmagnetUrl\":\"$BITMAGNET_URL\",\"name\":\"bitmagnet-freshtest\"}" "$B/api/prowlarr/register")
REG_ID=$(echo "$r" | json 'd.get("id","")')
[ -n "$REG_ID" ] && ok "registered as indexer $REG_ID (paused: $(echo "$r" | json 'd.get("paused")'))" || bad "register: $r"

say "== 6. finish"
api -o /dev/null -X POST "$B/api/setup/complete"
[ "$(api "$B/api/setup/status" | json 'd["completed"]')" = "True" ] && ok "setup complete" || bad "complete"

say "== waiting up to $TIMEOUT_MIN min for torrents"
i=0
while :; do
  n=$(api "$B/api/status/ingest" | json 'sum(s["added24h"] for s in d["sources"])' 2>/dev/null || echo 0)
  [ "${n:-0}" -gt 0 ] && break
  i=$((i+1)); [ $i -gt $((TIMEOUT_MIN*4)) ] && break; sleep 15
done
[ "${n:-0}" -gt 0 ] && ok "$n torrents imported after ~$((i*15))s" || bad "no torrents within $TIMEOUT_MIN min"

if [ -n "${REG_ID:-}" ]; then
  say "== waiting for the indexer to be switched on in Prowlarr"
  i=0
  while :; do
    en=$(curl -s -H "X-Api-Key: $PROWLARR_API_KEY" "$PROWLARR_URL/api/v1/indexer/$REG_ID" | json 'd.get("enable")' 2>/dev/null)
    [ "$en" = "True" ] && break
    i=$((i+1)); [ $i -gt 40 ] && break; sleep 15
  done
  [ "$en" = "True" ] && ok "enabled in Prowlarr after ~$((i*15))s" || bad "still disabled in Prowlarr"
  say "== search through Prowlarr (as Sonarr/Radarr would)"
  q=$(api "$B/api/status/ingest" >/dev/null; docker exec $PROJECT-postgres psql -U postgres -d bitmagnet -tAc \
      "SELECT split_part(name,' ',1) FROM torrents ORDER BY created_at DESC LIMIT 1")
  res=$(curl -s -H "X-Api-Key: $PROWLARR_API_KEY" "$PROWLARR_URL/api/v1/search?query=$(python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))" "$q")&indexerIds=$REG_ID&type=search&limit=10")
  c=$(echo "$res" | json 'len(d)' 2>/dev/null || echo 0)
  [ "${c:-0}" -gt 0 ] && ok "Prowlarr returned $c results for '$q'" || bad "no results through Prowlarr for '$q'"
fi

say "== errors in the log: $(docker logs $PROJECT 2>&1 | grep -ci '"level":"error"\|panic')"
[ $FAIL = 0 ] && say "PASS" || say "FAILED"
exit $FAIL
