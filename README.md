# InvoiceIQ – Invoice Management Dashboard

InvoiceIQ is a React-based web application designed to simplify invoice management through an interactive dashboard.

Users can manage invoice records, monitor invoice statistics, search and filter invoices, view invoice details, and download invoice information as PDF.

## Features

- Interactive invoice dashboard
- Dashboard statistics and recent activity
- Invoice records management
- Search invoices by invoice ID or vendor name
- Filter invoices by payment status
- Edit invoice details
- Delete invoices with confirmation
- View complete invoice information
- Download invoice details as PDF
- LocalStorage-based data persistence

## Technology Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Libraries**
- jsPDF

## Project Structure

```text
InvoiceIQ/
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/mohit7115/InvoiceIQ.git
cd InvoiceIQ
```

### 2. Navigate to the frontend directory

```bash
cd InvoiceIQ```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the application at:

http://localhost:5173

## Build for Production

To create a production build, run:

```bash
npm run build
```

The generated production files will be available in the `dist` directory.

## Testing

The application was checked for:

- Dashboard rendering
- Invoice search and filtering
- Editing and deleting invoice records
- Invoice details display
- PDF download
- LocalStorage persistence
- Production build

## Future Improvements

- AI-powered invoice data extraction
- GSTIN verification
- Duplicate invoice detection
- Cloud database integration
- User authentication
- Advanced analytics and reporting
- Cloud deployment

## Author

**Mohit Suryawanshi**

Project: InvoiceIQ – Invoice Management Dashboard

## Repository

https://github.com/mohit7115/InvoiceIQ
