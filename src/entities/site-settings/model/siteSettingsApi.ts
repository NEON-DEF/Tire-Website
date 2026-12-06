import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '@/src/shared/api/firebase';
import { DEFAULT_SITE_SETTINGS, SiteSettings } from '@/src/shared/config/seedData';
import { clampString, SCHEMA_LIMITS } from '@/src/shared/lib/validation';

const COLLECTION = 'siteSettings';
const DOC_ID = 'main';

export interface SiteSettingsResult {
  settings: SiteSettings;
  fromFirestore: boolean;
}

export async function fetchSiteSettings(): Promise<SiteSettingsResult> {
  const docPath = `${COLLECTION}/${DOC_ID}`;
  try {
    const snap = await getDoc(doc(db, COLLECTION, DOC_ID));
    if (!snap.exists()) {
      return { settings: DEFAULT_SITE_SETTINGS, fromFirestore: false };
    }
    const data = snap.data();
    return {
      settings: {
        heroBannerUrl: data.heroBannerUrl || DEFAULT_SITE_SETTINGS.heroBannerUrl,
        heroTitle: data.heroTitle || DEFAULT_SITE_SETTINGS.heroTitle,
        heroSubtitle: data.heroSubtitle || DEFAULT_SITE_SETTINGS.heroSubtitle,
        aboutBannerUrl: data.aboutBannerUrl || DEFAULT_SITE_SETTINGS.aboutBannerUrl,
        phone: data.phone || DEFAULT_SITE_SETTINGS.phone,
        email: data.email || DEFAULT_SITE_SETTINGS.email,
        address: data.address || DEFAULT_SITE_SETTINGS.address,
        workingHours: data.workingHours || DEFAULT_SITE_SETTINGS.workingHours,
      },
      fromFirestore: true,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, docPath);
  }
}

export async function saveSiteSettings(input: SiteSettings): Promise<void> {
  const docPath = `${COLLECTION}/${DOC_ID}`;
  const payload = {
    heroBannerUrl: clampString(input.heroBannerUrl, SCHEMA_LIMITS.imageUrlMax),
    heroTitle: clampString(input.heroTitle, SCHEMA_LIMITS.heroTitleMax),
    heroSubtitle: clampString(input.heroSubtitle, SCHEMA_LIMITS.heroSubtitleMax),
    aboutBannerUrl: clampString(input.aboutBannerUrl, SCHEMA_LIMITS.imageUrlMax),
    phone: clampString(input.phone, SCHEMA_LIMITS.phoneMax),
    email: clampString(input.email, SCHEMA_LIMITS.emailMax),
    address: clampString(input.address, SCHEMA_LIMITS.addressMax),
    workingHours: clampString(input.workingHours, SCHEMA_LIMITS.workingHoursMax),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, COLLECTION, DOC_ID), payload, { merge: false });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}
