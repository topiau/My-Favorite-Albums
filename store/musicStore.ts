import { useState, useCallback } from 'react';

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  artwork?: string;
  uri: string;
}

export interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  progress: number;
  duration: number;
  volume: number;
  shuffle: boolean;
  repeat: 'off' | 'one' | 'all';
  queue: Track[];
  currentIndex: number;
}

const STORAGE_KEY = 'my_favorite_albums_tracks';

export function loadTracksFromStorage(): Track[] {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    }
  } catch {}
  return [];
}

export function saveTracksToStorage(tracks: Track[]) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tracks));
    }
  } catch {}
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
}

export const DEMO_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Midnight Drive',
    artist: 'Neon Waves',
    album: 'Night City',
    duration: 234,
    artwork: 'https://images.pexels.com/photos/1626481/pexels-photo-1626481.jpeg?auto=compress&cs=tinysrgb&w=300',
    uri: '',
  },
  {
    id: '2',
    title: 'Solar Flare',
    artist: 'Cosmic Drift',
    album: 'Starbound',
    duration: 198,
    artwork: 'https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=300',
    uri: '',
  },
  {
    id: '3',
    title: 'Urban Echo',
    artist: 'Bass Collective',
    album: 'Concrete Jungle',
    duration: 267,
    artwork: 'https://images.pexels.com/photos/167092/pexels-photo-167092.jpeg?auto=compress&cs=tinysrgb&w=300',
    uri: '',
  },
  {
    id: '4',
    title: 'Golden Hour',
    artist: 'Amber Skies',
    album: 'Sunset Sessions',
    duration: 312,
    artwork: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=300',
    uri: '',
  },
  {
    id: '5',
    title: 'Deep Blue',
    artist: 'Ocean Floor',
    album: 'Abyssal',
    duration: 245,
    artwork: 'https://images.pexels.com/photos/1694900/pexels-photo-1694900.jpeg?auto=compress&cs=tinysrgb&w=300',
    uri: '',
  },
  {
    id: '6',
    title: 'Firewall',
    artist: 'Neon Waves',
    album: 'Night City',
    duration: 189,
    artwork: 'https://images.pexels.com/photos/1626481/pexels-photo-1626481.jpeg?auto=compress&cs=tinysrgb&w=300',
    uri: '',
  },
  {
    id: '7',
    title: 'Velvet Thunder',
    artist: 'Storm Riders',
    album: 'Electric Dreams',
    duration: 276,
    artwork: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=300',
    uri: '',
  },
  {
    id: '8',
    title: 'Crystal Rain',
    artist: 'Amber Skies',
    album: 'Sunset Sessions',
    duration: 221,
    artwork: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=300',
    uri: '',
  },
];

export const EQ_BANDS = [
  { freq: '60 Hz', label: 'Sub' },
  { freq: '150 Hz', label: 'Warmth' },
  { freq: '400 Hz', label: 'Low Mid' },
  { freq: '1 kHz', label: 'Vocal' },
  { freq: '2.5 kHz', label: 'Presence' },
  { freq: '6 kHz', label: 'Brilliance' },
  { freq: '15 kHz', label: 'Air' },
];

export const EQ_PRESETS: Record<string, number[]> = {
  Normal: [0, 0, 0, 0, 0, 0, 0],
  Bass: [6, 4, 2, 0, -1, -2, -2],
  Treble: [-2, -1, 0, 1, 3, 5, 6],
  Vocal: [-2, 0, 2, 4, 3, 1, 0],
  Club: [4, 3, 1, 0, 1, 3, 4],
};

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
