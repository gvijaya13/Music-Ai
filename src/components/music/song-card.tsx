'use client';
import Image from 'next/image';
import { Play, MoreHorizontal } from 'lucide-react';
import type { Song } from '@/lib/data';
import { useMusicPlayer } from '@/hooks/use-music-player';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface SongCardProps {
  song: Song;
  playlist: Song[];
  onRemixClick: (song: Song) => void;
}

export function SongCard({ song, playlist, onRemixClick }: SongCardProps) {
  const { playSong } = useMusicPlayer();

  return (
    <Card className="overflow-hidden border-none bg-card/50 hover:bg-card/90 transition-colors group">
      <CardContent className="p-4">
        <div className="relative">
          <Image
            src={song.albumArt}
            alt={song.title}
            width={400}
            height={400}
            data-ai-hint={song.imageHint}
            className="rounded-md aspect-square object-cover"
          />
          <Button
            size="icon"
            className="absolute bottom-2 right-2 h-12 w-12 rounded-full bg-primary shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:scale-100 scale-90"
            onClick={() => playSong(song, playlist)}
          >
            <Play className="h-6 w-6 fill-primary-foreground text-primary-foreground" />
          </Button>
        </div>
        <div className="pt-4 flex justify-between items-start">
          <div>
            <h3 className="font-semibold truncate">{song.title}</h3>
            <p className="text-sm text-muted-foreground">{song.artist}</p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Add to playlist</DropdownMenuItem>
              <DropdownMenuItem onClick={() => onRemixClick(song)}>Remix with AI</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  );
}
