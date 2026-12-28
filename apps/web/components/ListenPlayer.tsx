'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  formatTime,
  stepIndex,
  type ListenItem,
  type Locale,
  type UiStrings,
} from '@temple/core';
import { track } from '@/lib/analytics';

// The Listen tab as an in-place player. The narrated temples become a playlist:
// tapping one starts playback in a sticky "now playing" bar without leaving the
// tab, and prev/next step through the set (wrapping, auto-advancing on end).
//
// Progressive enhancement: every row is a real link to the temple story, so
// no-JS clients and crawlers still reach the full page (and its prose, the
// accessible transcript). The play button is a separate control that only does
// anything once this hydrates — it never replaces the link.
export function ListenPlayer({
  locale,
  ui,
  initialReady,
  initialUpcoming,
  upcomingTotal,
  total,
}: {
  locale: Locale;
  ui: UiStrings;
  // The first slice of narrated temples, server-rendered + serialized for
  // hydration. The full playlist is fetched on mount (see below).
  initialReady: ListenItem[];
  // The first slice of not-yet-narrated ("coming soon") temples, server-rendered.
  // The rest come from the same /listen/<locale>.json fetch — crucial for
  // text-only locales (or, zh) where every temple is "upcoming" and serializing
  // the whole catalogue inline would blow the per-page byte budget.
  initialUpcoming: ListenItem[];
  // How many "coming soon" temples exist in total (to know whether to fetch the rest).
  upcomingTotal: number;
  // How many narrated temples exist in total (to know whether to fetch the rest).
  total: number;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  // The page ships only `initialReady` so its HTML stays flat as the catalogue
  // grows; fetch the whole playlist once on mount (cached, offline after first
  // visit) so prev/next and the full scrollable list span every narrated temple.
  // `initialReady` is the prefix of the full list in the same order, so a track
  // selected before it loads keeps its index afterwards.
  const [fullReady, setFullReady] = useState<ListenItem[] | null>(null);
  const [fullUpcoming, setFullUpcoming] = useState<ListenItem[] | null>(null);
  const ready = fullReady ?? initialReady;
  const upcoming = fullUpcoming ?? initialUpcoming;
  useEffect(() => {
    // The page already has them all — nothing to fetch.
    if (total <= initialReady.length && upcomingTotal <= initialUpcoming.length) return;
    let cancelled = false;
    fetch(`/listen/${locale}.json`)
      .then((r) =>
        r.ok
          ? (r.json() as Promise<{ ready: ListenItem[]; upcoming: ListenItem[] }>)
          : null,
      )
      .then((data) => {
        if (data && !cancelled) {
          setFullReady(data.ready);
          setFullUpcoming(data.upcoming);
        }
      })
      .catch(() => {
        /* transient — the visible slice still plays */
      });
    return () => {
      cancelled = true;
    };
  }, [locale, total, initialReady.length, upcomingTotal, initialUpcoming.length]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  // Whether the pending source change should auto-play (a user gesture just
  // selected a track), versus a passive load.
  const autoPlay = useRef(false);
  // The track id the <audio> element is currently pointed at, so the load effect
  // doesn't reload (and interrupt) a track that select() already started.
  const loadedId = useRef<string | null>(null);

  const current = index == null ? null : ready[index] ?? null;

  const select = useCallback(
    (i: number) => {
      setElapsed(0);
      setDuration(0);
      setIndex(i);
      track('listen_play');
      // Start playback synchronously, inside the click gesture: iOS Safari
      // (and the WKWebView) only honour play() that runs in the same task as
      // the user activation, so deferring it to the [current?.id] effect makes
      // the very first tap silently fail there. The <audio> element is always
      // rendered (below), so it exists even before any track is selected.
      const el = audioRef.current;
      const item = ready[i];
      if (el && item?.audio?.storyUrl) {
        loadedId.current = item.id;
        el.src = item.audio.storyUrl;
        el.load();
        el.play().catch(() => setPlaying(false));
      } else {
        autoPlay.current = true;
      }
    },
    [ready],
  );

  const step = useCallback(
    (delta: number) => {
      setIndex((i) => {
        if (i == null) return i;
        autoPlay.current = true;
        setElapsed(0);
        setDuration(0);
        return stepIndex(i, delta, ready.length);
      });
    },
    [ready.length],
  );

  // When the selected track changes, (re)load the element and play if the
  // change came from a user gesture.
  useEffect(() => {
    const el = audioRef.current;
    if (!el || !current) return;
    // select() already loaded and started this track inside the click gesture —
    // don't reload it, which would abort playback.
    if (loadedId.current === current.id) return;
    loadedId.current = current.id;
    el.load();
    if (autoPlay.current) {
      autoPlay.current = false;
      el.play().catch(() => setPlaying(false));
    }
    // Keying on the track id: a new source needs a fresh load/play.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.id]);

  const toggle = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }, []);

  // Lock-screen / background playback controls (Media Session API): shows the
  // temple name + app art on the device's lock screen and media notification,
  // and wires its play/pause/next/previous buttons to the playlist. Narration
  // then behaves like a podcast — it keeps playing with the screen off. Degrades
  // silently where unsupported.
  useEffect(() => {
    const ms = typeof navigator !== 'undefined' ? navigator.mediaSession : undefined;
    if (!ms || !current) return;
    try {
      ms.metadata = new MediaMetadata({
        title: current.name,
        artist: current.nativeName,
        album: ui.appName,
        artwork: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      });
      ms.setActionHandler('play', () => toggle());
      ms.setActionHandler('pause', () => toggle());
      ms.setActionHandler('previoustrack', ready.length > 1 ? () => step(-1) : null);
      ms.setActionHandler('nexttrack', ready.length > 1 ? () => step(1) : null);
      ms.setActionHandler('seekto', (e) => {
        const el = audioRef.current;
        if (el && typeof e.seekTime === 'number') {
          el.currentTime = e.seekTime;
          setElapsed(e.seekTime);
        }
      });
    } catch {
      /* unsupported action / metadata — ignore */
    }
  }, [current?.id, ready.length, ui.appName, toggle, step]); // eslint-disable-line react-hooks/exhaustive-deps

  // Reflect play/pause state on the lock-screen control.
  useEffect(() => {
    const ms = typeof navigator !== 'undefined' ? navigator.mediaSession : undefined;
    if (ms) ms.playbackState = playing ? 'playing' : 'paused';
  }, [playing]);

  const onSeek = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const el = audioRef.current;
    if (!el) return;
    const to = Number(e.target.value);
    el.currentTime = to;
    setElapsed(to);
  }, []);

  const templeHref = (id: string) => `/${locale}/temples/${id}/`;

  // The row list depends only on which track is current and whether it is
  // playing — never on the elapsed time, which ticks several times a second.
  // Memoising it keeps those ticks (and seeks) from reconciling all 500+ rows;
  // only the now-playing bar re-renders.
  const rows = useMemo(() => {
    const isCurrent = (i: number) => index === i;
    return (
      <>
        {ready.map((tp, i) => (
          <div key={tp.id} className={`card${isCurrent(i) ? ' is-playing' : ''}`}>
            <div className="listenrow">
              <a className="listenrow__main" href={templeHref(tp.id)}>
                <h2>{tp.name}</h2>
                <div className="native">{tp.nativeName}</div>
              </a>
              <button
                type="button"
                className="badge ready playbtn"
                aria-label={`${isCurrent(i) && playing ? ui.listen.pause : ui.listen.play}: ${tp.name}`}
                aria-pressed={isCurrent(i) && playing}
                onClick={() => (isCurrent(i) ? toggle() : select(i))}
              >
                {isCurrent(i) && playing ? '⏸' : '▶'}
              </button>
            </div>
          </div>
        ))}

        {upcoming.map((tp) => (
          <a key={tp.id} className="card" href={templeHref(tp.id)}>
            <div className="listenrow">
              <div className="listenrow__main">
                <h2>{tp.name}</h2>
                <div className="native">{tp.nativeName}</div>
              </div>
              <span className="badge" aria-hidden="true">
                ···
              </span>
            </div>
          </a>
        ))}
      </>
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, upcoming, index, playing, locale, ui, select, toggle]);

  return (
    <>
      <div className="grid">{rows}</div>

      {/* Always mounted (not gated on `current`) so the very first tap can call
          play() synchronously inside the click gesture — see select(). */}
      <audio
        ref={audioRef}
        preload="none"
        src={current?.audio?.storyUrl}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setElapsed(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          const dur = e.currentTarget.duration;
          setDuration(dur);
          const ms = typeof navigator !== 'undefined' ? navigator.mediaSession : undefined;
          if (ms && Number.isFinite(dur) && dur > 0) {
            try {
              ms.setPositionState({ duration: dur, position: 0 });
            } catch {
              /* ignore */
            }
          }
        }}
        onEnded={() => step(1)}
      />

      {current && (
        <>
          {/* Keeps the last row clear of the fixed bar. */}
          <div className="listenbar-spacer" aria-hidden="true" />
          <div className="listenbar" role="region" aria-label={ui.listen.nowPlaying}>
            <div className="listenbar__inner">
              <div className="listenbar__title">
                <div className="k">{ui.listen.nowPlaying}</div>
                <div className="n">
                  {current.name}
                  <span className="native"> · {current.nativeName}</span>
                </div>
              </div>

              <div className="listenbar__controls">
                <button
                  type="button"
                  className="tbtn"
                  aria-label={ui.listen.previous}
                  onClick={() => step(-1)}
                  disabled={ready.length < 2}
                >
                  ⏮
                </button>
                <button
                  type="button"
                  className="tbtn tbtn--play"
                  aria-label={playing ? ui.listen.pause : ui.listen.play}
                  aria-pressed={playing}
                  onClick={toggle}
                >
                  {playing ? '⏸' : '▶'}
                </button>
                <button
                  type="button"
                  className="tbtn"
                  aria-label={ui.listen.next}
                  onClick={() => step(1)}
                  disabled={ready.length < 2}
                >
                  ⏭
                </button>
              </div>

              <div className="listenbar__seek">
                <span className="listenbar__time">{formatTime(elapsed)}</span>
                <input
                  type="range"
                  min={0}
                  max={Number.isFinite(duration) && duration > 0 ? duration : 0}
                  step={1}
                  value={Math.min(elapsed, duration || 0)}
                  onChange={onSeek}
                  aria-label={ui.listen.nowPlaying}
                />
                <span className="listenbar__time">{formatTime(duration)}</span>
              </div>

              <a className="listenbar__link" href={templeHref(current.id)}>
                {ui.listen.readStory}
              </a>
            </div>
          </div>
        </>
      )}
    </>
  );
}
