# IIBM ERP Demo — README

A responsive multi-page website prototype for the **Indian Institute of Business Management (IIBM)**. It includes a dashboard, employee and student attendance registers, separate student and teacher login mockups, and a notes library. The interface uses HTML, Tailwind CSS via CDN, custom CSS, and vanilla JavaScript.

## Run locally

There is no build step or package installation. From the project root, run:

```bash
python -m http.server 8000
```

Open <http://localhost:8000>. Tailwind's CDN and Google Fonts need an internet connection. You can also open `index.html` directly, but a local server is recommended.

## Pages and folders

- `index.html` — dashboard and quick links.
- `employee-attendance.html`, `student-attendance.html` — searchable demo registers, status filters, mark-present interaction, CSV export.
- `student-login.html`, `teacher-login.html` — non-authenticating sign-in mockups.
- `notes.html` — sample notes, search, subject filtering, add/delete (browser localStorage).
- `assets/css/style.css` — custom component styling and responsive navigation.
- `assets/js/data.js` — fictional sample records and notes.
- `assets/js/auth.js` — mock login response only.
- `assets/js/app.js` — page rendering and client-side interactions.
- `docs/USER-GUIDE.md` — user instructions.
- `docs/TECHNICAL-DOCUMENTATION.md` — architecture, behaviors, and production checklist.

## Important demo limitations

All people and attendance details are fictional. Login forms do not validate or authenticate accounts, and there is no server or database. Attendance changes are temporary; added notes are saved only in the current browser. Do not enter real personal data or passwords. Review the technical documentation before using this as a basis for a production ERP.
