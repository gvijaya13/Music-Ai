import { PlaceHolderImages } from './placeholder-images';

export type Song = {
  id: string;
  title: string;
  artist: string;
  duration: number; // in seconds
  albumArt: string;
  imageHint: string;
  audioSrc: string; // Placeholder for audio file
};

export type Playlist = {
  id: string;
  name: string;
  songs: Song[];
  createdBy: string;
};

const findImage = (id: string) => {
    const img = PlaceHolderImages.find(p => p.id === id);
    if (!img) {
        // Find an image that contains 'abstract' in its hint as a fallback
        const fallbackImg = PlaceHolderImages.find(p => p.imageHint.includes('abstract'));
        return {
            imageUrl: fallbackImg?.imageUrl || "https://picsum.photos/seed/error/400/400",
            imageHint: fallbackImg?.imageHint || "placeholder"
        }
    }
    return { imageUrl: img.imageUrl, imageHint: img.imageHint };
}

export const songs: Song[] = [
  {
    id: '1',
    title: 'Cosmic Drift',
    artist: 'Astro Beats',
    duration: 185,
    albumArt: findImage('album-art-1').imageUrl,
    imageHint: findImage('album-art-1').imageHint,
    audioSrc: '/audio/placeholder.mp3',
  },
  {
    id: '2',
    title: 'Midnight City',
    artist: 'Neon Dreams',
    duration: 220,
    albumArt: findImage('album-art-2').imageUrl,
    imageHint: findImage('album-art-2').imageHint,
    audioSrc: '/audio/placeholder.mp3',
  },
  {
    id: '3',
    title: 'Retro Vibes',
    artist: 'Cassette Funk',
    duration: 195,
    albumArt: findImage('album-art-3').imageUrl,
    imageHint: findImage('album-art-3').imageHint,
    audioSrc: '/audio/placeholder.mp3',
  },
  {
    id: '4',
    title: 'Echoes in Time',
    artist: 'Synthwave Rider',
    duration: 240,
    albumArt: findImage('album-art-4').imageUrl,
    imageHint: findImage('album-art-4').imageHint,
    audioSrc: '/audio/placeholder.mp3',
  },
  {
    id: '5',
    title: 'Live for the Drop',
    artist: 'DJ Anomaly',
    duration: 210,
    albumArt: findImage('album-art-5').imageUrl,
    imageHint: findImage('album-art-5').imageHint,
    audioSrc: '/audio/placeholder.mp3',
  },
  {
    id: '6',
    title: 'Starlight Serenade',
    artist: 'Luna',
    duration: 180,
    albumArt: findImage('album-art-6').imageUrl,
    imageHint: findImage('album-art-6').imageHint,
    audioSrc: '/audio/placeholder.mp3',
  },
  {
    id: '7',
    title: 'Acoustic Soul',
    artist: 'The Wanderers',
    duration: 205,
    albumArt: findImage('album-art-7').imageUrl,
    imageHint: findImage('album-art-7').imageHint,
    audioSrc: '/audio/placeholder.mp3',
  },
  {
    id: '8',
    title: 'Cybernetic Pulse',
    artist: 'System Grid',
    duration: 233,
    albumArt: findImage('album-art-8').imageUrl,
    imageHint: findImage('album-art-8').imageHint,
    audioSrc: '/audio/placeholder.mp3',
  },
];

export const playlists: Playlist[] = [
  {
    id: 'pl-1',
    name: 'Chill Beats',
    songs: [songs[0], songs[5], songs[6]],
    createdBy: 'AI',
  },
  {
    id: 'pl-2',
    name: 'Late Night Drive',
    songs: [songs[1], songs[3], songs[7]],
    createdBy: 'You',
  },
  {
    id: 'pl-3',
    name: 'Workout Mix',
    songs: [songs[2], songs[4]],
    createdBy: 'You',
  },
  {
    id: 'pl-4',
    name: 'Focus Flow',
    songs: [songs[0], songs[3]],
    createdBy: 'AI',
  },
  {
    id: 'pl-5',
    name: 'Indie Vibes',
    songs: [songs[6], songs[1]],
    createdBy: 'You',
  },
  {
    id: 'pl-6',
    name: 'Synthwave Dreams',
    songs: [songs[3], songs[7]],
    createdBy: 'You',
  },
];
