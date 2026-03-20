/**
 * RAMSYS SCHOOL - INSCRIPTION 2027 FORM HANDLER
 * 
 * Instructions for deployment:
 * 1. Go to sheets.google.com and create a new Google Sheet.
 * 2. Click on "Extensions" > "Apps Script".
 * 3. Delete the default code and paste this entire script.
 * 4. Click the "Save" icon.
 * 5. Click "Deploy" > "New deployment".
 * 6. Select type "Web app".
 * 7. Execute as: "Me (your google account)".
 * 8. Who has access: "Anyone".
 * 9. Click "Deploy", authorize the permissions, and copy the "Web app URL".
 * 10. Paste the Web app URL into the Inscription.jsx React component form handler.
 */

const SHEET_NAME = "Inscriptions 2027";
const NOTIFICATION_EMAIL = "info@ramsysschool.com";

function doPost(e) {
    try {
        // 1. Get the active spreadsheet and the target sheet, create if it doesn't exist
        const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME)
            || SpreadsheetApp.getActiveSpreadsheet().insertSheet(SHEET_NAME);

        // If new sheet, add headers
        if (sheet.getLastRow() === 0) {
            sheet.appendRow(["Timestamp", "Full Name", "Phone", "Email", "Children Count", "Grade", "Message"]);
        }

        // 2. Parse the incoming JSON payload or FormData
        let data;
        if (e.postData && e.postData.contents) {
            try {
                data = JSON.parse(e.postData.contents);
            } catch (parseErr) {
                data = e.parameter;
            }
        } else {
            data = e.parameter;
        }

        // Prepare row data
        const timestamp = new Date();
        const rowData = [
            timestamp,
            data.fullName || "",
            data.phone || "",
            data.email || "",
            data.childrenCount || "",
            data.grade || "",
            data.message || ""
        ];

        // 3. Append to Google Sheet
        sheet.appendRow(rowData);

        // 4. Send Email Notification
        const subject = `Nouvelle Pré-inscription 2027: ${data.fullName}`;
        const htmlBody = `
      <h2>Nouvelle demande de pré-inscription pour 2027</h2>
      <p>Un parent a rempli le formulaire de pré-inscription sur le site.</p>
      <ul>
        <li><strong>Nom du parent :</strong> ${data.fullName}</li>
        <li><strong>Téléphone :</strong> ${data.phone}</li>
        <li><strong>Email :</strong> ${data.email || "Non renseigné"}</li>
        <li><strong>Nombre d'enfants :</strong> ${data.childrenCount}</li>
        <li><strong>Niveau d'étude :</strong> ${data.grade}</li>
        <li><strong>Message :</strong> ${data.message || "Aucun message"}</li>
      </ul>
      <p><i>Date: ${timestamp.toLocaleString()}</i></p>
    `;

        MailApp.sendEmail({
            to: NOTIFICATION_EMAIL,
            subject: subject,
            htmlBody: htmlBody
        });

        // 5. Return JSON success response
        return ContentService.createTextOutput(JSON.stringify({
            status: "success",
            message: "Données enregistrées avec succès"
        })).setMimeType(ContentService.MimeType.JSON);

    } catch (error) {
        // Handle errors
        return ContentService.createTextOutput(JSON.stringify({
            status: "error",
            message: error.toString()
        })).setMimeType(ContentService.MimeType.JSON);
    }
}

// Handle CORS requests (if you use fetch with JSON headers from React)
function doOptions(e) {
    return ContentService.createTextOutput("")
        .setMimeType(ContentService.MimeType.TEXT);
}
