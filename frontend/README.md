# Frontend

React + TypeScript + Vite client for filling student forms, previewing/signing PDFs, and managing signed documents. Uses React Router, Zustand, and Oxlint.

## Routes
- `/` — Student form, unsigned PDF preview, signature input (PNG/JPEG upload or canvas drawing), and signed PDF viewer
- `/admin/login` — Admin login page
- `/admin/documents` — Protected paginated/sortable table with signature previews and PDF downloads

## Structure
- `src/pages/` — Route pages (`MainPage`, `AdminLoginPage`, `AdminDocumentsPage`)
- `src/components/` — Form, signature canvas/upload, header, and dropdown components
- `src/hooks/` — Zustand stores (`useMainStore`, `useAdminStore`)
- `src/utils/` — API clients (`documentService`, `loginService`) and form validation
- `src/interfaces/` & `src/types/` — Service contracts and TypeScript types

## Environment
- `VITE_API_URL` — Optional backend base URL (default: `http://localhost:3000`)

## Scripts
```bash
npm install
npm run dev
npm run build
npm run lint
npm test
```
