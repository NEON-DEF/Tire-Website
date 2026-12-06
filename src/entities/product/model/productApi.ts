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
import { DEFAULT_PRODUCTS, ProductItem } from '@/src/shared/config/seedData';
import { clampString, createDocumentId, SCHEMA_LIMITS } from '@/src/shared/lib/validation';

const COLLECTION = 'products';

export interface ProductsListResult {
  items: ProductItem[];
  fromFirestore: boolean;
}

export async function fetchProducts(): Promise<ProductsListResult> {
  try {
    const q = query(collection(db, COLLECTION), orderBy('name', 'asc'), limit(100));
    const snap = await getDocs(q);
    if (snap.empty) {
      return { items: DEFAULT_PRODUCTS, fromFirestore: false };
    }
    const items: ProductItem[] = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        name: String(data.name || ''),
        category: String(data.category || ''),
        sku: String(data.sku || ''),
        description: String(data.description || ''),
        price: Number(data.price || 0),
        inStock: Boolean(data.inStock),
        imageUrl: typeof data.imageUrl === 'string' ? data.imageUrl : '',
      };
    });
    return { items, fromFirestore: true };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, COLLECTION);
  }
}

export type ProductInput = Omit<ProductItem, 'id'>;

function sanitizeSku(raw: string): string {
  const cleaned = raw.trim().replace(/[^a-zA-Z0-9_.-]/g, '-');
  return (cleaned.length >= 2 ? cleaned : `SKU-${Date.now()}`).slice(0, SCHEMA_LIMITS.productSkuMax);
}

export async function createProduct(input: ProductInput): Promise<string> {
  const id = createDocumentId('prod');
  const path = `${COLLECTION}/${id}`;
  const payload = {
    name: clampString(input.name, SCHEMA_LIMITS.productNameMax),
    category: clampString(input.category, SCHEMA_LIMITS.productCategoryMax),
    sku: sanitizeSku(input.sku),
    description: clampString(input.description, SCHEMA_LIMITS.productDescriptionMax),
    price: Math.max(0, Math.min(10000000, Number(input.price) || 0)),
    inStock: Boolean(input.inStock),
    imageUrl: clampString(input.imageUrl || '', SCHEMA_LIMITS.imageUrlMax),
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

export async function updateProduct(id: string, input: ProductInput): Promise<void> {
  const path = `${COLLECTION}/${id}`;
  const payload = {
    name: clampString(input.name, SCHEMA_LIMITS.productNameMax),
    category: clampString(input.category, SCHEMA_LIMITS.productCategoryMax),
    sku: sanitizeSku(input.sku),
    description: clampString(input.description, SCHEMA_LIMITS.productDescriptionMax),
    price: Math.max(0, Math.min(10000000, Number(input.price) || 0)),
    inStock: Boolean(input.inStock),
    imageUrl: clampString(input.imageUrl || '', SCHEMA_LIMITS.imageUrlMax),
    updatedAt: serverTimestamp(),
  };

  try {
    await updateDoc(doc(db, COLLECTION, id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteProduct(id: string): Promise<void> {
  const path = `${COLLECTION}/${id}`;
  try {
    await deleteDoc(doc(db, COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function seedDefaultProductsToFirestore(): Promise<void> {
  try {
    const batch = writeBatch(db);
    for (const item of DEFAULT_PRODUCTS) {
      batch.set(doc(db, COLLECTION, item.id), {
        name: item.name,
        category: item.category,
        sku: item.sku,
        description: item.description,
        price: item.price,
        inStock: item.inStock,
        imageUrl: item.imageUrl || '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, COLLECTION);
  }
}
