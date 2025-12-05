# Lead Form Setup Instructions

## 1. Gmail Setup (for Email Notifications)
1. Go to your Gmail account settings
2. Enable 2-factor authentication
3. Generate an App Password:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate password for "Mail"
4. Update `.env.local`:
   ```
   EMAIL_USER=your-gmail@gmail.com
   EMAIL_PASS=your-16-digit-app-password
   ```

## 2. Google Sheets Setup (for Excel Integration)
1. Create a new Google Sheet
2. Add headers in first row: Date, Name, Email, Phone, Company, Message
3. Go to Google Cloud Console
4. Create a new project or select existing
5. Enable Google Sheets API
6. Create Service Account:
   - Go to IAM & Admin → Service Accounts
   - Create service account
   - Download JSON key file
7. Share your Google Sheet with the service account email
8. Update `.env.local` with values from JSON file:
   ```
   GOOGLE_CLIENT_EMAIL=service-account@project.iam.gserviceaccount.com
   GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_KEY\n-----END PRIVATE KEY-----"
   GOOGLE_SHEET_ID=your-sheet-id-from-url
   ```

## 3. Testing
- Click "Get Started Today" button
- Fill and submit form
- Check email: hello.dbacoach@gmail.com
- Check Google Sheet for new row

## Features Added:
✅ Lead form dialog matching your design
✅ Form opens on "Get Started Today" click
✅ Email notifications to hello.dbacoach@gmail.com
✅ Data saved to Google Sheets (Excel alternative)
✅ Form validation and loading states
✅ Professional styling matching your brand