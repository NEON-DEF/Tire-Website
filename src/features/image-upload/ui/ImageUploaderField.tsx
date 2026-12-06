import { ChangeEvent, useState } from 'react';
import { Upload } from 'lucide-react';
import { uploadAdminImage } from '@/src/shared/api/uploadImage';
import { GENERATED_IMAGE_PRESETS } from '@/src/shared/config/seedData';
import { SmartImage } from '@/src/shared/ui/SmartImage/SmartImage';
import styles from './ImageUploaderField.module.css';

interface ImageUploaderFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  aspect?: '16:9' | '4:3';
}

export function ImageUploaderField({
  id,
  label,
  value,
  onChange,
  aspect = '4:3',
}: ImageUploaderFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  async function handleFileSelect(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setUploading(true);
    try {
      const uploadedUrl = await uploadAdminImage(file);
      onChange(uploadedUrl);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Не удалось загрузить файл.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  return (
    <div className={styles.wrapper}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>

      <div className={styles.layout}>
        <div className={styles.previewBox}>
          <SmartImage
            src={value}
            alt={label}
            title="Предпросмотр"
            subtitle="Изображение не выбрано"
            aspect={aspect}
          />
        </div>

        <div className={styles.controls}>
          <div className={styles.uploadRow}>
            <label className={styles.fileButton}>
              <Upload size={16} aria-hidden="true" />
              <span>{uploading ? 'Загрузка...' : 'Загрузить файл (JPG/PNG/WEBP)'}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileSelect}
                disabled={uploading}
                className="srOnly"
              />
            </label>

            {value && (
              <button
                type="button"
                className={styles.clearButton}
                onClick={() => onChange('')}
              >
                Очистить
              </button>
            )}
          </div>

          <input
            id={id}
            type="text"
            maxLength={500}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/uploads/... или URL изображения"
            className={styles.urlInput}
          />

          <select
            aria-label="Выбрать из галереи СТО"
            value=""
            onChange={(e) => {
              if (e.target.value) onChange(e.target.value);
            }}
            className={styles.presetSelect}
          >
            <option value="">Выбрать готовое фото мастерской...</option>
            {GENERATED_IMAGE_PRESETS.map((preset) => (
              <option key={preset.url} value={preset.url}>
                {preset.label}
              </option>
            ))}
          </select>

          {uploadError && (
            <p className={styles.errorText} role="alert">
              {uploadError}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
