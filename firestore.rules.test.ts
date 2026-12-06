/**
 * Security Rules Verification Suite (Phase 0 TDD)
 * Evaluates the "Dirty Dozen" attack payloads against the Firestore ruleset.
 * Designed for execution with @firebase/rules-unit-testing when an emulator is running.
 */

export const DIRTY_DOZEN_PAYLOADS = [
  {
    name: '1. Unverified Admin Email Spoof',
    auth: { uid: 'spoof-1', email: 'kulikoffbog@gmail.com', email_verified: false },
    operation: 'create',
    path: 'products/prod_1',
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '2. Non-Admin Google User Write',
    auth: { uid: 'user-2', email: 'intruder@gmail.com', email_verified: true },
    operation: 'update',
    path: 'siteSettings/main',
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '3. Shadow Field Injection on Product Create',
    auth: { uid: 'admin-1', email: 'kulikoffbog@gmail.com', email_verified: true },
    operation: 'create',
    path: 'products/prod_shadow',
    data: { isAdminOverride: true },
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '4. Oversized ID Poisoning',
    auth: { uid: 'admin-1', email: 'kulikoffbog@gmail.com', email_verified: true },
    operation: 'create',
    path: `services/${'x'.repeat(200)}`,
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '5. Value Poisoning on Update (negative price)',
    auth: { uid: 'admin-1', email: 'kulikoffbog@gmail.com', email_verified: true },
    operation: 'update',
    path: 'products/prod_1',
    data: { price: -500 },
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '6. Immutable createdAt Tampering',
    auth: { uid: 'admin-1', email: 'kulikoffbog@gmail.com', email_verified: true },
    operation: 'update',
    path: 'services/svc_1',
    data: { createdAt: new Date(2020, 1, 1) },
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '7. Fake Client Timestamp on Create',
    auth: { uid: 'admin-1', email: 'kulikoffbog@gmail.com', email_verified: true },
    operation: 'create',
    path: 'services/svc_fake_time',
    data: { createdAt: new Date(2020, 1, 1) },
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '8. PII Leak via Feedback get',
    auth: null,
    operation: 'get',
    path: 'feedbacks/fb_1',
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '9. PII Leak via Feedback list',
    auth: { uid: 'user-2', email: 'intruder@gmail.com', email_verified: true },
    operation: 'list',
    path: 'feedbacks',
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '10. Feedback Status Forgery',
    auth: null,
    operation: 'create',
    path: 'feedbacks/fb_forge',
    data: { customerName: 'Иван', phone: '+79990001122', status: 'processed' },
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '11. Oversized Description DoS',
    auth: { uid: 'admin-1', email: 'kulikoffbog@gmail.com', email_verified: true },
    operation: 'create',
    path: 'services/svc_dos',
    data: { description: 'A'.repeat(2000) },
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '12. SiteSettings Enumeration / Arbitrary Key',
    auth: { uid: 'admin-1', email: 'kulikoffbog@gmail.com', email_verified: true },
    operation: 'create',
    path: 'siteSettings/arbitrary_key',
    expected: 'PERMISSION_DENIED'
  }
];
