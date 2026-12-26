# Innovative Minds Abacus Education (IMAE)

A complete starter project built from the supplied IMAE TSX reference.

## Included
- React + Vite frontend
- Responsive single-page academy website
- Five course cards with course-detail dialogs
- About, vision, mission, teaching methodology and seven goals
- Franchise and teaching opportunities
- Activities gallery with image lightbox
- Student learning experience section
- Course brochure PDF download (generated in the browser)
- Enquiry form connected to Flask REST API and MySQL
- Student / Teacher / Franchise login demonstration (authentication is intentionally not enabled)
- MySQL schema and environment template

## 1. Requirements
Install:
- Node.js LTS (includes npm)
- Python 3.10 or newer
- MySQL Server and MySQL Workbench (or MySQL command line)

## 2. Create the database
Open MySQL Workbench, connect to your local MySQL server, open `backend/schema.sql`, and execute it.

The script creates the `imae_academy` database and `enquiries` table.

## 3. Configure the backend
Open a terminal in this project folder:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
```

Open `backend/.env` and enter your own MySQL password in `DB_PASSWORD`.
Do not share your password with anyone or upload `.env`.

Start Flask:

```powershell
python app.py
```

The API runs at `http://127.0.0.1:5000`.
You can test it by opening `http://127.0.0.1:5000/api/health`.

## 4. Start the frontend
Open a **second** VS Code terminal at the project root:

```powershell
cd frontend
npm install
npm run dev
```

Open the local address printed by Vite (normally `http://localhost:5173`).

## 5. Important details to update
The source TSX explicitly marks its phone, email and street address as sample values.
Before publishing, update these in `frontend/src/App.jsx`:
- `SITE.phoneDisplay`
- `SITE.phoneHref`
- `SITE.whatsappNumber`
- `SITE.email`
- `SITE.address`
- social links
Also replace sample stock photos with genuine academy photographs when available.

## 6. Login interface
The Student / Teacher / Franchise login is a visual demo only. No password is stored or sent.
Real authentication requires a separate secure account system and role permissions.

## 7. Deploying
This project is configured for local development. For public deployment, use HTTPS, set production environment variables, restrict CORS to your real domain, and use a production WSGI server for Flask.
