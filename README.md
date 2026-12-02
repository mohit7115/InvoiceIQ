# InvoiceIQ – Invoice Management Dashboard | Mohit Suryawanshi

## The problem, in my words

Managing invoices manually can be time-consuming and confusing. Businesses need a simple way to view, organize, search, and track invoices without maintaining multiple spreadsheets or physical records.

InvoiceIQ aims to solve this problem by providing a simple and user-friendly invoice management dashboard where users can manage invoice information from one place.

## Questions I asked (and the answers), and questions I'd still ask

### Questions I asked

1. **How can invoice information be displayed in an organized dashboard?**
   - By using a structured invoice table and dashboard summary cards.

2. **How can users find a particular invoice quickly?**
   - By implementing search functionality.

3. **How can users filter invoices based on their status?**
   - By providing status filters.

4. **How can invoice information remain available after refreshing the page?**
   - By using browser Local Storage.

5. **Is a backend and database necessary for this version?**
   - No. This version uses frontend technologies and Local Storage for data persistence.

### Questions I'd still ask

1. Should the application support multiple users with separate accounts?
2. Should invoices be stored in a cloud database?
3. Should users be able to upload and automatically extract invoice details from PDF files?
4. Should the application support GST calculations and automated reports?
5. Should users receive reminders for pending invoices?

## Assumptions I made

- The application is initially designed for individual users.
- Users can manage invoice information through a browser.
- Local Storage is sufficient for saving data in the current version.
- A backend server and external database are not required for the current scope.
- The application should have a simple, responsive, and user-friendly interface.

## What I built and how to run it

I built **InvoiceIQ**, a frontend-based invoice management dashboard.

### Technologies used

- React.js
- Vite
- JavaScript
- HTML
- CSS
- Local Storage
- jsPDF (for PDF generation, if enabled in the current implementation)

### Main features

- Invoice dashboard
- Invoice listing
- Search invoices
- Filter invoices by status
- Store invoice data using Local Storage
- Responsive user interface
- Invoice PDF generation (if implemented in the current version)

### How to run the project

1. Clone the repository:

   ```bash
   git clone https://github.com/mohit7115/InvoiceIQ.git
   ```

2. Open the project folder:

   ```bash
   cd InvoiceIQ
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in the terminal, usually:

   `http://localhost:5173`

## How I checked it works

- Started the application using the Vite development server.
- Checked whether the dashboard loads correctly.
- Verified that invoice information is displayed.
- Tested invoice search functionality.
- Tested status filtering.
- Checked whether saved data remains available after refreshing the page.
- Ran the production build using `npm run build`.

## How I used AI tools

I used ChatGPT as a development assistant during this project.

AI helped me with:

- Understanding the project requirements.
- Planning the application structure.
- Writing and improving React components.
- Fixing coding errors.
- Implementing search and filtering functionality.
- Understanding Local Storage and frontend data management.
- Preparing project documentation and testing steps.

I reviewed and tested the implementation while developing the application.

## What I'd do next with more time

- Add user authentication.
- Add cloud-based database integration.
- Implement automatic invoice data extraction using OCR.
- Add GST calculation and reporting features.
- Add invoice reminders and notifications.
- Improve PDF export and invoice templates.
- Add advanced analytics and dashboard charts.

## Live Deployment

**Live Application:

https://invoiceiq-3hn1.netlify.app

The application is deployed and can be accessed directly through the live link without installing it locally.

## Demo: 3–5 Minute Video

**Demo Video:** 

https://drive.google.com/file/d/1OHWnWW7tEwf073JE5jeE1ECyTDiVHyNo/view?usp=sharing