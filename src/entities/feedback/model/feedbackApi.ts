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
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '@/src/shared/api/firebase';
import { clampString, createDocumentId, SCHEMA_LIMITS } from '@/src/shared/lib/validation';

const COLLECTION = 'feedbacks';

export interface FeedbackEntry {
  id: string;
  customerName: string;
  phone: string;
  carModel: string;
  serviceType: string;
  message: string;
  status: 'new' | 'processed';
  createdAtLabel: string;
}

export interface FeedbackCreateInput {
  customerName: string;
  phone: string;
  carModel?: string;
  serviceType?: string;
  message?: string;
}

export async function submitFeedback(input: FeedbackCreateInput): Promise<void> {
  const id = createDocumentId('fb');
  const path = `${COLLECTION}/${id}`;
  const payload = {
    customerName: clampString(input.customerName, SCHEMA_LIMITS.feedbackNameMax),
    phone: clampString(input.phone, SCHEMA_LIMITS.phoneMax),
    carModel: clampString(input.carModel || '', SCHEMA_LIMITS.feedbackCarMax),
    serviceType: clampString(input.serviceType || '', SCHEMA_LIMITS.feedbackServiceMax),
    message: clampString(input.message || '', SCHEMA_LIMITS.feedbackMessageMax),
    status: 'new',
    createdAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, COLLECTION, id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchFeedbacks(): Promise<FeedbackEntry[]> {
  try {
    const q = query(collection(db, COLLECTION), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      const ts = data.createdAt instanceof Timestamp ? data.createdAt.toDate() : null;
      return {
        id: d.id,
        customerName: String(data.customerName || ''),
        phone: String(data.phone || ''),
        carModel: String(data.carModel || ''),
        serviceType: String(data.serviceType || ''),
        message: String(data.message || ''),
        status: data.status === 'processed' ? 'processed' : 'new',
        createdAtLabel: ts
          ? ts.toLocaleString('ru-RU', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })
          : 'Только что',
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, COLLECTION);
  }
}

export async function updateFeedbackStatus(
  id: string,
  status: 'new' | 'processed'
): Promise<void> {
  const path = `${COLLECTION}/${id}`;
  try {
    await updateDoc(doc(db, COLLECTION, id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteFeedback(id: string): Promise<void> {
  const path = `${COLLECTION}/${id}`;
  try {
    await deleteDoc(doc(db, COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
