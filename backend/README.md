# Backend

NestJS API for PDF generation, document signing, and admin document management backed by PostgreSQL + TypeORM and PDFKit (`api/v1` prefix, CORS origin `http://localhost:5173`).

## Structure
- `src/documents/` — preview PDF generation, signature validation/signing, and document service
- `src/admin/` — admin login, paginated document listing, PDF download, and signature image endpoints
- `src/students/` — `Student` entity and `Course` enum
- `src/repositories/` & `src/interfaces/` — TypeORM repository implementation and contracts (`IRepository`)
- `src/config/` — PostgreSQL TypeORM configuration (`synchronize` enabled outside `production`)

## Environment (`backend/.env`)
- `DATABASE_URL` — PostgreSQL connection string
- `ADMIN_EMAIL` — Admin login email
- `ADMIN_PASSWORD` — Admin login password
- `PORT` — Optional server port (default: `3000`)
- `NODE_ENV` — Optional runtime mode (`production` disables TypeORM `synchronize`)

## Endpoints
- `POST /api/v1/documents/preview` — Generate unsigned PDF preview
- `POST /api/v1/documents/sign` — Validate PNG/JPEG signature (max 500KB), embed in PDF, save `Student` + `Document`
- `POST /api/v1/admin/login` — Authenticate admin credentials
- `GET /api/v1/admin/documents` — Paginated, sortable signed document list
- `GET /api/v1/admin/documents/:id/file` — Download signed PDF
- `GET /api/v1/admin/documents/:id/signature` — Stream signature image

## Scripts
```bash
npm install
npm run start:dev
npm run build
npm run lint
npm test
```
