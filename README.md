# System Design

- [Backend Overview](./backend/README.md)
- [Frontend Overview](./frontend/README.md)

## Tech Stack
- **Database / ORM:** PostgreSQL + TypeORM
- **Backend:** NestJS
- **Frontend:** React

---

## 1. Functional Requirements

### Client
- Fill the form (`name`, `surname`, `email`, `course`, `observations`)
- Preview generated document (server-generated PDF)
- Sign the document (upload image OR draw on canvas)
- View the final signed document + download

### Admin
- Login (env-configured demo account)
- List signed documents (`name`, `course`, `date`, `signature`)
- Sort by `date` / `name`, `asc` / `desc`, paginated
- Download signed document

---

## 2. Non-Functional Requirements

### Security
- TODO: Admin auth: JWT (1h expiry, `httpOnly` cookie or in-memory)
- Env credentials (TODO: timing-safe compare)
- CORS limited to frontend origin (TODO: `helmet`, HTTPS)

### Validation
- `class-validator` on all DTOs (`whitelist`, email format, length limits)
- Signature: PNG/JPEG only, magic-byte check, max 500KB, no SVG

### Abuse Resistance
- TODO: Rate limit per IP on public endpoints
- TODO: Stricter limit on login
- TODO: Global body size limit

### Data Privacy
- Email not exposed in admin list
- PII only stored once the document is signed
- Accepted: no deletion flow, no email verification

### Responsive
- Mobile-friendly form
- Admin table scrolls horizontally on small screens

### Integrity
- Server is the only author of PDFs
- Student + Document saved in one transaction
- TODO: Diacritics-safe font embedded (ș, ț)

---

## 3. Entities

### `Student`
- `id` (`uuid`)
- `name`
- `surname`
- `email` (not unique)
- `course` (`enum`)
- `observations` (nullable)

### `Document`
- `id` (`uuid`)
- `student` (one-to-one FK)
- `pdf` (`bytea`, `select: false`)
- `signature` (`bytea`, `select: false`)
- `createdAt`

> (no Admin entity, credentials from env)
>

---

## 4. API

### Public
- `POST /api/v1/documents/preview`
  - body: `name`, `surname`, `email`, `course`, `observations`
  - returns: unsigned PDF (nothing saved)

- `POST /api/v1/documents/sign`
  - multipart: `name`, `surname`, `email`, `course`, `observations`, `signature` (image)
  - server generates signed PDF, saves `Student` + `Document`
  - returns: `id` + signed PDF

### Admin (TODO: JWT guard required except login)
- `POST /api/v1/admin/login`
  - body: `email`, `password`
  - returns: `{ ok: true }` (TODO: JWT)

- `GET /api/v1/admin/documents`
  - query: `page`, `limit`, `sortBy=date|name`, `order=asc|desc`
  - returns: `id`, `studentName`, `course`, `createdAt`

- `GET /api/v1/admin/documents/:id/file`
  - returns: signed PDF (download)

- `GET /api/v1/admin/documents/:id/signature`
  - returns: signature image
