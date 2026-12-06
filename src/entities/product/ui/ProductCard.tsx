import { Check, Clock } from 'lucide-react';
import { ProductItem } from '@/src/shared/config/seedData';
import { formatRubles } from '@/src/shared/lib/validation';
import { SmartImage } from '@/src/shared/ui/SmartImage/SmartImage';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: ProductItem;
  onInquire?: (productLabel: string) => void;
}

export function ProductCard({ product, onInquire }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <SmartImage
          src={product.imageUrl}
          alt={product.name}
          title={product.category}
          subtitle={product.sku}
          aspect="4:3"
        />
      </div>

      <div className={styles.body}>
        <div className={styles.meta}>
          <span>{product.category}</span>
          <span aria-hidden="true">·</span>
          <span className={styles.sku}>{product.sku}</span>
        </div>

        <h3 className={styles.title}>{product.name}</h3>
        <p className={styles.description}>{product.description}</p>

        <div className={styles.stockRow}>
          {product.inStock ? (
            <span className={styles.inStock}>
              <Check size={14} aria-hidden="true" />
              В наличии на складе
            </span>
          ) : (
            <span className={styles.onOrder}>
              <Clock size={14} aria-hidden="true" />
              Под заказ (1–2 дня)
            </span>
          )}
        </div>

        <div className={styles.footer}>
          <span className={`${styles.price} tabularNums`}>{formatRubles(product.price)}</span>
          {onInquire && (
            <button
              type="button"
              className={styles.orderButton}
              onClick={() => onInquire(`${product.name} (${product.sku})`)}
            >
              Заказать
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
