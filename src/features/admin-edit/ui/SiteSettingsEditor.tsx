import { FormEvent, useEffect, useState } from 'react';
import { useSiteData } from '@/src/app/providers/SiteDataProvider';
import { saveSiteSettings } from '@/src/entities/site-settings/model/siteSettingsApi';
import { ImageUploaderField } from '@/src/features/image-upload/ui/ImageUploaderField';
import { SiteSettings } from '@/src/shared/config/seedData';
import styles from './AdminForms.module.css';

export function SiteSettingsEditor() {
  const { settings, reloadData } = useSiteData();
  const [form, setForm] = useState<SiteSettings>(settings);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setMessage(null);
    setSaving(true);
    try {
      await saveSiteSettings(form);
      await reloadData();
      setMessage({ type: 'success', text: 'Настройки и баннеры сохранены в базе данных.' });
    } catch (err) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Ошибка при сохранении настроек.',
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className={styles.panel}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Баннеры, тексты и контакты сайта</h2>
        <p className={styles.sectionDesc}>
          Изменения применяются на главной странице, странице «О компании», в шапке и футере.
        </p>
      </div>

      {message && (
        <div
          className={message.type === 'success' ? styles.statusSuccess : styles.statusError}
          role="status"
        >
          {message.text}
        </div>
      )}

      <form className={styles.editorCard} onSubmit={handleSubmit}>
        <ImageUploaderField
          id="hero-banner-url"
          label="Главный баннер (Hero-секция, 16:9)"
          value={form.heroBannerUrl}
          onChange={(url) => setForm((prev) => ({ ...prev, heroBannerUrl: url }))}
          aspect="16:9"
        />

        <ImageUploaderField
          id="about-banner-url"
          label="Фото цеха на странице «О компании» (16:9)"
          value={form.aboutBannerUrl}
          onChange={(url) => setForm((prev) => ({ ...prev, aboutBannerUrl: url }))}
          aspect="16:9"
        />

        <div className={styles.formGrid}>
          <div className={`${styles.field} ${styles.fullWidth}`}>
            <label htmlFor="hero-title" className={styles.label}>
              Заголовок главного экрана
            </label>
            <input
              id="hero-title"
              type="text"
              required
              maxLength={140}
              value={form.heroTitle}
              onChange={(e) => setForm((prev) => ({ ...prev, heroTitle: e.target.value }))}
              className={styles.input}
            />
          </div>

          <div className={`${styles.field} ${styles.fullWidth}`}>
            <label htmlFor="hero-subtitle" className={styles.label}>
              Подзаголовок главного экрана
            </label>
            <textarea
              id="hero-subtitle"
              required
              maxLength={400}
              value={form.heroSubtitle}
              onChange={(e) => setForm((prev) => ({ ...prev, heroSubtitle: e.target.value }))}
              className={styles.textarea}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="site-phone" className={styles.label}>
              Телефон приёмки
            </label>
            <input
              id="site-phone"
              type="text"
              required
              maxLength={40}
              value={form.phone}
              onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="site-email" className={styles.label}>
              Контактный email
            </label>
            <input
              id="site-email"
              type="email"
              required
              maxLength={100}
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="site-address" className={styles.label}>
              Адрес СТО
            </label>
            <input
              id="site-address"
              type="text"
              required
              maxLength={200}
              value={form.address}
              onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))}
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="site-hours" className={styles.label}>
              Режим работы
            </label>
            <input
              id="site-hours"
              type="text"
              required
              maxLength={120}
              value={form.workingHours}
              onChange={(e) => setForm((prev) => ({ ...prev, workingHours: e.target.value }))}
              className={styles.input}
            />
          </div>
        </div>

        <div className={styles.actionsRow}>
          <button type="submit" disabled={saving} className={styles.primaryButton}>
            {saving ? 'Сохранение...' : 'Сохранить изменения'}
          </button>
        </div>
      </form>
    </div>
  );
}
