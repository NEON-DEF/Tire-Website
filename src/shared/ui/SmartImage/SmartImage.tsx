import { useState } from 'react';
import styles from './SmartImage.module.css';

interface SmartImageProps {
  src?: string;
  alt: string;
  title?: string;
  subtitle?: string;
  aspect?: '16:9' | '4:3' | 'auto';
  className?: string;
}

export function SmartImage({
  src,
  alt,
  title,
  subtitle,
  aspect = '4:3',
  className = '',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  const hasValidSrc = Boolean(src && src.trim().length > 0 && !failed);
  const aspectClass =
    aspect === '16:9' ? styles.aspect16x9 : aspect === '4:3' ? styles.aspect4x3 : styles.aspectAuto;

  if (!hasValidSrc) {
    return (
      <div className={`${styles.fallback} ${aspectClass} ${className}`} role="img" aria-label={alt}>
        <svg
          className={styles.blueprintIcon}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="32" cy="32" r="10" stroke="currentColor" strokeWidth="2" />
          <circle cx="32" cy="32" r="3" fill="currentColor" />
          <line x1="32" y1="10" x2="32" y2="22" stroke="currentColor" strokeWidth="2" />
          <line x1="32" y1="42" x2="32" y2="54" stroke="currentColor" strokeWidth="2" />
          <line x1="10" y1="32" x2="22" y2="32" stroke="currentColor" strokeWidth="2" />
          <line x1="42" y1="32" x2="54" y2="32" stroke="currentColor" strokeWidth="2" />
        </svg>
        {title && <span className={styles.fallbackTitle}>{title}</span>}
        {subtitle && <span className={styles.fallbackSubtitle}>{subtitle}</span>}
      </div>
    );
  }

  return (
    <div className={`${styles.frame} ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        className={styles.img}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
