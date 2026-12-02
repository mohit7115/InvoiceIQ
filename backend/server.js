
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const { PDFParse } = require('pdf-parse');
const fs = require('fs');

const app = express();

const PORT = 5000;
// Multer Storage Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + path.basename(file.originalname));
  }
});

// Upload Middleware
const upload = multer({
  storage: storage
});

// Middleware
app.use(express.json());

app.use(cors({
  origin: 'http://localhost:5173'
}));

// Home API
app.get('/', (req, res) => {
  res.send('Welcome to InvoiceIQ Backend Server!');
});

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'InvoiceIQ Backend is running successfully!'
  });
});

// PDF Invoice Upload API
app.post('/api/upload', upload.single('invoice'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: 'Please upload an invoice PDF!'
    });
  }

  const pdfBuffer = fs.readFileSync(req.file.path);

  const parser = new PDFParse({ data: pdfBuffer });

const result = await parser.getText();
const extractedText = result.text.trim();
const invoiceNumber = extractedText.match(/Invoice Number:\s*(.+)/i)?.[1]?.trim() || 'Not Found';
const invoiceDate = extractedText.match(/Invoice Date:\s*(.+)/i)?.[1]?.trim() || 'Not Found';
const gstin = extractedText.match(/GSTIN:\s*([A-Z0-9]{15})/i)?.[1]?.trim() || 'Not Found';
const totalAmount = extractedText.match(/Grand Total:\s*([\d,.]+)/i)?.[1]?.trim() || 'Not Found';
const subtotal = extractedText.match(/Subtotal:\s*([\d,.]+)/i)?.[1]?.trim() || 'Not Found';
const gstAmount = extractedText.match(/GST \(18%\):\s*([\d,.]+)/i)?.[1]?.trim() || 'Not Found';
const paymentStatus = extractedText.match(/Payment Status:\s*(.+)/i)?.[1]?.trim() || 'Not Found';

await parser.destroy();
  

  res.json({
    success: true,
    message: 'Invoice uploaded successfully!',
    extractedText: extractedText,
invoiceDetails: {
  invoiceNumber: invoiceNumber,
  invoiceDate: invoiceDate,
  gstin: gstin,
  totalAmount: totalAmount,
  gstAmount: gstAmount,
  subtotal: subtotal,
  paymentStatus: paymentStatus
},
    file: {
      originalName: req.file.originalname,
      filename: req.file.filename,
      path: req.file.path
    }
  });
});
// Start Server
app.listen(PORT, () => {
  console.log(`InvoiceIQ Server is running on http://localhost:${PORT}`);
});
