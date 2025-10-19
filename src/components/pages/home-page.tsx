'use client';

import { SongCard } from '@/components/music/song-card';
import { Card, CardContent } from '@/components/ui/card';
import { playlists, Song, songs as allSongs } from '@/lib/data';
import Image from 'next/image';
import { useState } from 'react';
import { RemixTool } from '../music/remix-tool';
import Link from 'next/link';

interface HomePageProps {
    recommendedSongs: Song[];
}

export function HomePage({ recommendedSongs }: HomePageProps) {
  const [remixSong, setRemixSong] = useState<Song | null>(null);

  const handleRemixClick = (song: Song) => {
    setRemixSong(song);
  };
  
  return (
    <>
      <div className="mt-8">
        <h2 className="text-3xl font-headline font-bold mb-4">Made For You</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {recommendedSongs.map(song => (
            <SongCard key={song.id} song={song} playlist={recommendedSongs} onRemixClick={handleRemixClick} />
          ))}
        </div>
      </div>
      <div className="mt-8">
        <h2 className="text-3xl font-headline font-bold mb-4">Your Library</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {playlists.map(p => (
            <Link href="#" key={p.id}>
              <Card className="bg-card/50 hover:bg-card/90 transition-colors h-full">
                <CardContent className='p-4'>
                  <Image src={p.songs[0].albumArt} alt={p.name} width={400} height={400} data-ai-hint={p.songs[0].imageHint} className="rounded-md aspect-square object-cover mb-4" />
                  <h3 className="font-semibold truncate">{p.name}</h3>
                  <p className="text-sm text-muted-foreground">{p.songs.length} songs</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
      <div className="mt-8">
        <h2 className="text-3xl font-headline font-bold mb-4">All Songs</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {allSongs.map(song => (
            <SongCard key={song.id} song={song} playlist={allSongs} onRemixClick={handleRemixClick} />
          ))}
        </div>
      </div>
      <RemixTool song={remixSong} open={!!remixSong} onOpenChange={() => setRemixSong(null)} />
    </>
  );
}
