# User Guide

## Open the ERP demo

Run a local static server from the repository root with `python -m http.server 8000`, then open `http://localhost:8000`. Choose a workspace from the sidebar. On a small screen, use the menu button to open the sidebar.

## Dashboard

The landing page shows fictional institute metrics, a weekly attendance chart, a campus attendance snapshot, recent activity, and shortcuts to the other workspaces. Dashboard values are sample figures, not live institute data.

## Attendance

Open **Employee attendance** or **Student attendance** from the sidebar.

1. Search for a person by name, programme/department, or ID.
2. Select a status to show only Present, Late, or Absent rows.
3. Click **Mark present** to change a sample row in the current page. This is not sent to a server and resets on reload.
4. Click **Export CSV** to download the currently visible register rows.

## Student and teacher portals

Use the separate student or teacher login page. Any non-empty identifier and password with at least four characters produces a demo confirmation. No account is checked, no session is created, and no password is stored. The forgot-password control only directs the user to contact the institute administrator.

## Study notes

Search by note title, subject, or note content. Use the subject dropdown to narrow the results. **Add a note** asks for a title and body; new notes are stored in the browser's localStorage. The card's menu button removes a note. Clearing site data in the browser clears user-added notes. The original seed notes are fictional study examples.

## Privacy notice

This prototype has no backend, real account security, or access control. Use dummy data only. Do not enter or store actual student, employee, attendance, or password information.
