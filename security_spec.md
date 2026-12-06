# Security Specification & Payload-First TDD (`security_spec.md`)

## 1. Data Invariants
1. **Strict Admin Gate (`isAdmin()`)**: Only an authenticated Google user with `request.auth.token.email_verified == true` and `request.auth.token.email == "kulikoffbog@gmail.com"` can create, update, or delete `/siteSettings/*`, `/services/*`, `/products/*`, or read/list/update/delete `/feedbacks/*`.
2. **PII Isolation**: `/feedbacks/*` documents contain customer PII (`customerName`, `phone`). Public users can ONLY `create` a new feedback request with `status == 'new'` and `createdAt == request.time`. Public users cannot `get`, `list`, `update`, or `delete` any feedback document.
3. **Public Catalog Integrity**: `/services/*`, `/products/*`, and `/siteSettings/main` are readable by public visitors, but mutations are blocked for anyone except the verified admin.
4. **Immutable Creation Timestamps**: `createdAt` on `/services/*` and `/products/*` must equal `request.time` on create and remain immutable (`incoming().createdAt == existing().createdAt`) on update.
5. **Path ID & Size Hardening**: Every document ID must match `^[a-zA-Z0-9_\-]+$` with max length 128; every string field enforces explicit `.size()` bounds; every create enforces `keys().hasAll(...)` and `keys().hasOnly(...)` to block shadow fields.

## 2. The "Dirty Dozen" Attack Payloads
1. **Unverified Admin Email Spoof**: Auth token `{ email: "kulikoffbog@gmail.com", email_verified: false }` trying to create a product -> MUST FAIL.
2. **Non-Admin Google User Write**: Auth token `{ email: "other@gmail.com", email_verified: true }` trying to update `siteSettings/main` -> MUST FAIL.
3. **Shadow Field Injection on Product Create**: Admin creating product with extra `{ isAdminOverride: true }` field -> MUST FAIL (`hasOnly` check).
4. **Oversized ID Poisoning**: Document ID of 200 characters or invalid characters (`../hack`) -> MUST FAIL (`isValidId`).
5. **Value Poisoning on Update**: Admin updating `price` with a string `"free"` or negative number `-100` -> MUST FAIL.
6. **Immutable `createdAt` Tampering**: Admin updating a service while modifying `createdAt` -> MUST FAIL.
7. **Fake Client Timestamp on Create**: Submitting `createdAt` as a past client date instead of `request.time` -> MUST FAIL.
8. **PII Leak via Feedback `get`**: Unauthenticated or non-admin user reading `/feedbacks/fb_1` -> MUST FAIL.
9. **PII Leak via Feedback `list`**: Non-admin user querying `/feedbacks` collection -> MUST FAIL.
10. **Feedback Status Forgery**: Public visitor submitting feedback with `status: "processed"` -> MUST FAIL.
11. **Oversized Description DoS**: Creating service with a 50KB description string -> MUST FAIL.
12. **SiteSettings Enumeration**: Querying `list` on `/siteSettings` or writing to arbitrary setting ID `siteSettings/hacked` -> MUST FAIL.
