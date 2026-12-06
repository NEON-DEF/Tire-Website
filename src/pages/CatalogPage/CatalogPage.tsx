import { useMemo, useState } from 'react';
import { useSiteData } from '@/src/app/providers/SiteDataProvider';
import { ProductCard } from '@/src/entities/product/ui/ProductCard';
import { CatalogFilterBar } from '@/src/features/catalog-filter/ui/CatalogFilterBar';
import { COMPANY_NAME } from '@/src/shared/config/appConfig';
import { FeedbackSection } from '@/src/widgets/FeedbackSection/FeedbackSection';
import styles from './CatalogPage.module.css';

export function CatalogPage() {
  const { products, loading } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [orderSubject, setOrderSubject] = useState('');

  const categories = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((prod) => {
      const matchCat = selectedCategory === 'all' || prod.category === selectedCategory;
      const matchStock = !inStockOnly || prod.inStock;
      const matchSearch =
        !q ||
        prod.name.toLowerCase().includes(q) ||
        prod.sku.toLowerCase().includes(q) ||
        prod.description.toLowerCase().includes(q);
      return matchCat && matchStock && matchSearch;
    });
  }, [products, selectedCategory, inStockOnly, searchQuery]);

  function handleOrderProduct(label: string) {
    setOrderSubject(`Заказ товара: ${label}`);
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <>
      <section className={styles.pageSection}>
        <div className={styles.inner}>
          <header className={styles.pageHeader}>
            <p className={styles.kicker}>Склад {COMPANY_NAME} · Шины, диски и расходники</p>
            <h1 className={styles.title}>Каталог автотоваров и запчастей</h1>
            <p className={styles.subtitle}>
              Сертифицированные шины, моторные масла, фильтры и элементы тормозной системы с
              возможностью быстрой установки в нашем техцентре.
            </p>
          </header>

          <CatalogFilterBar
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            inStockOnly={inStockOnly}
            onToggleInStock={setInStockOnly}
            searchPlaceholder="Поиск по названию, бренду или артикулу..."
          />

          {loading ? (
            <div className={styles.grid}>
              {[1, 2, 3].map((n) => (
                <div key={n} className={styles.skeletonCard} aria-hidden="true" />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className={styles.emptyState}>
              <p>Товары по выбранным параметрам не найдены.</p>
              <button
                type="button"
                className={styles.resetButton}
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                  setInStockOnly(false);
                }}
              >
                Показать весь каталог
              </button>
            </div>
          ) : (
            <div className={styles.grid}>
              {filteredProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} onInquire={handleOrderProduct} />
              ))}
            </div>
          )}
        </div>
      </section>

      <FeedbackSection selectedSubject={orderSubject} />
    </>
  );
}
