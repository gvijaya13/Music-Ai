import { create } from 'zustand';
import type { Song } from '@/lib/data';

interface MusicPlayerState {
  activeSong: Song | null;
  currentPlaylist: Song[];
  isPlaying: boolean;
  volume: number;
  
  playSong: (song: Song, playlist?: Song[]) => void;
  togglePlay: () => void;
  playNext: () => void;
  playPrev: () => void;
  setVolume: (volume: number) => void;
}

export const useMusicPlayer = create<MusicPlayerState>((set, get) => ({
  activeSong: null,
  currentPlaylist: [],
  isPlaying: false,
  volume: 0.8,

  playSong: (song, playlist) => {
    set({ activeSong: song, isPlaying: true });
    if (playlist) {
      set({ currentPlaylist: playlist });
    }
  },

  togglePlay: () => {
    if (get().activeSong) {
      set((state) => ({ isPlaying: !state.isPlaying }));
    }
  },

  playNext: () => {
    const { activeSong, currentPlaylist } = get();
    if (!activeSong || currentPlaylist.length === 0) return;

    const currentIndex = currentPlaylist.findIndex(s => s.id === activeSong.id);
    const nextIndex = (currentIndex + 1) % currentPlaylist.length;
    set({ activeSong: currentPlaylist[nextIndex], isPlaying: true });
  },

  playPrev: () => {
    const { activeSong, currentPlaylist } = get();
    if (!activeSong || currentPlaylist.length === 0) return;

    const currentIndex = currentPlaylist.findIndex(s => s.id === activeSong.id);
    const prevIndex = (currentIndex - 1 + currentPlaylist.length) % currentPlaylist.length;
    set({ activeSong: currentPlaylist[prevIndex], isPlaying: true });
  },

  setVolume: (volume: number) => {
    set({ volume: Math.max(0, Math.min(1, volume)) });
  },
}));
