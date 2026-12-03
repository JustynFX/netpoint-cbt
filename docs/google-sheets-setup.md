# Connect NetPoint enquiries to Google Sheets

The app uses one Google Apps Script web app for both saving enquiries and loading the owner dashboard. Reads are served through the server-side admin API, so the spreadsheet does not need to be published as a public CSV.

## Set up Google Sheets

1. Create a Google Sheet for NetPoint enquiries. Keep its sharing restricted to the owner and trusted staff.
2. Open **Extensions → Apps Script** from that sheet and replace the editor contents with [`google-apps-script.gs`](./google-apps-script.gs). Save the project.
3. In Apps Script, open **Project Settings → Script Properties** and add `NETPOINT_API_TOKEN`. Set its value to the private token in the local `.env.local` file. Do not put the token in a public document or share it in chat.
4. Choose **Deploy → New deployment → Web app**. Select **Execute as: Me** and **Who has access: Anyone**. The app checks the private token on each read and write. Deploy, then copy the URL ending in `/exec`.
5. Put that URL in `GOOGLE_SHEET_WEB_APP_URL` in `.env.local`. Keep the existing `GOOGLE_SHEET_API_TOKEN` value as-is. Restart the Next.js server after changing environment variables.
6. Submit one test enquiry, then check that it appears in the spreadsheet and in `/admin` after signing in.

When changing the Apps Script later, use **Deploy → Manage deployments → Edit → New version → Deploy** so the web app runs the saved version.

## Connection behavior

- Enquiry submissions are appended to the first sheet tab with a timestamp, contact details, service, message and triage label.
- `/admin` loads rows through the authenticated server API. It never substitutes sample enquiries for real records. If a refresh fails, it keeps the last successfully loaded sheet rows visible with a connection warning; if there are no previously loaded rows, the dashboard stays empty until a live read succeeds.
- Keep the token private. Anyone who can access the token can read and write enquiry rows.
