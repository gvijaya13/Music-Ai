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
import { useEffect, useRef, useState } from 'react';
import { LightShow } from '../visuals/light-show';
import { RemixTool } from './remix-tool';
import type { Song } from '@/lib/data';

export function MusicPlayer() {
  const {
    activeSong,
    isPlaying,
    togglePlay,
    playNext,
    playPrev,
    volume,
    setVolume,
  } = useMusicPlayer();
  const [showLightShow, setShowLightShow] = useState(false);
  const [isRemixOpen, setRemixOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      if (isPlaying) {
        audio.play().catch(e => console.error("Playback failed:", e));
      } else {
        audio.pause();
      }
    }
  }, [isPlaying, activeSong]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = volume;
    }
  }, [volume]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };
  
  const handleSongEnd = () => {
    playNext();
  };

  const handleSeek = (value: number[]) => {
    if (audioRef.current) {
        audioRef.current.currentTime = value[0];
        setProgress(value[0]);
    }
  };

  const formatDuration = (secs: number) => {
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return isNaN(minutes) ? '0:00' : `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  if (!activeSong) {
    return (
      <footer className="fixed bottom-0 left-0 right-0 z-50 h-24 bg-background/80 backdrop-blur-md border-t">
        <div className="container mx-auto h-full flex items-center justify-center">
          <p className="text-muted-foreground">
            Select a song to start listening
          </p>
        </div>
      </footer>
    );
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={activeSong.audioSrc}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleSongEnd}
        className="hidden"
      />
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
                <p className="text-sm text-muted-foreground truncate">
                  {activeSong.artist}
                </p>
              </div>
            </div>

            <div className="w-1/2 flex flex-col items-center gap-2">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Shuffle />
                </Button>
                <Button variant="ghost" size="icon" onClick={playPrev}>
                  <SkipBack />
                </Button>
                <Button
                  size="icon"
                  className="h-12 w-12 rounded-full"
                  onClick={togglePlay}
                >
                  {isPlaying ? (
                    <Pause className="h-6 w-6 fill-current" />
                  ) : (
                    <Play className="h-6 w-6 fill-current" />
                  )}
                </Button>
                <Button variant="ghost" size="icon" onClick={playNext}>
                  <SkipForward />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Repeat />
                </Button>
              </div>
              <div className="w-full flex items-center gap-2 text-xs text-muted-foreground">
                <span>{formatDuration(progress)}</span>
                <Slider
                  value={[progress]}
                  max={duration}
                  step={1}
                  className="w-full"
                  onValueChange={handleSeek}
                />
                <span>{formatDuration(duration)}</span>
              </div>
            </div>

            <div className="w-1/4 flex items-center justify-end gap-2">
              <Button
                variant={showLightShow ? 'secondary' : 'ghost'}
                size="icon"
                onClick={() => setShowLightShow(s => !s)}
              >
                <Palette />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setRemixOpen(true)}
              >
                <Wand2 />
              </Button>
              <Volume2 />
              <Slider
                defaultValue={[volume * 100]}
                max={100}
                step={1}
                className="w-24"
                onValueChange={value => setVolume(value[0] / 100)}
              />
            </div>
          </div>
        </div>
      </footer>
      <RemixTool
        song={activeSong}
        open={isRemixOpen}
        onOpenChange={setRemixOpen}
      />
    </>
  );
}