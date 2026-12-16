# SharePlate — Attractive Angular UI

This is a redesigned Angular 18 frontend for the existing SharePlate Spring Boot backend.

## Replace your existing frontend
1. Stop the Angular frontend terminal with `Ctrl + C`.
2. Keep a backup of your current `frontend` folder.
3. Extract this ZIP.
4. Copy the contents of `SharePlate_Attractive_UI` into your project's `frontend` folder, replacing the old frontend files.
5. Open a terminal in `frontend` and run:

```powershell
npm install
npm start
```

6. Open http://localhost:4200

Keep the backend running at http://localhost:8080.

## Backend endpoints used
- GET /api/donations
- POST /api/donations
- PATCH /api/donations/{id}/status?value=PICKED_UP
- GET /api/ngos
- GET /api/donations/{id}/matches

The frontend uses the existing backend API and does not require database changes. This UI currently uses the backend's existing donation and NGO features; it does not add pickup scheduling or donation history.
