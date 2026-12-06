import { FormEvent, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useSiteData } from '@/src/app/providers/SiteDataProvider';
import {
  createService,
  deleteService,
  seedDefaultServicesToFirestore,
  ServiceInput,
  updateService,
} from '@/src/entities/service/model/serviceApi';
import { ImageUploaderField } from '@/src/features/image-upload/ui/ImageUploaderField';
import { ServiceItem } from '@/src/shared/config/seedData';
import { formatRubles } from '@/src/shared/lib/validation';
import { SmartImage } from '@/src/shared/ui/SmartImage/SmartImage';
import styles from './AdminForms.module.css';

const EMPTY_SERVICE: ServiceInput = {
  title: '',
  category: 'Шиномонтаж',
  description: '',
  priceFrom: 1500,
  duration: '45 мин',
  imageUrl: '',
  featured: true,
  sortOrder: 10,
};

export function ServiceManager() {
  const { services, servicesFromDb, reloadData } = useSiteData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [form, setForm] = useState<ServiceInput>(EMPTY_SERVICE);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  function startCreate() {
    setIsCreating(true);
    setEditingId(null);
    setForm({ ...EMPTY_SERVICE, sortOrder: services.length + 1 });
    setFeedback(null);
  }

  function startEdit(item: ServiceItem) {
    setIsCreating(false);
    setEditingId(item.id);
    setForm({
      title: item.title,
      category: item.category,
      description: item.description,
      priceFrom: item.priceFrom,
      duration: item.duration,
      imageUrl: item.imageUrl || '',
      featured: item.featured,
      sortOrder: item.sortOrder,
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
      await seedDefaultServicesToFirestore();
      await reloadData();
      setFeedback({ type: 'success', text: 'Стартовый перечень услуг записан в Firestore.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Не удалось синхронизировать услуги.',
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
        await createService(form);
        setFeedback({ type: 'success', text: 'Новая услуга добавлена в каталог.' });
      } else if (editingId) {
        if (!servicesFromDb) {
          await seedDefaultServicesToFirestore();
        }
        await updateService(editingId, form);
        setFeedback({ type: 'success', text: 'Карточка услуги обновлена.' });
      }
      await reloadData();
      cancelForm();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Ошибка при сохранении услуги.',
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setSaving(true);
    setFeedback(null);
    try {
      if (!servicesFromDb) {
        await seedDefaultServicesToFirestore();
      }
      await deleteService(id);
      await reloadData();
      setConfirmDeleteId(null);
      setFeedback({ type: 'success', text: 'Услуга удалена.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Ошибка при удалении услуги.',
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className={styles.panel}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Управление услугами СТО</h2>
        <p className={styles.sectionDesc}>
          Добавляйте, редактируйте и удаляйте услуги, а также меняйте фотографии и порядок вывода.
        </p>
      </div>

      {!servicesFromDb && (
        <div className={styles.noticeBar}>
          <span>
            Сейчас отображается стартовый шаблон услуг. Вы можете синхронизировать его с облачной
            базой Firestore одним нажатием.
          </span>
          <button
            type="button"
            className={styles.secondaryButton}
            disabled={saving}
            onClick={handleSeedDefaults}
          >
            Сохранить шаблон в базу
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
            <span>Добавить услугу</span>
          </button>
        </div>
      )}

      {(isCreating || editingId) && (
        <form className={styles.editorCard} onSubmit={handleSubmit}>
          <h3 className={styles.sectionTitle}>
            {isCreating ? 'Новая услуга' : 'Редактирование услуги'}
          </h3>

          <ImageUploaderField
            id="service-image-url"
            label="Фотография услуги (4:3)"
            value={form.imageUrl || ''}
            onChange={(url) => setForm((prev) => ({ ...prev, imageUrl: url }))}
            aspect="4:3"
          />

          <div className={styles.formGrid}>
            <div className={styles.field}>
              <label htmlFor="svc-title" className={styles.label}>
                Название услуги *
              </label>
              <input
                id="svc-title"
                type="text"
                required
                minLength={2}
                maxLength={120}
                value={form.title}
                onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="svc-category" className={styles.label}>
                Категория *
              </label>
              <input
                id="svc-category"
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
              <label htmlFor="svc-price" className={styles.label}>
                Цена от (₽) *
              </label>
              <input
                id="svc-price"
                type="number"
                required
                min={0}
                max={10000000}
                value={form.priceFrom}
                onChange={(e) => setForm((prev) => ({ ...prev, priceFrom: Number(e.target.value) }))}
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="svc-duration" className={styles.label}>
                Длительность *
              </label>
              <input
                id="svc-duration"
                type="text"
                required
                minLength={2}
                maxLength={60}
                value={form.duration}
                onChange={(e) => setForm((prev) => ({ ...prev, duration: e.target.value }))}
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="svc-order" className={styles.label}>
                Порядок сортировки
              </label>
              <input
                id="svc-order"
                type="number"
                min={0}
                max={10000}
                value={form.sortOrder}
                onChange={(e) => setForm((prev) => ({ ...prev, sortOrder: Number(e.target.value) }))}
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <span className={styles.label}>Отображение на главной</span>
              <label className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))}
                />
                <span>Показывать в блоке избранных услуг</span>
              </label>
            </div>

            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label htmlFor="svc-desc" className={styles.label}>
                Описание работ *
              </label>
              <textarea
                id="svc-desc"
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
              {saving ? 'Сохранение...' : 'Сохранить услугу'}
            </button>
            <button type="button" className={styles.secondaryButton} onClick={cancelForm}>
              Отмена
            </button>
          </div>
        </form>
      )}

      <div className={styles.listGrid}>
        {services.map((svc) => (
          <article key={svc.id} className={styles.itemRow}>
            <div className={styles.itemThumb}>
              <SmartImage
                src={svc.imageUrl}
                alt={svc.title}
                title={svc.category}
                aspect="4:3"
              />
            </div>

            <div className={styles.itemBody}>
              <span className={`${styles.itemMeta} tabularNums`}>
                {svc.category} · от {formatRubles(svc.priceFrom)} · {svc.duration}
              </span>
              <h3 className={styles.itemTitle}>{svc.title}</h3>
              <p className={styles.itemDesc}>{svc.description}</p>
            </div>

            <div className={styles.itemActions}>
              <button
                type="button"
                className={styles.secondaryButton}
                onClick={() => startEdit(svc)}
              >
                <Pencil size={15} aria-hidden="true" />
                <span>Изменить</span>
              </button>

              {confirmDeleteId === svc.id ? (
                <>
                  <button
                    type="button"
                    className={styles.dangerButton}
                    disabled={saving}
                    onClick={() => handleDelete(svc.id)}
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
                  onClick={() => setConfirmDeleteId(svc.id)}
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
