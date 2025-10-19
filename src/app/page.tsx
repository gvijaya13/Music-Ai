'use client';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Header } from '@/components/layout/header';
import { MusicPlayer } from '@/components/music/music-player';
import { Button } from '@/components/ui/button';
import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { playlists } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense, useEffect, type ReactNode } from 'react';
import { useUser, useAuth } from '@/firebase';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { useRouter } from 'next/navigation';
import { RecommendationsSkeleton } from '@/components/pages/recommendations-section';
import { RecommendationsSection } from '@/components/pages/recommendations-section';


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

function HomeClient({ children }: { children: ReactNode }) {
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
       <div className="flex min-h-screen bg-background">
        <Sidebar>
          <AppSidebar />
        </Sidebar>
        <SidebarInset className="pb-24">
          <Header />
          <main className="flex-1 p-4 md:p-8 pt-6">
            <RecommendationsSkeleton />
          </main>
        </SidebarInset>
      </div>
    );
  }

  return (
    <>
      <div className="flex min-h-screen bg-background">
        <Sidebar>
          <AppSidebar />
        </Sidebar>
        <SidebarInset className="pb-24">
          <Header />
          <main className="flex-1 p-4 md:p-8 pt-6">
            <HeroSection playlist={heroPlaylist} image={heroImage} />
            <Suspense fallback={<RecommendationsSkeleton />}>
              {children}
            </Suspense>
          </main>
        </SidebarInset>
      </div>
      <MusicPlayer />
    </>
  );
}


export default function Home() {
  return (
    <SidebarProvider>
      <HomeClient>
        <RecommendationsSection />
      </HomeClient>
    </SidebarProvider>
  );
}
