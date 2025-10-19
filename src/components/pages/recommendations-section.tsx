import { getPersonalizedSongRecommendations } from '@/ai/flows/personalized-song-recommendations';
import { songs, type Song } from '@/lib/data';
import { HomePage } from '@/components/pages/home-page';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export async function RecommendationsSection() {
  // This is a server component that fetches data and passes it to a client component
  await getPersonalizedSongRecommendations({
    listeningHistory: 'lofi beats, synthwave, indie pop',
    preferences: 'upbeat and energetic music for coding',
  });
  // AI Flow is a mock, so we use placeholder songs
  const recommendedSongs: Song[] = songs.slice(0, 6);

  return <HomePage recommendedSongs={recommendedSongs} />;
}

export function RecommendationsSkeleton() {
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
