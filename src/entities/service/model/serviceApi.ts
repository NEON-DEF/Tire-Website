import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '@/src/shared/api/firebase';
import { DEFAULT_SERVICES, ServiceItem } from '@/src/shared/config/seedData';
import { clampString, createDocumentId, SCHEMA_LIMITS } from '@/src/shared/lib/validation';

const COLLECTION = 'services';

export interface ServicesListResult {
  items: ServiceItem[];
  fromFirestore: boolean;
}

export async function fetchServices(): Promise<ServicesListResult> {
  try {
    const q = query(collection(db, COLLECTION), orderBy('sortOrder', 'asc'), limit(100));
    const snap = await getDocs(q);
    if (snap.empty) {
      return { items: DEFAULT_SERVICES, fromFirestore: false };
    }
    const items: ServiceItem[] = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        title: String(data.title || ''),
        category: String(data.category || ''),
        description: String(data.description || ''),
        priceFrom: Number(data.priceFrom || 0),
        duration: String(data.duration || ''),
        imageUrl: typeof data.imageUrl === 'string' ? data.imageUrl : '',
        featured: Boolean(data.featured),
        sortOrder: Number(data.sortOrder ?? 10),
      };
    });
    return { items, fromFirestore: true };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, COLLECTION);
  }
}

export type ServiceInput = Omit<ServiceItem, 'id'>;

export async function createService(input: ServiceInput): Promise<string> {
  const id = createDocumentId('svc');
  const path = `${COLLECTION}/${id}`;
  const payload = {
    title: clampString(input.title, SCHEMA_LIMITS.serviceTitleMax),
    category: clampString(input.category, SCHEMA_LIMITS.serviceCategoryMax),
    description: clampString(input.description, SCHEMA_LIMITS.serviceDescriptionMax),
    priceFrom: Math.max(0, Math.min(10000000, Number(input.priceFrom) || 0)),
    duration: clampString(input.duration, SCHEMA_LIMITS.serviceDurationMax),
    imageUrl: clampString(input.imageUrl || '', SCHEMA_LIMITS.imageUrlMax),
    featured: Boolean(input.featured),
    sortOrder: Math.max(0, Math.min(10000, Number(input.sortOrder) || 1)),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, COLLECTION, id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateService(id: string, input: ServiceInput): Promise<void> {
  const path = `${COLLECTION}/${id}`;
  const payload = {
    title: clampString(input.title, SCHEMA_LIMITS.serviceTitleMax),
    category: clampString(input.category, SCHEMA_LIMITS.serviceCategoryMax),
    description: clampString(input.description, SCHEMA_LIMITS.serviceDescriptionMax),
    priceFrom: Math.max(0, Math.min(10000000, Number(input.priceFrom) || 0)),
    duration: clampString(input.duration, SCHEMA_LIMITS.serviceDurationMax),
    imageUrl: clampString(input.imageUrl || '', SCHEMA_LIMITS.imageUrlMax),
    featured: Boolean(input.featured),
    sortOrder: Math.max(0, Math.min(10000, Number(input.sortOrder) || 1)),
    updatedAt: serverTimestamp(),
  };

  try {
    await updateDoc(doc(db, COLLECTION, id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteService(id: string): Promise<void> {
  const path = `${COLLECTION}/${id}`;
  try {
    await deleteDoc(doc(db, COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function seedDefaultServicesToFirestore(): Promise<void> {
  try {
    const batch = writeBatch(db);
    for (const item of DEFAULT_SERVICES) {
      batch.set(doc(db, COLLECTION, item.id), {
        title: item.title,
        category: item.category,
        description: item.description,
        priceFrom: item.priceFrom,
        duration: item.duration,
        imageUrl: item.imageUrl || '',
        featured: item.featured,
        sortOrder: item.sortOrder,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, COLLECTION);
  }
}
