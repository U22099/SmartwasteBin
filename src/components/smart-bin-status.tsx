'use client';

import useSWR from 'swr';
import { AlertCircle, Trash, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

type BinStatus = 'Filled' | 'Not Filled';

const StatusIndicator = ({ status }: { status: BinStatus }) => {
  const isFilled = status === 'Filled';

  return (
    <div className="relative flex items-center justify-center">
      <div
        className={cn(
          'absolute rounded-full w-48 h-48 animate-pulse transition-colors duration-500',
          isFilled ? 'bg-accent/50' : 'bg-primary/50'
        )}
      />
      <div
        className={cn(
          'flex items-center justify-center rounded-full w-36 h-36 transition-colors duration-500',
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
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline">
            SmartBin Monitor
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-8">
          <div className="relative flex items-center justify-center">
            <Skeleton className="absolute rounded-full w-48 h-48" />
            <Skeleton className="rounded-full w-36 h-36" />
          </div>
          <div className="text-center space-y-2">
            <Skeleton className="h-7 w-40 mx-auto" />
            <Skeleton className="h-10 w-48 mx-auto" />
          </div>
          <Skeleton className="h-10 w-48 mt-4" />
        </CardContent>
      </Card>
    </div>
  );
};

export default function SmartBinStatus() {
  const { data, error, mutate } = useSWR('/api/bin-status', fetcher, {
    refreshInterval: 5000,
  });

  const status: BinStatus = data?.status || 'Not Filled';
  const isFilled = status === 'Filled';

  const toggleStatus = async () => {
    const newStatus = isFilled ? 'Not Filled' : 'Filled';
    try {
      await fetch('/api/bin-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      mutate();
    } catch (e) {
      console.error("Failed to update status");
    }
  };

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen p-4">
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
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline">
            SmartBin Monitor
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-8">
          <StatusIndicator status={status} />
          <div className="text-center">
            <p className="text-xl text-muted-foreground">Current Status:</p>
            <p
              className={cn(
                'text-4xl font-bold transition-colors duration-500',
                isFilled ? 'text-accent' : 'text-primary'
              )}
            >
              {status}
            </p>
          </div>
          <Button onClick={toggleStatus} variant="secondary" className="mt-4">
            Simulate Status Change
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
