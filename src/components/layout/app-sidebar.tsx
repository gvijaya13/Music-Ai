'use client';

import {
  Home,
  Library,
  Plus,
  Radio,
  Search,
  ListMusic,
} from 'lucide-react';
import Link from 'next/link';
import {
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/visuals/logo';
import { playlists } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';
import { useMusicPlayer } from '@/hooks/use-music-player';

export function AppSidebar() {
  const frequentlyPlayed = useMusicPlayer(state => state.frequentlyPlayed);

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-3">
          <Logo className="w-8 h-8" />
          <h1 className="text-xl font-bold">Spotify</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive>
              <Link href="/">
                <Home />
                Home
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="#">
                <Search />
                Search
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="#">
                <Library />
                Your Library
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        
        <SidebarGroup className='p-0'>
            <Separator className="my-2" />
            
            {frequentlyPlayed.length > 0 && (
              <>
                <div className='flex justify-between items-center px-2'>
                  <SidebarGroupLabel>Frequently Played</SidebarGroupLabel>
                </div>
                <SidebarMenu className="px-2">
                  {frequentlyPlayed.map((song) => (
                      <SidebarMenuItem key={song.id}>
                      <SidebarMenuButton asChild>
                          <Link href="#">
                          <ListMusic className="w-4 h-4 mr-2 flex-shrink-0" />
                          {song.title}
                          </Link>
                      </SidebarMenuButton>
                      </SidebarMenuItem>
                  ))}
                </SidebarMenu>
                <Separator className="my-2" />
              </>
            )}

            <div className='flex justify-between items-center px-2'>
                <SidebarGroupLabel>Playlists</SidebarGroupLabel>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                    <Plus className="h-4 w-4" />
                </Button>
            </div>
            <ScrollArea className="h-[calc(100vh-34rem)]">
                <SidebarMenu>
                {playlists.map((playlist) => (
                    <SidebarMenuItem key={playlist.id}>
                    <SidebarMenuButton asChild>
                        <Link href="#">
                        <div className="w-6 h-6 mr-2 flex-shrink-0 rounded bg-muted"></div>
                        {playlist.name}
                        </Link>
                    </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
                </SidebarMenu>
            </ScrollArea>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src="https://picsum.photos/seed/user/100/100" data-ai-hint="profile picture" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-semibold text-sm">User One</span>
            <span className="text-xs text-muted-foreground">Free Plan</span>
          </div>
        </div>
      </SidebarFooter>
    </>
  );
}
