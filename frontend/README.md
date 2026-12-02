# Invoice Processing Challenge – Mohit Suryawanshi

## The problem, in my words

Businesses receive invoices in PDF format and manually enter important details such as invoice number, vendor name, invoice date, GST amount, subtotal, and total amount.

Manual invoice processing takes time and can lead to human errors. The goal of this project is to simplify invoice processing by building a web application that allows users to upload invoices, extract important information, and manage invoice records through a dashboard.

## Questions I asked (and the answers), and questions I'd still ask

### Questions I asked

1. How can users upload PDF invoices through a web application?
2. How can invoice information be extracted from uploaded PDF files?
3. How should the frontend communicate with the backend?
4. How can invoice records be stored and displayed after refreshing the browser?
5. How can users search, filter, edit, and delete invoices?
6. How can invoice details be downloaded as a PDF?

### Questions I'd still ask

1. How accurately does the system extract information from different invoice formats?
2. How can GSTIN details be verified against official records?
3. How can duplicate invoices be detected?
4. How can the application handle a large number of invoices?
5. How can sensitive invoice information be stored securely?

## Assumptions I made

- Users will upload invoices in PDF format.
- Invoice documents contain readable information.
- Each invoice has important fields such as invoice number, date, and total amount.
- Users need a simple dashboard to monitor invoice records.
- Invoice records should remain available after refreshing the browser.
- The application should provide a simple way to search and manage invoices.

## What I built and how to run it

### What I built

I developed InvoiceIQ, a web-based invoice processing and management application.

### Main Features

- PDF invoice upload.
- Invoice information extraction.
- Dashboard with invoice statistics.
- Recent Activity section.
- Recent Invoices listing.
- Search invoices by invoice ID or vendor.
- Filter invoices by status.
- Edit invoice vendor and amount.
- Delete invoices with confirmation.
- View complete invoice details.
- Download invoice details as PDF.
- LocalStorage-based invoice record persistence.

### Technology Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- Multer
- CORS

**Additional Libraries**
- jsPDF
- PDF processing dependencies

### How to Run

**1. Clone the repository**

```bash
git clone https://github.com/mohit7115/InvoiceIQ.git
cd InvoiceIQ
```

**2. Install frontend dependencies**

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173

**3. Start the backend**

Open another terminal:

```bash
cd backend
npm install
```

Run the start command configured in the backend `package.json`.

Backend URL: http://localhost:5000

## How I checked it works

I tested the application by performing the following checks:

1. Uploaded a PDF invoice successfully.
2. Checked the extracted invoice information.
3. Verified invoice records in the dashboard.
4. Checked dashboard statistics.
5. Tested search using invoice ID and vendor name.
6. Tested status filtering.
7. Tested editing and deleting invoices.
8. Opened the Invoice Details modal.
9. Downloaded invoice details as a PDF.
10. Refreshed the browser to check LocalStorage persistence.
11. Verified the backend connection.
12. Ran the production build using `npm run build`.

Production build completed successfully. Vite displayed a bundle-size warning, but there were no build errors.

## How I used AI tools

I used ChatGPT as a development assistant throughout the project.

AI assistance helped me with:

- Understanding the project requirements.
- Planning the frontend and backend structure.
- Writing and understanding React components.
- Developing Express backend functionality.
- Connecting frontend and backend APIs.
- Debugging errors during development.
- Implementing invoice search, filters, and dashboard features.
- Understanding Git and GitHub commands.
- Preparing project documentation.

I followed a step-by-step development approach and tested the functionality as I implemented it.

## What I'd do next with more time

If I had more time, I would improve InvoiceIQ by adding:

- More advanced AI-based invoice data extraction.
- Automated invoice verification.
- GSTIN validation.
- Duplicate invoice detection.
- Cloud database integration.
- User authentication and authorization.
- Advanced analytics and reporting.
- Improved security and error handling.
- Deployment on a cloud hosting platform.

## Demo

**Project Repository:**  
https://github.com/mohit7115/InvoiceIQ

**Live Application:**  
To be added after deployment.

**Demo Video (3–5 minutes):**  
To be added after recording.

---

**Developed by:** Mohit Suryawanshi  
**Project:** InvoiceIQ – Invoice Processing Challenge