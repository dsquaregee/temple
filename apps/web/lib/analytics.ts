// Fire-and-forget feature-usage beacon. Sends only an event name — no PII, no
// identifiers — to the app's own Worker (see infra/push-worker), which keeps
// aggregate counters. Uses sendBeacon so it survives navigation; never throws and
// never blocks the UI.
//
// Posts SAME-ORIGIN to `/api/event` (a Cloudflare route to the push Worker, see
// infra/push-worker/wrangler.jsonc). A first-party path is not dropped the way a
// cross-origin `*.workers.dev` beacon is by ad-blockers, Brave and Safari ITP —
// which was under-counting these events heavily. Until that route is deployed
// (`wrangler deploy` in infra/push-worker) the POST simply 404s, harmlessly.
const EVENT_URL = '/api/event';
export type TrackEvent =
  | 'nearby_city'
  | 'listen_play'
  | 'share'
  | 'offline_download'
  | 'remind_enable'
  | 'festival_cal'
  | 'install'
  | 'stay_hillview_ground'
  | 'stay_hillview_top';

// Click counters for featured stay listings. Only these ids are counted, so the
// beacon keyspace stays bounded even though the id comes from content.
const STAY_EVENTS: Record<string, TrackEvent> = {
  hillview_ground: 'stay_hillview_ground',
  hillview_top: 'stay_hillview_top',
};

export function trackStay(trackId: string | undefined): void {
  if (trackId && STAY_EVENTS[trackId]) track(STAY_EVENTS[trackId]);
}

export function track(name: TrackEvent): void {
  try {
    const url = EVENT_URL;
    const body = JSON.stringify({ name });
    // text/plain is a CORS-safelisted content type (sendBeacon can't satisfy a
    // preflight, and this stays preflight-free even if the path is ever served
    // cross-origin). The Worker reads the raw body with req.text() + JSON.parse,
    // so the declared type doesn't matter.
    if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
      navigator.sendBeacon(url, new Blob([body], { type: 'text/plain' }));
    } else if (typeof fetch !== 'undefined') {
      fetch(url, {
        method: 'POST',
        body,
        keepalive: true,
        headers: { 'content-type': 'text/plain' },
      }).catch(() => {});
    }
  } catch {
    /* analytics must never break the app */
  }
}
