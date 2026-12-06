import { useCallback, useEffect, useState } from 'react';
import { Check, RefreshCw, Trash2 } from 'lucide-react';
import {
  deleteFeedback,
  FeedbackEntry,
  fetchFeedbacks,
  updateFeedbackStatus,
} from '@/src/entities/feedback/model/feedbackApi';
import styles from './AdminForms.module.css';

export function FeedbackInbox() {
  const [items, setItems] = useState<FeedbackEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await fetchFeedbacks();
      setItems(list);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось загрузить заявки.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function handleToggleStatus(entry: FeedbackEntry) {
    const nextStatus = entry.status === 'new' ? 'processed' : 'new';
    await updateFeedbackStatus(entry.id, nextStatus);
    setItems((prev) =>
      prev.map((item) => (item.id === entry.id ? { ...item, status: nextStatus } : item))
    );
  }

  async function handleDelete(id: string) {
    await deleteFeedback(id);
    setItems((prev) => prev.filter((item) => item.id !== id));
    setConfirmDeleteId(null);
  }

  return (
    <div className={styles.panel}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Входящие заявки клиентов</h2>
        <p className={styles.sectionDesc}>
          Запросы на запись и подбор запчастей, отправленные через формы обратной связи.
        </p>
      </div>

      <div className={styles.actionsRow}>
        <button type="button" className={styles.secondaryButton} onClick={load} disabled={loading}>
          <RefreshCw size={15} aria-hidden="true" />
          <span>{loading ? 'Обновление...' : 'Обновить список'}</span>
        </button>
      </div>

      {error && (
        <div className={styles.statusError} role="alert">
          {error}
        </div>
      )}

      {!loading && items.length === 0 ? (
        <div className={styles.editorCard}>
          <p className={styles.sectionDesc}>Новых заявок от клиентов пока нет.</p>
        </div>
      ) : (
        <div className={styles.listGrid}>
          {items.map((entry) => (
            <article key={entry.id} className={styles.itemRow}>
              <div className={styles.itemBody}>
                <span className={`${styles.itemMeta} tabularNums`}>
                  {entry.createdAtLabel} · {entry.status === 'new' ? 'Новая заявка' : 'Обработана'}
                </span>
                <h3 className={styles.itemTitle}>
                  {entry.customerName} — {entry.phone}
                </h3>
                <p className={styles.itemDesc}>
                  {entry.carModel ? `Автомобиль: ${entry.carModel}. ` : ''}
                  {entry.serviceType ? `Тема: ${entry.serviceType}. ` : ''}
                  {entry.message || 'Без дополнительного комментария.'}
                </p>
              </div>

              <div className={styles.itemActions}>
                <button
                  type="button"
                  className={styles.secondaryButton}
                  onClick={() => handleToggleStatus(entry)}
                >
                  <Check size={15} aria-hidden="true" />
                  <span>{entry.status === 'new' ? 'Отметить обработанной' : 'Вернуть в новые'}</span>
                </button>

                {confirmDeleteId === entry.id ? (
                  <>
                    <button
                      type="button"
                      className={styles.dangerButton}
                      onClick={() => handleDelete(entry.id)}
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
                    onClick={() => setConfirmDeleteId(entry.id)}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                    <span>Удалить</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
