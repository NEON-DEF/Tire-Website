import { FormEvent, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useSiteData } from '@/src/app/providers/SiteDataProvider';
import {
  createProduct,
  deleteProduct,
  ProductInput,
  seedDefaultProductsToFirestore,
  updateProduct,
} from '@/src/entities/product/model/productApi';
import { ImageUploaderField } from '@/src/features/image-upload/ui/ImageUploaderField';
import { ProductItem } from '@/src/shared/config/seedData';
import { formatRubles } from '@/src/shared/lib/validation';
import { SmartImage } from '@/src/shared/ui/SmartImage/SmartImage';
import styles from './AdminForms.module.css';

const EMPTY_PRODUCT: ProductInput = {
  name: '',
  category: 'Шины',
  sku: '',
  description: '',
  price: 5000,
  inStock: true,
  imageUrl: '',
};

export function ProductManager() {
  const { products, productsFromDb, reloadData } = useSiteData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [form, setForm] = useState<ProductInput>(EMPTY_PRODUCT);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  function startCreate() {
    setIsCreating(true);
    setEditingId(null);
    setForm({ ...EMPTY_PRODUCT, sku: `PART-${Date.now().toString().slice(-5)}` });
    setFeedback(null);
  }

  function startEdit(item: ProductItem) {
    setIsCreating(false);
    setEditingId(item.id);
    setForm({
      name: item.name,
      category: item.category,
      sku: item.sku,
      description: item.description,
      price: item.price,
      inStock: item.inStock,
      imageUrl: item.imageUrl || '',
    });
    setFeedback(null);
  }

  function cancelForm() {
    setIsCreating(false);
    setEditingId(null);
  }

  async function handleSeedDefaults() {
    setSaving(true);
    setFeedback(null);
    try {
      await seedDefaultProductsToFirestore();
      await reloadData();
      setFeedback({ type: 'success', text: 'Стартовый каталог товаров записан в Firestore.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Не удалось синхронизировать каталог.',
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      if (isCreating) {
        await createProduct(form);
        setFeedback({ type: 'success', text: 'Товар добавлен в каталог.' });
      } else if (editingId) {
        if (!productsFromDb) {
          await seedDefaultProductsToFirestore();
        }
        await updateProduct(editingId, form);
        setFeedback({ type: 'success', text: 'Карточка товара обновлена.' });
      }
      await reloadData();
      cancelForm();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Ошибка при сохранении товара.',
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setSaving(true);
    setFeedback(null);
    try {
      if (!productsFromDb) {
        await seedDefaultProductsToFirestore();
      }
      await deleteProduct(id);
      await reloadData();
      setConfirmDeleteId(null);
      setFeedback({ type: 'success', text: 'Товар удалён из каталога.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Ошибка при удалении товара.',
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className={styles.panel}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Управление каталогом товаров и запчастей</h2>
        <p className={styles.sectionDesc}>
          Редактируйте наименования, артикулы, описания, наличие на складе и фотографии позиций.
        </p>
      </div>

      {!productsFromDb && (
        <div className={styles.noticeBar}>
          <span>
            Отображается стартовый каталог товаров. Синхронизируйте его с базой Firestore для
            постоянного облачного хранения.
          </span>
          <button
            type="button"
            className={styles.secondaryButton}
            disabled={saving}
            onClick={handleSeedDefaults}
          >
            Сохранить каталог в базу
          </button>
        </div>
      )}

      {feedback && (
        <div
          className={feedback.type === 'success' ? styles.statusSuccess : styles.statusError}
          role="status"
        >
          {feedback.text}
        </div>
      )}

      {!isCreating && !editingId && (
        <div className={styles.actionsRow}>
          <button type="button" className={styles.primaryButton} onClick={startCreate}>
            <Plus size={16} aria-hidden="true" />
            <span>Добавить товар</span>
          </button>
        </div>
      )}

      {(isCreating || editingId) && (
        <form className={styles.editorCard} onSubmit={handleSubmit}>
          <h3 className={styles.sectionTitle}>
            {isCreating ? 'Новый товар' : 'Редактирование товара'}
          </h3>

          <ImageUploaderField
            id="product-image-url"
            label="Изображение товара (4:3)"
            value={form.imageUrl || ''}
            onChange={(url) => setForm((prev) => ({ ...prev, imageUrl: url }))}
            aspect="4:3"
          />

          <div className={styles.formGrid}>
            <div className={styles.field}>
              <label htmlFor="prod-name" className={styles.label}>
                Название товара *
              </label>
              <input
                id="prod-name"
                type="text"
                required
                minLength={2}
                maxLength={140}
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="prod-category" className={styles.label}>
                Категория *
              </label>
              <input
                id="prod-category"
                type="text"
                required
                minLength={2}
                maxLength={60}
                value={form.category}
                onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="prod-sku" className={styles.label}>
                Артикул (SKU, латиница и цифры) *
              </label>
              <input
                id="prod-sku"
                type="text"
                required
                minLength={2}
                maxLength={50}
                pattern="^[a-zA-Z0-9_.\-]+$"
                value={form.sku}
                onChange={(e) => setForm((prev) => ({ ...prev, sku: e.target.value }))}
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="prod-price" className={styles.label}>
                Цена (₽) *
              </label>
              <input
                id="prod-price"
                type="number"
                required
                min={0}
                max={10000000}
                value={form.price}
                onChange={(e) => setForm((prev) => ({ ...prev, price: Number(e.target.value) }))}
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <span className={styles.label}>Наличие на складе</span>
              <label className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  checked={form.inStock}
                  onChange={(e) => setForm((prev) => ({ ...prev, inStock: e.target.checked }))}
                />
                <span>В наличии на складе СТО</span>
              </label>
            </div>

            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label htmlFor="prod-desc" className={styles.label}>
                Описание и характеристики *
              </label>
              <textarea
                id="prod-desc"
                required
                minLength={5}
                maxLength={800}
                value={form.description}
                onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                className={styles.textarea}
              />
            </div>
          </div>

          <div className={styles.actionsRow}>
            <button type="submit" disabled={saving} className={styles.primaryButton}>
              {saving ? 'Сохранение...' : 'Сохранить товар'}
            </button>
            <button type="button" className={styles.secondaryButton} onClick={cancelForm}>
              Отмена
            </button>
          </div>
        </form>
      )}

      <div className={styles.listGrid}>
        {products.map((prod) => (
          <article key={prod.id} className={styles.itemRow}>
            <div className={styles.itemThumb}>
              <SmartImage
                src={prod.imageUrl}
                alt={prod.name}
                title={prod.category}
                aspect="4:3"
              />
            </div>

            <div className={styles.itemBody}>
              <span className={`${styles.itemMeta} tabularNums`}>
                {prod.category} · {prod.sku} · {formatRubles(prod.price)} ·{' '}
                {prod.inStock ? 'В наличии' : 'Под заказ'}
              </span>
              <h3 className={styles.itemTitle}>{prod.name}</h3>
              <p className={styles.itemDesc}>{prod.description}</p>
            </div>

            <div className={styles.itemActions}>
              <button
                type="button"
                className={styles.secondaryButton}
                onClick={() => startEdit(prod)}
              >
                <Pencil size={15} aria-hidden="true" />
                <span>Изменить</span>
              </button>

              {confirmDeleteId === prod.id ? (
                <>
                  <button
                    type="button"
                    className={styles.dangerButton}
                    disabled={saving}
                    onClick={() => handleDelete(prod.id)}
                  >
                    Подтвердить
                  </button>
                  <button
                    type="button"
                    className={styles.secondaryButton}
                    onClick={() => setConfirmDeleteId(null)}
                  >
                    Отмена
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className={styles.dangerButton}
                  onClick={() => setConfirmDeleteId(prod.id)}
                >
                  <Trash2 size={15} aria-hidden="true" />
                  <span>Удалить</span>
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
