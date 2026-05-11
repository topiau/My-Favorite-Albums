import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { Track, PlayerState, DEMO_TRACKS, loadTracksFromStorage, saveTracksToStorage, generateId } from './musicStore';

interface MusicContextType {
  tracks: Track[];
  playerState: PlayerState;
  eqValues: number[];
  eqPreset: string;
  sleepTimer: number | null;
  play: (track?: Track) => void;
  pause: () => void;
  togglePlay: () => void;
  next: () => void;
  prev: () => void;
  seek: (progress: number) => void;
  setVolume: (vol: number) => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  setEqValues: (values: number[]) => void;
  setEqPreset: (preset: string) => void;
  addTrack: (track: Track) => void;
  removeTrack: (id: string) => void;
  setQueue: (tracks: Track[], startIndex?: number) => void;
  reorderQueue: (from: number, to: number) => void;
  setSleepTimer: (minutes: number | null) => void;
  playCount: number;
}

const MusicContext = createContext<MusicContextType | null>(null);

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [tracks, setTracks] = useState<Track[]>(() => {
    const stored = loadTracksFromStorage();
    return stored.length > 0 ? stored : DEMO_TRACKS;
  });

  const [playerState, setPlayerState] = useState<PlayerState>({
    currentTrack: null,
    isPlaying: false,
    progress: 0,
    duration: 0,
    volume: 0.8,
    shuffle: false,
    repeat: 'off',
    queue: [],
    currentIndex: 0,
  });

  const [eqValues, setEqValues] = useState<number[]>([0, 0, 0, 0, 0, 0, 0]);
  const [eqPreset, setEqPresetState] = useState('Normal');
  const [sleepTimer, setSleepTimerState] = useState<number | null>(null);
  const [playCount, setPlayCount] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const sleepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    saveTracksToStorage(tracks);
  }, [tracks]);

  useEffect(() => {
    if (playerState.isPlaying) {
      intervalRef.current = setInterval(() => {
        setPlayerState(prev => {
          if (!prev.currentTrack) return prev;
          const newProgress = prev.progress + 1;
          if (newProgress >= prev.duration) {
            return prev;
          }
          return { ...prev, progress: newProgress };
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [playerState.isPlaying]);

  useEffect(() => {
    if (playerState.progress >= playerState.duration && playerState.duration > 0 && playerState.isPlaying) {
      handleTrackEnd();
    }
  }, [playerState.progress, playerState.duration, playerState.isPlaying]);

  const handleTrackEnd = useCallback(() => {
    if (playerState.repeat === 'one') {
      setPlayerState(prev => ({ ...prev, progress: 0 }));
    } else {
      next();
    }
  }, [playerState.repeat, playerState.queue, playerState.currentIndex, playerState.shuffle]);

  const play = useCallback((track?: Track) => {
    if (track) {
      const idx = playerState.queue.findIndex(t => t.id === track.id);
      setPlayerState(prev => ({
        ...prev,
        currentTrack: track,
        isPlaying: true,
        progress: 0,
        duration: track.duration,
        currentIndex: idx >= 0 ? idx : prev.currentIndex,
      }));
      setPlayCount(c => c + 1);
      if (track.uri && typeof window !== 'undefined') {
        if (audioRef.current) {
          audioRef.current.pause();
        }
        audioRef.current = new Audio(track.uri);
        audioRef.current.volume = playerState.volume;
        audioRef.current.play().catch(() => {});
      }
    } else {
      setPlayerState(prev => ({ ...prev, isPlaying: true }));
      if (audioRef.current) audioRef.current.play().catch(() => {});
    }
  }, [playerState.queue, playerState.volume]);

  const pause = useCallback(() => {
    setPlayerState(prev => ({ ...prev, isPlaying: false }));
    if (audioRef.current) audioRef.current.pause();
  }, []);

  const togglePlay = useCallback(() => {
    if (playerState.isPlaying) pause();
    else {
      if (playerState.currentTrack) play();
      else if (playerState.queue.length > 0) play(playerState.queue[0]);
    }
  }, [playerState.isPlaying, playerState.currentTrack, playerState.queue]);

  const next = useCallback(() => {
    const { queue, currentIndex, shuffle, repeat } = playerState;
    if (queue.length === 0) return;
    let nextIdx: number;
    if (shuffle) {
      nextIdx = Math.floor(Math.random() * queue.length);
    } else {
      nextIdx = currentIndex + 1;
      if (nextIdx >= queue.length) {
        if (repeat === 'all') nextIdx = 0;
        else {
          setPlayerState(prev => ({ ...prev, isPlaying: false }));
          return;
        }
      }
    }
    play(queue[nextIdx]);
    setPlayerState(prev => ({ ...prev, currentIndex: nextIdx }));
  }, [playerState.queue, playerState.currentIndex, playerState.shuffle, playerState.repeat]);

  const prev = useCallback(() => {
    const { queue, currentIndex, progress } = playerState;
    if (queue.length === 0) return;
    if (progress > 3) {
      setPlayerState(prev => ({ ...prev, progress: 0 }));
      if (audioRef.current) audioRef.current.currentTime = 0;
      return;
    }
    const prevIdx = currentIndex - 1 < 0 ? queue.length - 1 : currentIndex - 1;
    play(queue[prevIdx]);
    setPlayerState(prev => ({ ...prev, currentIndex: prevIdx }));
  }, [playerState.queue, playerState.currentIndex, playerState.progress]);

  const seek = useCallback((progress: number) => {
    setPlayerState(prev => ({ ...prev, progress }));
    if (audioRef.current) audioRef.current.currentTime = progress;
  }, []);

  const setVolume = useCallback((vol: number) => {
    setPlayerState(prev => ({ ...prev, volume: vol }));
    if (audioRef.current) audioRef.current.volume = vol;
  }, []);

  const toggleShuffle = useCallback(() => {
    setPlayerState(prev => ({ ...prev, shuffle: !prev.shuffle }));
  }, []);

  const toggleRepeat = useCallback(() => {
    setPlayerState(prev => ({
      ...prev,
      repeat: prev.repeat === 'off' ? 'all' : prev.repeat === 'all' ? 'one' : 'off',
    }));
  }, []);

  const setEqPreset = useCallback((preset: string) => {
    setEqPresetState(preset);
  }, []);

  const addTrack = useCallback((track: Track) => {
    setTracks(prev => {
      const exists = prev.find(t => t.id === track.id);
      if (exists) return prev;
      return [...prev, track];
    });
    setPlayerState(prev => ({
      ...prev,
      queue: [...prev.queue, track],
    }));
  }, []);

  const removeTrack = useCallback((id: string) => {
    setTracks(prev => prev.filter(t => t.id !== id));
  }, []);

  const setQueue = useCallback((newQueue: Track[], startIndex = 0) => {
    setPlayerState(prev => ({
      ...prev,
      queue: newQueue,
      currentIndex: startIndex,
    }));
    if (newQueue.length > 0) play(newQueue[startIndex]);
  }, []);

  const reorderQueue = useCallback((from: number, to: number) => {
    setPlayerState(prev => {
      const newQueue = [...prev.queue];
      const [item] = newQueue.splice(from, 1);
      newQueue.splice(to, 0, item);
      return { ...prev, queue: newQueue };
    });
  }, []);

  const setSleepTimer = useCallback((minutes: number | null) => {
    if (sleepTimerRef.current) clearTimeout(sleepTimerRef.current);
    setSleepTimerState(minutes);
    if (minutes) {
      sleepTimerRef.current = setTimeout(() => {
        pause();
        setSleepTimerState(null);
      }, minutes * 60 * 1000);
    }
  }, []);

  return (
    <MusicContext.Provider value={{
      tracks, playerState, eqValues, eqPreset, sleepTimer, playCount,
      play, pause, togglePlay, next, prev, seek, setVolume,
      toggleShuffle, toggleRepeat, setEqValues, setEqPreset,
      addTrack, removeTrack, setQueue, reorderQueue, setSleepTimer,
    }}>
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error('useMusic must be used within MusicProvider');
  return ctx;
}

export function useMusicSafe() {
  return useContext(MusicContext);
}
