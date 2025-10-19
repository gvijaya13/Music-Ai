'use client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import type { Song } from '@/lib/data';
import { generateRemixedMusic } from '@/ai/flows/generate-remixed-music';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

const genres = ['Jazz', 'Techno', 'Lo-fi', 'Classical', 'Salsa', 'Rock'];

interface RemixToolProps {
  song: Song | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function RemixTool({ song, open, onOpenChange }: RemixToolProps) {
  const [selectedGenre, setSelectedGenre] = useState(genres[0]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleRemix = async () => {
    if (!song) return;
    setIsLoading(true);
    try {
      // In a real app, we'd fetch the song data and convert it to a data URI.
      // Here we're using a placeholder.
      const fakeSongDataUri = 'data:audio/mpeg;base64,SUQz...';
      
      const result = await generateRemixedMusic({
        songDataUri: fakeSongDataUri,
        genre: selectedGenre,
      });

      // The AI flow is a mock, so we'll just show a success message.
      toast({
        title: 'Remix Complete!',
        description: `"${song.title}" has been remixed into a ${selectedGenre} track.`,
      });

      onOpenChange(false);
    } catch (error) {
      console.error('Remix failed:', error);
      toast({
        variant: 'destructive',
        title: 'Remix Failed',
        description: 'Could not generate AI music remix.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>AI Music Remix</DialogTitle>
          <DialogDescription>
            Transform "{song?.title}" into a new genre using AI.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="genre" className="text-right">
              Genre
            </Label>
            <Select value={selectedGenre} onValueChange={setSelectedGenre}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select a genre" />
              </SelectTrigger>
              <SelectContent>
                {genres.map((genre) => (
                  <SelectItem key={genre} value={genre}>
                    {genre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleRemix} disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Remix Song
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
