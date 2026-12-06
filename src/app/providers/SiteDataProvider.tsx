import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import { fetchProducts } from '@/src/entities/product/model/productApi';
import { fetchServices } from '@/src/entities/service/model/serviceApi';
import { fetchSiteSettings } from '@/src/entities/site-settings/model/siteSettingsApi';
import {
  DEFAULT_PRODUCTS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
  ProductItem,
  ServiceItem,
  SiteSettings,
} from '@/src/shared/config/seedData';

interface SiteDataContextValue {
  settings: SiteSettings;
  services: ServiceItem[];
  products: ProductItem[];
  loading: boolean;
  error: string | null;
  settingsFromDb: boolean;
  servicesFromDb: boolean;
  productsFromDb: boolean;
  reloadData: () => Promise<void>;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [services, setServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const [products, setProducts] = useState<ProductItem[]>(DEFAULT_PRODUCTS);
  const [settingsFromDb, setSettingsFromDb] = useState(false);
  const [servicesFromDb, setServicesFromDb] = useState(false);
  const [productsFromDb, setProductsFromDb] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reloadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [settingsRes, servicesRes, productsRes] = await Promise.all([
        fetchSiteSettings(),
        fetchServices(),
        fetchProducts(),
      ]);
      setSettings(settingsRes.settings);
      setSettingsFromDb(settingsRes.fromFirestore);
      setServices(servicesRes.items);
      setServicesFromDb(servicesRes.fromFirestore);
      setProducts(productsRes.items);
      setProductsFromDb(productsRes.fromFirestore);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось загрузить данные каталога.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reloadData();
  }, [reloadData]);

  return (
    <SiteDataContext.Provider
      value={{
        settings,
        services,
        products,
        loading,
        error,
        settingsFromDb,
        servicesFromDb,
        productsFromDb,
        reloadData,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData(): SiteDataContextValue {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}
