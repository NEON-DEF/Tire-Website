/**
 * Единая конфигурация сайта СТО.
 * Для переименования бренда во всём приложении достаточно изменить COMPANY_NAME.
 * Для смены администратора измените ADMIN_GOOGLE_EMAIL (должен совпадать с правилами firestore.rules).
 */
export const COMPANY_NAME = '[Шина]';

/**
 * Разрешённый Google-аккаунт администратора ([GOOGLE_EMAIL_АДМИНИСТРАТОРА]).
 * Доступ к маршруту /admin разрешается исключительно этому email.
 */
export const ADMIN_GOOGLE_EMAIL = 'kulikoffbog@gmail.com';

export function normalizeEmail(value: string | null | undefined): string {
  if (!value) return '';
  return value.replace(/^\[|\]$/g, '').trim().toLowerCase();
}

export function isAuthorizedAdminEmail(email: string | null | undefined, emailVerified?: boolean): boolean {
  if (!email || emailVerified === false) return false;
  return normalizeEmail(email) === normalizeEmail(ADMIN_GOOGLE_EMAIL);
}

export const SITE_META = {
  city: 'Москва',
  coordinatesLabel: '55.7558° N, 37.6173° E',
  mapQuery: 'Москва, Автомоторная улица, 14',
};
