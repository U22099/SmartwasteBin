'use client';

import { useEffect, useRef, useState } from 'react';
import useSWR from 'swr';
import Image from 'next/image';
import { AlertCircle, Trash, Trash2, Volume2, VolumeX } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { PlaceHolderImages } from '@/lib/placeholder-images';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

type BinStatus = 'Filled' | 'Not Filled';

const StatusIndicator = ({ status }: { status: BinStatus }) => {
  const isFilled = status === 'Filled';

  return (
    <div className="relative flex items-center justify-center w-48 h-48">
      <div
        className={cn(
          'absolute rounded-full w-full h-full animate-water-pulse',
          isFilled ? 'bg-accent/30' : 'bg-primary/30'
        )}
      />
      <div
        className={cn(
          'flex items-center justify-center rounded-full w-36 h-36 transition-colors duration-1000 transform group-hover:scale-110',
          isFilled ? 'bg-accent' : 'bg-primary'
        )}
      >
        {isFilled ? (
          <Trash2 className="w-20 h-20 text-accent-foreground" />
        ) : (
          <Trash className="w-20 h-20 text-primary-foreground" />
        )}
      </div>
    </div>
  );
};

const StatusSkeleton = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-background">
      <Card className="w-full max-w-md shadow-2xl bg-card/80 border-border backdrop-blur-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline text-card-foreground">
            SmartBin Monitor
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-8">
          <div className="relative flex items-center justify-center w-48 h-48">
            <Skeleton className="absolute rounded-full w-full h-full bg-muted" />
            <Skeleton className="rounded-full w-36 h-36 bg-muted" />
          </div>
          <div className="text-center space-y-2">
            <Skeleton className="h-7 w-40 mx-auto bg-muted" />
            <Skeleton className="h-10 w-48 mx-auto bg-muted" />
          </div>
          <Skeleton className="h-10 w-48 mt-4 bg-muted" />
        </CardContent>
      </Card>
    </div>
  );
};

export default function SmartBinStatus() {
  const { data, error, mutate } = useSWR('/api/bin-status', fetcher, {
    refreshInterval: 5000,
  });
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMuted, setIsMuted] = useState(false);


  const status: BinStatus = data?.status || 'Not Filled';
  const isFilled = status === 'Filled';

  useEffect(() => {
    if (audioRef.current) {
      if (isFilled && !isMuted) {
        audioRef.current.loop = true;
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      } else {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }
  }, [isFilled, isMuted]);

  const backgroundImage = isFilled ? PlaceHolderImages.find(img => img.id === 'overflowing_bin') : PlaceHolderImages.find(img => img.id === 'neat_bins');

  const toggleStatus = async () => {
    const newStatus = isFilled ? 'Not Filled' : 'Filled';
    try {
      await fetch('/api/bin-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      mutate({ status: newStatus }, false);
    } catch (e) {
      console.error("Failed to update status");
    }
  };

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen p-4 bg-background">
        <Alert variant="destructive" className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            Failed to load bin status. Please check your connection and try again.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  if (!data) return <StatusSkeleton />;

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen p-4 text-white overflow-hidden">
      {backgroundImage && (
        <Image
          src={backgroundImage.imageUrl}
          alt={backgroundImage.description}
          data-ai-hint={backgroundImage.imageHint}
          fill
          className="object-cover -z-20 transition-opacity duration-1000"
          quality={80}
        />
      )}
      <div
        className={cn(
          'absolute inset-0 -z-10 transition-colors duration-1000 backdrop-blur-sm',
          isFilled ? 'bg-accent/20' : 'bg-primary/20'
        )}
      />

      <Button
        variant="ghost"
        size="icon"
        className="absolute top-4 right-4 text-white/80 hover:text-white hover:bg-white/10"
        onClick={() => setIsMuted(!isMuted)}
      >
        {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
        <span className="sr-only">{isMuted ? 'Unmute' : 'Mute'}</span>
      </Button>

      <Card className="w-full max-w-md shadow-2xl group bg-card/80 border-border backdrop-blur-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline text-card-foreground">
            SmartBin Monitor
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-8">
          <StatusIndicator status={status} />
          <div className="text-center">
            <p className="text-xl text-muted-foreground">Current Status:</p>
            <p
              className={cn(
                'text-4xl font-bold transition-colors duration-1000',
                isFilled ? 'text-accent' : 'text-primary'
              )}
            >
              {status}
            </p>
          </div>
        </CardContent>
      </Card>
      <audio ref={audioRef} src="https://www.soundjay.com/phone/sounds/telephone-ring-03b.mp3" />
    </div>
  );
}