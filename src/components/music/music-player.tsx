'use client';

import Image from 'next/image';
import {
  SkipBack,
  SkipForward,
  Play,
  Pause,
  Volume2,
  Repeat,
  Shuffle,
  Wand2,
  Palette,
} from 'lucide-react';
import { useMusicPlayer } from '@/hooks/use-music-player';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { useState } from 'react';
import { LightShow } from '../visuals/light-show';
import { RemixTool } from './remix-tool';

export function MusicPlayer() {
  const { activeSong, isPlaying, togglePlay, playNext, playPrev } = useMusicPlayer();
  const [showLightShow, setShowLightShow] = useState(false);
  const [isRemixOpen, setRemixOpen] = useState(false);

  if (!activeSong) {
    return (
        <footer className="fixed bottom-0 left-0 right-0 z-50 h-24 bg-background/80 backdrop-blur-md border-t">
             <div className="container mx-auto h-full flex items-center justify-center">
                <p className="text-muted-foreground">Select a song to start listening</p>
             </div>
        </footer>
    );
  }
  
  const formatDuration = (secs: number) => {
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };


  return (
    <>
    <footer className="fixed bottom-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-t">
      {showLightShow && <LightShow />}
      <div className="container mx-auto px-4">
        <div className="h-24 flex items-center justify-between">
          <div className="w-1/4 flex items-center gap-4 truncate">
            <Image
              src={activeSong.albumArt}
              alt={activeSong.title}
              width={64}
              height={64}
              data-ai-hint={activeSong.imageHint}
              className="rounded-md flex-shrink-0"
            />
            <div className="truncate">
              <p className="font-semibold truncate">{activeSong.title}</p>
              <p className="text-sm text-muted-foreground truncate">{activeSong.artist}</p>
            </div>
          </div>

          <div className="w-1/2 flex flex-col items-center gap-2">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                <Shuffle />
              </Button>
              <Button variant="ghost" size="icon" onClick={playPrev}>
                <SkipBack />
              </Button>
              <Button size="icon" className="h-12 w-12 rounded-full" onClick={togglePlay}>
                {isPlaying ? <Pause className="h-6 w-6 fill-current" /> : <Play className="h-6 w-6 fill-current" />}
              </Button>
              <Button variant="ghost" size="icon" onClick={playNext}>
                <SkipForward />
              </Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                <Repeat />
              </Button>
            </div>
            <div className="w-full flex items-center gap-2 text-xs text-muted-foreground">
                <span>0:42</span>
                <Slider defaultValue={[25]} max={100} step={1} className="w-full" />
                <span>{formatDuration(activeSong.duration)}</span>
            </div>
          </div>

          <div className="w-1/4 flex items-center justify-end gap-2">
             <Button variant={showLightShow ? "secondary" : "ghost"} size="icon" onClick={() => setShowLightShow(s => !s)}>
              <Palette />
            </Button>
             <Button variant="ghost" size="icon" onClick={() => setRemixOpen(true)}>
              <Wand2 />
            </Button>
            <Volume2 />
            <Slider defaultValue={[80]} max={100} step={1} className="w-24" />
          </div>
        </div>
      </div>
    </footer>
    <RemixTool song={activeSong} open={isRemixOpen} onOpenChange={setRemixOpen} />
    </>
  );
}
