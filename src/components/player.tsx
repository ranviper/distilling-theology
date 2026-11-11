"use client";

import {
  createContext,
  useContext,
  useRef,
  useSyncExternalStore,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { PauseIcon, PlayIcon } from "lucide-react";
import { formatClock } from "@/lib/format";
import type { Episode } from "@/lib/types";

type PlayerContextValue = {
  track: Episode | null;
  playing: boolean;
  currentTime: number;
  play: (episode: Episode, atSeconds?: number) => void;
  toggle: () => void;
  seek: (seconds: number) => void;
};

const PlayerContext = createContext<PlayerContextValue | null>(null);

type PlaybackSnapshot = { trackId: string | null; playing: boolean };
let playbackSnapshot: PlaybackSnapshot = { trackId: null, playing: false };
const playbackListeners = new Set<() => void>();

function publishPlayback(trackId: string | null, playing: boolean) {
  if (playbackSnapshot.trackId === trackId && playbackSnapshot.playing === playing) return;
  playbackSnapshot = { trackId, playing };
  playbackListeners.forEach((listener) => listener());
}

export function usePlayback() {
  return useSyncExternalStore(
    (listener) => {
      playbackListeners.add(listener);
      return () => playbackListeners.delete(listener);
    },
    () => playbackSnapshot,
    () => playbackSnapshot,
  );
}

export function usePlayer() {
  const value = useContext(PlayerContext);
  if (!value) throw new Error("usePlayer must be used inside PlayerProvider");
  return value;
}

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const trackIdRef = useRef<string | null>(null);
  const suppressPause = useRef(false);
  const pendingSeek = useRef<number | null>(null);
  const [track, setTrack] = useState<Episode | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  function sameSource(audio: HTMLAudioElement, url: string) {
    try {
      return audio.src !== "" && new URL(audio.src).href === new URL(url).href;
    } catch {
      return false;
    }
  }

  function play(episode: Episode, atSeconds?: number) {
    const audio = audioRef.current;
    if (!audio) return;
    suppressPause.current = true;
    const switching = !sameSource(audio, episode.audioUrl);
    if (atSeconds != null) pendingSeek.current = atSeconds;
    else if (switching) pendingSeek.current = 0;
    if (switching) {
      audio.src = episode.audioUrl;
      setCurrentTime(atSeconds ?? 0);
      setDuration(episode.duration);
    } else if (atSeconds != null && audio.readyState >= 1) {
      audio.currentTime = atSeconds;
      pendingSeek.current = null;
      setCurrentTime(atSeconds);
    }
    trackIdRef.current = episode.id;
    setTrack(episode);
    setPlaying(true);
    publishPlayback(episode.id, true);
    void audio.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setPlaying(false);
      publishPlayback(episode.id, false);
    });
  }

  function toggle() {
    const audio = audioRef.current;
    if (!audio || !track) return;
    if (audio.paused) {
      void audio
        .play()
        .then(() => {
          setPlaying(true);
          publishPlayback(track.id, true);
        })
        .catch(() => {
          setPlaying(false);
          publishPlayback(track.id, false);
        });
    } else {
      audio.pause();
      setPlaying(false);
      publishPlayback(track.id, false);
    }
  }

  function seek(seconds: number) {
    const audio = audioRef.current;
    if (!audio || audio.readyState < 1) {
      pendingSeek.current = seconds;
      return;
    }
    audio.currentTime = seconds;
    setCurrentTime(seconds);
  }

  const length = duration || track?.duration || 0;

  return (
    <PlayerContext.Provider value={{ track, playing, currentTime, play, toggle, seek }}>
      {children}
      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => {
          setDuration(event.currentTarget.duration);
          if (pendingSeek.current != null) {
            event.currentTarget.currentTime = pendingSeek.current;
            pendingSeek.current = null;
          }
        }}
        onPlay={() => {
          suppressPause.current = false;
          setPlaying(true);
          publishPlayback(trackIdRef.current, true);
        }}
        onPause={(event) => {
          if (suppressPause.current || !event.currentTarget.paused) return;
          setPlaying(false);
          publishPlayback(trackIdRef.current, false);
        }}
        onEnded={() => {
          setPlaying(false);
          publishPlayback(trackIdRef.current, false);
        }}
      />
      {track ? (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-brass/40 bg-[#140e0a]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6">
            <button
              type="button"
              onClick={toggle}
              className="flex size-11 shrink-0 items-center justify-center bg-brass text-[#140e0a]"
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? <PauseIcon className="size-5" /> : <PlayIcon className="size-5" />}
            </button>
            <div className="min-w-0 flex-1">
              <Link href={track.pageUrl} className="block truncate text-sm text-parchment hover:text-brass">
                {track.episode ? `Ep. ${track.episode}` : "Episode"}
                <span className="text-muted-foreground"> · </span>
                {track.doctrine ?? track.title}
              </Link>
              <div className="mt-1 flex items-center gap-3">
                <input
                  aria-label="Seek"
                  className="h-1 w-full accent-brass"
                  type="range"
                  min={0}
                  max={length || 0}
                  step={1}
                  value={Math.min(currentTime, length || 0)}
                  onChange={(event) => seek(Number(event.target.value))}
                />
                <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                  {formatClock(currentTime)} / {formatClock(length)}
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </PlayerContext.Provider>
  );
}
