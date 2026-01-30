'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useUser, useFirestore, useCollection } from '@/firebase';
import { collection, query, orderBy, DocumentData } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, PlusCircle, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';

interface Roadmap extends DocumentData {
    id: string;
    cropName: string;
    location: string;
    createdAt: {
        seconds: number;
        nanoseconds: number;
    };
}

function RoadmapCard({ roadmap }: { roadmap: Roadmap }) {
    const createdAtDate = roadmap.createdAt ? new Date(roadmap.createdAt.seconds * 1000) : new Date();

    return (
        <Card className="h-full flex flex-col group-hover:border-primary transition-all duration-300 group-hover:shadow-lg">
            <CardHeader>
                <CardTitle>{roadmap.cropName}</CardTitle>
                <CardDescription>{roadmap.location}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground">
                    Created on {format(createdAtDate, "PPP")}
                </p>
            </CardContent>
            <CardFooter>
                <div className="w-full flex justify-end">
                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
            </CardFooter>
        </Card>
    )
}

export default function MyRoadmapsPage() {
    const { user, loading: userLoading } = useUser();
    const firestore = useFirestore();
    const router = useRouter();

    const roadmapsQuery = useMemo(() => {
        if (!user || !firestore) return null;
        return query(
            collection(firestore, 'users', user.uid, 'roadmaps'),
            orderBy('createdAt', 'desc')
        );
    }, [user, firestore]);

    const { data: roadmaps, loading: roadmapsLoading } = useCollection<Roadmap>(roadmapsQuery);

    if (userLoading) {
        return (
            <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8 w-full max-w-4xl">
                <Skeleton className="h-8 w-48 mb-8" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Skeleton className="h-48 w-full" />
                    <Skeleton className="h-48 w-full" />
                    <Skeleton className="h-48 w-full" />
                </div>
            </div>
        )
    }

    if (!user) {
        // Redirect to login if not authenticated
        if (typeof window !== 'undefined') {
            router.push('/login');
        }
        return null;
    }

    return (
        <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8 w-full max-w-4xl">
            <Button asChild variant="ghost" className="mb-4">
                <Link href="/">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Dashboard
                </Link>
            </Button>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-headline">My Saved Roadmaps</h1>
                    <p className="text-muted-foreground">Here are all the farming roadmaps you've generated.</p>
                </div>
                <Button asChild>
                    <Link href="/farming-guide">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Create New
                    </Link>
                </Button>
            </div>
            
            {roadmapsLoading && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Skeleton className="h-48 w-full" />
                    <Skeleton className="h-48 w-full" />
                    <Skeleton className="h-48 w-full" />
                </div>
            )}

            {!roadmapsLoading && roadmaps && roadmaps.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {roadmaps.map(roadmap => (
                        <Link href={`/my-roadmaps/${roadmap.id}`} key={roadmap.id} className="group">
                           <RoadmapCard roadmap={roadmap} />
                        </Link>
                    ))}
                </div>
            )}

            {!roadmapsLoading && (!roadmaps || roadmaps.length === 0) && (
                <Card className="text-center py-16">
                    <CardContent className="pt-6">
                        <h3 className="text-xl font-semibold">No Roadmaps Yet</h3>
                        <p className="text-muted-foreground mt-2 mb-6">You haven't created any farming roadmaps.</p>
                        <Button asChild>
                            <Link href="/farming-guide">Create Your First Roadmap</Link>
                        </Button>
                    </CardContent>
                </Card>
            )}

        </div>
    )
}
