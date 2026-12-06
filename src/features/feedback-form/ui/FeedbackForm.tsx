import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { submitFeedback } from '@/src/entities/feedback/model/feedbackApi';
import styles from './FeedbackForm.module.css';

interface FeedbackFormProps {
  initialSubject?: string;
}

export function FeedbackForm({ initialSubject = '' }: FeedbackFormProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [carModel, setCarModel] = useState('');
  const [serviceType, setServiceType] = useState(initialSubject);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (initialSubject) {
      setServiceType(initialSubject);
    }
  }, [initialSubject]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitted(false);

    const trimmedName = customerName.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Пожалуйста, укажите имя (минимум 2 символа).');
      return;
    }

    const digitsCount = trimmedPhone.replace(/\D/g, '').length;
    if (digitsCount < 7 || trimmedPhone.length < 5) {
      setErrorMsg('Введите корректный номер телефона для обратной связи.');
      return;
    }

    setSubmitting(true);
    try {
      await submitFeedback({
        customerName: trimmedName,
        phone: trimmedPhone,
        carModel,
        serviceType,
        message,
      });
      setSubmitted(true);
      setCustomerName('');
      setPhone('');
      setCarModel('');
      setServiceType('');
      setMessage('');
    } catch {
      setErrorMsg('Не удалось отправить заявку. Пожалуйста, попробуйте ещё раз или позвоните нам.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {submitted && (
        <div className={styles.successBanner} role="status">
          <CheckCircle2 size={20} aria-hidden="true" />
          <span>Заявка принята! Мастер-приёмщик перезвонит вам в течение 15 минут.</span>
        </div>
      )}

      {errorMsg && (
        <div className={styles.errorBanner} role="alert">
          {errorMsg}
        </div>
      )}

      <div className={styles.grid}>
        <div className={styles.field}>
          <label htmlFor="fb-name" className={styles.label}>
            Ваше имя *
          </label>
          <input
            id="fb-name"
            type="text"
            required
            maxLength={100}
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Например, Алексей"
            className={styles.input}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="fb-phone" className={styles.label}>
            Телефон *
          </label>
          <input
            id="fb-phone"
            type="tel"
            required
            maxLength={40}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+7 (999) 000-00-00"
            className={styles.input}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="fb-car" className={styles.label}>
            Марка и модель автомобиля
          </label>
          <input
            id="fb-car"
            type="text"
            maxLength={100}
            value={carModel}
            onChange={(e) => setCarModel(e.target.value)}
            placeholder="Например, Skoda Octavia A8"
            className={styles.input}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="fb-service" className={styles.label}>
            Услуга или товар
          </label>
          <input
            id="fb-service"
            type="text"
            maxLength={120}
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            placeholder="Шиномонтаж, ТО, подбор шин..."
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="fb-message" className={styles.label}>
          Комментарий и удобное время визита
        </label>
        <textarea
          id="fb-message"
          rows={3}
          maxLength={1000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Опишите задачу или укажите желаемую дату и время"
          className={styles.textarea}
        />
      </div>

      <div className={styles.actions}>
        <button type="submit" disabled={submitting} className={styles.submitButton}>
          {submitting ? 'Отправка заявки...' : 'Записаться на сервис'}
        </button>
        <p className={styles.hint}>
          Нажимая кнопку, вы соглашаетесь на обработку контактных данных для подтверждения записи.
        </p>
      </div>
    </form>
  );
}
