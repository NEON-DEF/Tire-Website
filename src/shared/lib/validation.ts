/**
 * Клиентские правила валидации, синхронизированные со схемой firebase-blueprint.json
 * и ограничениями firestore.rules.
 */
export const SCHEMA_LIMITS = {
  idRegex: /^[a-zA-Z0-9_-]+$/,
  skuRegex: /^[a-zA-Z0-9_.-]+$/,
  serviceTitleMax: 120,
  serviceCategoryMax: 60,
  serviceDescriptionMax: 800,
  serviceDurationMax: 60,
  productNameMax: 140,
  productCategoryMax: 60,
  productSkuMax: 50,
  productDescriptionMax: 800,
  imageUrlMax: 500,
  heroTitleMax: 140,
  heroSubtitleMax: 400,
  phoneMax: 40,
  emailMax: 100,
  addressMax: 200,
  workingHoursMax: 120,
  feedbackNameMax: 100,
  feedbackCarMax: 100,
  feedbackServiceMax: 120,
  feedbackMessageMax: 1000,
};

export function createDocumentId(prefix: string): string {
  const random = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now()}_${random}`;
}

export function formatRubles(amount: number): string {
  return new Intl.NumberFormat('ru-RU').format(Math.round(amount)) + ' ₽';
}

export function clampString(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}
