'use client';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Header } from '@/components/layout/header';
import { MusicPlayer } from '@/components/music/music-player';
import { HomePage } from '@/components/pages/home-page';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { getPersonalizedSongRecommendations } from '@/ai/flows/personalized-song-recommendations';
import { playlists, songs, type Song } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense, useEffect } from 'react';
import { useUser, useAuth } from '@/firebase';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { useRouter } from 'next/navigation';


async function RecommendationsSection() {
  // This is a server component that fetches data and passes it to a client component
  await getPersonalizedSongRecommendations({
    listeningHistory: 'lofi beats, synthwave, indie pop',
    preferences: 'upbeat and energetic music for coding',
  });
  // AI Flow is a mock, so we use placeholder songs
  const recommendedSongs: Song[] = songs.slice(0, 6);

  return <HomePage recommendedSongs={recommendedSongs} />;
}

function RecommendationsSkeleton() {
  return (
    <>
      <div className="mt-8">
        <h2 className="text-3xl font-bold mb-4">Made For You</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="border-none bg-card/50">
              <CardContent className="p-4">
                <Skeleton className="aspect-square rounded-md mb-4" />
                <Skeleton className="h-4 w-3/4 mb-2" />
                <Skeleton className="h-3 w-1/2" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <div className="mt-8">
        <h2 className="text-3xl font-bold mb-4">Your Library</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="border-none bg-card/50">
              <CardContent className="p-4">
                <Skeleton className="aspect-square rounded-md mb-4" />
                <Skeleton className="h-4 w-3/4 mb-2" />
                <Skeleton className="h-3 w-1/2" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}

function HeroSection({
  playlist,
  image,
}: {
  playlist: (typeof playlists)[0];
  image: (typeof PlaceHolderImages)[0] | undefined;
}) {
  return (
    <div className="relative rounded-xl overflow-hidden h-80 flex items-end p-8 bg-gradient-to-t from-black/80 to-transparent">
      {image && (
        <Image
          src={image.imageUrl}
          alt={image.description}
          fill
          data-ai-hint={image.imageHint}
          className="object-cover -z-10"
        />
      )}
      <div className="z-10 text-primary-foreground">
        <h3 className="text-sm font-semibold">Playlist</h3>
        <h1 className="text-5xl lg:text-7xl font-bold drop-shadow-lg">
          {playlist.name}
        </h1>
        <p className="mt-2 text-primary-foreground/80 max-w-lg">
          {playlist.songs.length} songs to unwind and focus. Curated by
          Harmonic AI.
        </p>
        <Button asChild className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90">
          <Link href="#">Play Now</Link>
        </Button>
      </div>
    </div>
  );
}

export default function Home() {
  const heroPlaylist = playlists[0];
  const heroImage = PlaceHolderImages.find((p) => p.id === 'album-art-2');
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      initiateAnonymousSignIn(auth);
    }
  }, [isUserLoading, user, auth, router]);

  if (isUserLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Skeleton className="w-48 h-48 rounded-full" />
      </div>
    );
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <Sidebar>
          <AppSidebar />
        </Sidebar>
        <SidebarInset className="pb-24">
          <Header />
          <main className="flex-1 p-4 md:p-8 pt-6">
            <HeroSection playlist={heroPlaylist} image={heroImage} />
            <Suspense fallback={<RecommendationsSkeleton />}>
              <RecommendationsSection />
            </Suspense>
          </main>
        </SidebarInset>
      </div>
      <MusicPlayer />
    </SidebarProvider>
  );
}
