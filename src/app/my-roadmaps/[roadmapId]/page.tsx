'use client';

import { useMemo } from 'react';
import { useUser, useFirestore, useDoc } from '@/firebase';
import { doc, DocumentData } from 'firebase/firestore';
import { useParams, useRouter } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Map, Tractor, Leaf, Droplets, Shield, Sun } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';

// This is from farming-roadmap.ts, but can't be imported because of 'use server'.
interface RoadmapStep {
  dayStart: number;
  dayEnd: number;
  title: string;
  description: string;
  tasks: {
    category: string;
    action: string;
  }[];
}

interface RoadmapDocument extends DocumentData {
    id: string;
    cropName: string;
    location: string;
    plotSize: string;
    roadmap: RoadmapStep[];
}

const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
        case 'fertilizer':
            return <Leaf className="h-5 w-5" />;
        case 'irrigation':
            return <Droplets className="h-5 w-5" />;
        case 'pest control':
            return <Shield className="h-5 w-5" />;
        default:
            return <Sun className="h-5 w-5" />;
    }
}

export default function RoadmapDetailsPage() {
  const { user, loading: userLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const params = useParams();
  const roadmapId = params.roadmapId as string;

  const roadmapRef = useMemo(() => {
    if (!user || !firestore || !roadmapId) return null;
    try {
        return doc(firestore, 'users', user.uid, 'roadmaps', roadmapId);
    } catch (e) {
        console.error("Error creating document reference:", e);
        return null;
    }
  }, [user, firestore, roadmapId]);

  const { data: roadmap, loading: roadmapLoading } = useDoc<RoadmapDocument>(roadmapRef);

  if (userLoading || roadmapLoading) {
    return (
        <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8 w-full max-w-4xl">
             <Skeleton className="h-8 w-48 mb-8" />
             <Skeleton className="h-12 w-full mb-2" />
             <Skeleton className="h-6 w-3/4 mb-8" />
             <div className="space-y-4">
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
             </div>
        </div>
    );
  }

  if (!user) {
    if (typeof window !== 'undefined') {
        router.push('/login');
    }
    return null;
  }
  
  if (!roadmap) {
      return (
          <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8 w-full max-w-4xl">
             <Button asChild variant="ghost" className="mb-4">
                <Link href="/my-roadmaps">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to My Roadmaps
                </Link>
            </Button>
            <Card className="text-center py-16">
                <CardContent className="pt-6">
                    <Map className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="text-xl font-semibold mt-4">Roadmap Not Found</h3>
                    <p className="text-muted-foreground mt-2">We couldn't find the roadmap you're looking for, or you may not have permission to view it.</p>
                </CardContent>
            </Card>
          </div>
      )
  }

  return (
    <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8 w-full max-w-4xl">
        <Button asChild variant="ghost" className="mb-4">
            <Link href="/my-roadmaps">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to My Roadmaps
            </Link>
        </Button>
        <div className="mb-8">
            <h1 className="text-3xl font-bold font-headline">{roadmap.cropName} Farming Roadmap</h1>
            <p className="text-muted-foreground">{roadmap.location} - {roadmap.plotSize}</p>
        </div>

        {roadmap.roadmap && roadmap.roadmap.length > 0 ? (
            <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
              {roadmap.roadmap.map((step, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="font-headline text-lg hover:no-underline">
                    <div className="flex items-center gap-4">
                      <Tractor className="h-6 w-6 text-primary" />
                      <div className="text-left">
                        <div>{step.title}</div>
                        <div className="text-sm font-normal text-muted-foreground">Days {step.dayStart} - {step.dayEnd}</div>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 text-sm pl-6 border-l-2 border-primary ml-3">
                     <p className="mb-4 text-muted-foreground">{step.description}</p>
                     <div className="space-y-4">
                       {step.tasks.map((task, taskIndex) => (
                         <div key={taskIndex} className="flex items-start gap-3">
                            <div className="text-primary mt-1">{getCategoryIcon(task.category)}</div>
                            <div>
                               <h4 className="font-semibold">{task.category}</h4>
                               <p className="text-muted-foreground">{task.action}</p>
                            </div>
                         </div>
                       ))}
                     </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <Card className="text-center py-10">
              <CardContent className="pt-6">
                <Map className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-4 text-lg font-medium">No Roadmap Details</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  This saved roadmap doesn't have any steps.
                </p>
              </CardContent>
            </Card>
          )}
    </div>
  )
}
