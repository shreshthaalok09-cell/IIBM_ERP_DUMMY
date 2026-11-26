# Technical Documentation

## Project structure

```text
iibm-erp/
├── index.html
├── employee-attendance.html
├── student-attendance.html
├── student-login.html
├── teacher-login.html
├── notes.html
├── assets/
│   ├── css/style.css
│   └── js/
│       ├── app.js
│       ├── data.js
│       └── auth.js
└── docs/
    ├── README.md
    ├── USER-GUIDE.md
    └── TECHNICAL-DOCUMENTATION.md
```

## Stack and runtime

- HTML5 page shells; Tailwind CSS loaded from its CDN; custom CSS; browser-native JavaScript.
- No bundler, package manager, framework, backend, or database is configured.
- Each page provides a `data-page` attribute and the shared `#app` mount point.
- `data.js`, `auth.js`, then `app.js` are loaded in that order with `defer` on every page.

## Module responsibilities

### `assets/js/data.js`
Defines `window.IIBMData` with fictional employee, student, and notes arrays. Update the arrays here to change sample records.

### `assets/js/auth.js`
Defines `window.IIBMAuth.demoSignIn()` and `signOut()`. This module only returns front-end demo results; it does not check credentials, use a real session, or make network requests.

### `assets/js/app.js`
Reads `document.body.dataset.page`, renders the appropriate view into `#app`, and connects interactions. `shell()` renders shared navigation and topbar; `attendance()` and `attendanceTable()` render attendance views; `notesPage()`/`renderNotes()` render the notes library; `loginPage()` builds role-specific mock login pages. Event handlers implement mobile navigation, search/filter, CSV export, mock attendance updates, demo login messages, and localStorage note management.

### `assets/css/style.css`
Adds shared surface, navigation, metric, table, status badge, note card, toast, login background, and mobile sidebar styles. Tailwind utility classes provide most layout and spacing.

## Data and behavior

- Attendance records originate from `IIBMData.employees` and `IIBMData.students`; changes made by the mark-present action affect only the rendered row.
- CSV export serializes visible rows to a browser-generated download.
- Notes seed from `IIBMData.notes`; user-created changes are persisted under the `iibm-notes` localStorage key.
- Sign-in only checks that fields are filled and the password has at least four characters. This is user-interface behavior, not authentication.
- Tailwind CDN and Google Fonts are external dependencies and require a network connection.

## Extending the prototype

To add a page, create an HTML shell with a unique `data-page`, include the shared stylesheet and scripts, add any navigation link in `app.js`, and add a renderer branch. Keep user-provided strings escaped before inserting them into HTML. For robust production note editing, use a component template rather than prompt dialogs.

## Production-readiness requirements

Do not deploy the prototype as a real ERP. A production system requires, at minimum:

- A backend API and persistent database with server-side validation.
- Real authentication, secure session management, account recovery, and role-based authorization enforced on every request.
- CSRF protections, rate limits, audit logging, secure password storage, and appropriate security headers.
- Privacy and data-retention policies, controlled backups, and access logging for sensitive education records.
- Dependency pinning/self-hosting strategy, a restrictive Content Security Policy, automated testing, accessibility review, and operational monitoring.
- Removal of fictitious demo metrics and replacement with reviewed, authorized data.

Never rely on JavaScript-only controls to protect real accounts or institute records.
