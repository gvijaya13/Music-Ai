'use client';

import { generateMusicPoweredLightShow } from '@/ai/flows/music-powered-light-show';
import { useMusicPlayer } from '@/hooks/use-music-player';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

// A very simplified representation of a light show.
// In a real app, this would be a more complex object.
type LightShowEffect = {
  color: string;
  intensity: number; // 0-1
  pattern: 'pulse' | 'fade' | 'strobe';
};

export function LightShow() {
  const { isPlaying } = useMusicPlayer();
  const [effect, setEffect] = useState<LightShowEffect>({
    color: 'hsl(var(--primary))',
    intensity: 0,
    pattern: 'fade',
  });

  useEffect(() => {
    let interval: NodeJS.Timeout;

    const fetchLightShowData = async () => {
      try {
        const response = await generateMusicPoweredLightShow({
          musicAnalysis: 'tempo: 120, mood: energetic, beat: strong', // Mock analysis
        });
        
        // This is a mock parser. A real implementation would parse the complex
        // lightShowData string from the AI.
        const lightShowData = response.lightShowData;
        const newEffect: LightShowEffect = {
          color: `hsl(${Math.random() * 360}, 80%, 60%)`,
          intensity: Math.random() * 0.4 + 0.1,
          pattern: Math.random() > 0.5 ? 'pulse' : 'fade',
        };
        setEffect(newEffect);

      } catch (error) {
        console.error('Failed to generate light show:', error);
      }
    };

    if (isPlaying) {
      fetchLightShowData(); // Initial call
      interval = setInterval(fetchLightShowData, 2000); // Fetch new effect every 2 seconds
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
      setEffect(prev => ({ ...prev, intensity: 0 }));
    };
  }, [isPlaying]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden"
      aria-hidden="true"
    >
      <div
        className={cn(
          'absolute inset-0 transition-opacity duration-1000',
          effect.pattern === 'pulse' && 'animate-pulse',
        )}
        style={{
          background: `radial-gradient(circle, ${effect.color} 0%, transparent 70%)`,
          opacity: effect.intensity,
          transition: 'opacity 2s ease-in-out, background 2s ease-in-out',
        }}
      />
    </div>
  );
}
