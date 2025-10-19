import { create } from 'zustand';
import type { Song } from '@/lib/data';
import { songs as allSongs } from '@/lib/data';

const FREQUENTLY_PLAYED_THRESHOLD = 3;

interface MusicPlayerState {
  activeSong: Song | null;
  currentPlaylist: Song[];
  isPlaying: boolean;
  volume: number;
  playCounts: Record<string, number>;
  frequentlyPlayed: Song[];

  playSong: (song: Song, playlist?: Song[]) => void;
  togglePlay: () => void;
  playNext: () => void;
  playPrev: () => void;
  setVolume: (volume: number) => void;
  incrementPlayCount: (songId: string) => void;
}

export const useMusicPlayer = create<MusicPlayerState>((set, get) => ({
  activeSong: null,
  currentPlaylist: [],
  isPlaying: false,
  volume: 0.8,
  playCounts: {},
  frequentlyPlayed: [],

  incrementPlayCount: (songId: string) => {
    const { playCounts, frequentlyPlayed } = get();
    const newCounts = { ...playCounts };
    newCounts[songId] = (newCounts[songId] || 0) + 1;
    set({ playCounts: newCounts });

    if (
      newCounts[songId] >= FREQUENTLY_PLAYED_THRESHOLD &&
      !frequentlyPlayed.some(s => s.id === songId)
    ) {
      const songToAdd = allSongs.find(s => s.id === songId);
      if (songToAdd) {
        set({ frequentlyPlayed: [...frequentlyPlayed, songToAdd] });
      }
    }
  },

  playSong: (song, playlist) => {
    get().incrementPlayCount(song.id);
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
    const nextSong = currentPlaylist[nextIndex];
    set({ activeSong: nextSong, isPlaying: true });
    get().incrementPlayCount(nextSong.id);
  },

  playPrev: () => {
    const { activeSong, currentPlaylist } = get();
    if (!activeSong || currentPlaylist.length === 0) return;

    const currentIndex = currentPlaylist.findIndex(s => s.id === activeSong.id);
    const prevIndex = (currentIndex - 1 + currentPlaylist.length) % currentPlaylist.length;
    const prevSong = currentPlaylist[prevIndex];
    set({ activeSong: prevSong, isPlaying: true });
    get().incrementPlayCount(prevSong.id);
  },

  setVolume: (volume: number) => {
    set({ volume: Math.max(0, Math.min(1, volume)) });
  },
}));
