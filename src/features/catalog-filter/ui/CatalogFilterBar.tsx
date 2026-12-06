import { Search } from 'lucide-react';
import styles from './CatalogFilterBar.module.css';

interface CatalogFilterBarProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  inStockOnly?: boolean;
  onToggleInStock?: (checked: boolean) => void;
  searchPlaceholder?: string;
}

export function CatalogFilterBar({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  inStockOnly,
  onToggleInStock,
  searchPlaceholder = 'Поиск по названию или артикулу...',
}: CatalogFilterBarProps) {
  return (
    <div className={styles.wrapper} role="region" aria-label="Фильтрация каталога">
      <div className={styles.tabs} role="tablist" aria-label="Категории">
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'all'}
          className={`${styles.tabButton} ${selectedCategory === 'all' ? styles.tabActive : ''}`}
          onClick={() => onSelectCategory('all')}
        >
          Все категории
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat}
            className={`${styles.tabButton} ${selectedCategory === cat ? styles.tabActive : ''}`}
            onClick={() => onSelectCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className={styles.controls}>
        <label className={styles.searchField}>
          <span className="srOnly">Поиск</span>
          <Search size={16} className={styles.searchIcon} aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className={styles.searchInput}
          />
        </label>

        {typeof inStockOnly === 'boolean' && onToggleInStock && (
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => onToggleInStock(e.target.checked)}
              className={styles.checkbox}
            />
            <span>Только в наличии</span>
          </label>
        )}
      </div>
    </div>
  );
}
