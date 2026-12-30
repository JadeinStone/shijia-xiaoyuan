'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

type Season = 'spring' | 'summer' | 'autumn' | 'winter';

const SEASON_TRACKS: Record<Season, string> = {
  spring: '/shijia-xiaoyuan/bgm/春日.mp3',
  summer: '/shijia-xiaoyuan/bgm/夏日.mp3',
  autumn: '/shijia-xiaoyuan/bgm/秋日.mp3',
  winter: '/shijia-xiaoyuan/bgm/冬日.mp3',
};

const DREAM_TRACK = '/shijia-xiaoyuan/bgm/梦蝶.mp3';

export function useAudioManager() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const isMutedRef = useRef(true);
  const currentTrackRef = useRef<string | null>(null);
  const [currentTrack, setCurrentTrack] = useState<string | null>(null);

  /** 播放季节BGM */
  const playSeasonBGM = useCallback((season: Season) => {
    const track = SEASON_TRACKS[season];
    playTrack(track);
  }, []);

  /** 播放梦蝶BGM */
  const playDreamBGM = useCallback(() => {
    playTrack(DREAM_TRACK);
  }, []);

  /** 通用播放逻辑 — 用ref避免闭包过期 */
  const playTrack = useCallback((track: string) => {
    // Same track already playing
    if (currentTrackRef.current === track && audioRef.current && !audioRef.current.paused) return;

    currentTrackRef.current = track;
    setCurrentTrack(track);

    const prevAudio = audioRef.current;

    // Create new audio
    const audio = new Audio(track);
    audio.loop = true;
    audio.volume = 0;
    audio.preload = 'auto';
    audioRef.current = audio;

    if (!isMutedRef.current) {
      // Cross-fade: fade out old, fade in new
      if (prevAudio && !prevAudio.paused) {
        fadeOut(prevAudio, 1500, () => {
          prevAudio.pause();
          prevAudio.src = '';
        });
        audio.play().then(() => {
          fadeIn(audio, 0.3, 2000);
        }).catch(() => {});
      } else {
        audio.play().then(() => {
          fadeIn(audio, 0.3, 2000);
        }).catch(() => {});
      }
    } else {
      // Muted — just stop old audio immediately
      if (prevAudio) {
        prevAudio.pause();
        prevAudio.src = '';
      }
    }
  }, []);

  const toggleMute = useCallback(() => {
    const newMuted = !isMutedRef.current;
    isMutedRef.current = newMuted;
    setIsMuted(newMuted);

    if (audioRef.current) {
      if (newMuted) {
        fadeOut(audioRef.current, 500, () => {
          audioRef.current?.pause();
        });
      } else {
        if (audioRef.current.paused) {
          audioRef.current.volume = 0;
          audioRef.current.play().then(() => {
            fadeIn(audioRef.current!, 0.3, 1000);
          }).catch(() => {});
        } else {
          fadeIn(audioRef.current, 0.3, 1000);
        }
      }
    }
  }, []);

  // Cleanup
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  return {
    playSeasonBGM,
    playDreamBGM,
    toggleMute,
    isMuted,
    currentTrack,
  };
}

// ---- Audio helpers ----

function fadeIn(audio: HTMLAudioElement, targetVol: number, durationMs: number) {
  const steps = 30;
  const stepTime = durationMs / steps;
  const volStep = targetVol / steps;
  let current = 0;
  const interval = setInterval(() => {
    current++;
    audio.volume = Math.min(targetVol, current * volStep);
    if (current >= steps) clearInterval(interval);
  }, stepTime);
}

function fadeOut(audio: HTMLAudioElement, durationMs: number, onDone?: () => void) {
  const steps = 20;
  const stepTime = durationMs / steps;
  const startVol = audio.volume;
  const volStep = startVol / steps;
  let current = 0;
  const interval = setInterval(() => {
    current++;
    audio.volume = Math.max(0, startVol - current * volStep);
    if (current >= steps) {
      clearInterval(interval);
      onDone?.();
    }
  }, stepTime);
}
