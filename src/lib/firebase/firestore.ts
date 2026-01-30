'use client';
import {
  Firestore,
  addDoc,
  collection,
  serverTimestamp,
} from 'firebase/firestore';
import type { FarmingRoadmapOutput, FarmingRoadmapInput } from '@/ai/flows/farming-roadmap';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export function saveRoadmap(
  firestore: Firestore,
  userId: string,
  inputs: FarmingRoadmapInput,
  roadmapOutput: FarmingRoadmapOutput
) {
  const roadmapData = {
    ...inputs,
    ...roadmapOutput,
    createdAt: serverTimestamp(),
  };

  const roadmapsCollection = collection(firestore, 'users', userId, 'roadmaps');
  
  addDoc(roadmapsCollection, roadmapData)
    .catch((serverError) => {
      const permissionError = new FirestorePermissionError({
        path: roadmapsCollection.path,
        operation: 'create',
        requestResourceData: roadmapData,
      });
      errorEmitter.emit('permission-error', permissionError);
    });
}
