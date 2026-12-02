
import { useState, useEffect } from 'react';
import './App.css'
import { jsPDF } from 'jspdf';
import * as pdfjsLib from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl;

// Extract raw text from a PDF file, entirely in the browser
async function extractPdfText(file) {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let fullText = '';

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
    const page = await pdf.getPage(pageNumber);
    const textContent = await page.getTextContent();
    fullText += textContent.items.map((item) => item.str).join(' ') + '\n';
  }

  return fullText.trim();
}

function parseInvoiceDetails(text) {
  const get = (pattern, fallback = 'Not Found') =>
    text.match(pattern)?.[1]?.trim() || fallback;

  return {
    invoiceNumber: get(/Invoice Number:\s*(.+)/i),
    invoiceDate: get(/Invoice Date:\s*(.+)/i),
    gstin: get(/GSTIN:\s*([A-Z0-9]{15})/i),
    totalAmount: get(/Grand Total:\s*([\d,.]+)/i),
    subtotal: get(/Subtotal:\s*([\d,.]+)/i),
    gstAmount: get(/GST \(18%\):\s*([\d,.]+)/i),
    paymentStatus: get(/Payment Status:\s*(.+)/i)
  };
}

function App() {
  const [activeTab, setActiveTab] = useState('Overview')

  const [selectedFile, setSelectedFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [invoiceData, setInvoiceData] = useState(null)
  const [uploadError, setUploadError] = useState('')
  // Process the invoice PDF entirely in the browser
  const handleUpload = async () => {
    if (!selectedFile) {
      setUploadError('Please select a PDF invoice first.')
      return
    }

    setUploading(true)
    setUploadError('')
    setInvoiceData(null)

    try {
      const extractedText = await extractPdfText(selectedFile)
      const invoiceDetails = parseInvoiceDetails(extractedText)

      const isDuplicate = invoices.some(
        (invoice) => invoice.id === invoiceDetails.invoiceNumber
      )

      if (isDuplicate) {
        setUploadError('This invoice has already been uploaded!')
        setSelectedFile(null)
        document.getElementById('invoice-upload').value = ''
        return
      }
      setInvoiceData(invoiceDetails)
      setSelectedFile(null)
      setInvoices((previousInvoices) => [
        {
          id: invoiceDetails.invoiceNumber,
          vendor: selectedFile.name.replace('.pdf', ''),
          date: invoiceDetails.invoiceDate,
          amount: `₹${invoiceDetails.totalAmount}`,
          status: 'Verified'
        },
        ...previousInvoices
      ])
      alert('Invoice uploaded and processed successfully!')
    } catch (error) {
      setUploadError(
        error.message || 'Failed to read the PDF. Please try a different file.'
      )
    } finally {
      setUploading(false)
    }
  }

  const menuItems = [
    'Overview',
    'All Invoices',
    'Pending Review',
    'Verified',
    'Settings'
  ]
  const [invoices, setInvoices] = useState(() => {
    const savedInvoices = localStorage.getItem('invoiceList')
    return savedInvoices ? JSON.parse(savedInvoices) : []
  })

  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const downloadInvoicePDF = () => {
    if (!selectedInvoice) return;

    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text('InvoiceIQ - Invoice Details', 20, 20);

    doc.setFontSize(12);
    doc.text(`Invoice ID: ${selectedInvoice.id}`, 20, 40);
    doc.text(`Vendor: ${selectedInvoice.vendor}`, 20, 50);
    doc.text(`Date: ${selectedInvoice.date}`, 20, 60);
    doc.text(`Amount: ${selectedInvoice.amount}`, 20, 70);
    doc.text(`Status: ${selectedInvoice.status}`, 20, 80);

    doc.save(`${selectedInvoice.id}.pdf`);
  };
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  // Save Invoices to Local Storage
  useEffect(() => {
    localStorage.setItem('invoiceList', JSON.stringify(invoices))
  }, [invoices])

  const stats = [
    { title: 'Total Invoices', value: invoices.length.toString(), change: 'Uploaded invoices', icon: '📄' },
    { title: 'Processed', value: invoices.length.toString(), change: 'Successfully processed', icon: '✓' },
    { title: 'Pending Review', value: invoices.filter((invoice) => invoice.status === 'Pending' || invoice.status === 'Review').length.toString(), change: 'Needs attention', icon: '◷' },
    {
      title: 'Total Amount',
      value: `₹${invoices.reduce((total, invoice) => total + Number(invoice.amount.replace(/[₹,]/g, '')), 0).toLocaleString('en-IN')}`,
      change: 'Total uploaded value',
      icon: '₹'
    }
  ]


  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">✦</div>
          <h2>InvoiceIQ</h2>
        </div>

        <div className="workspace">
          <span>WORKSPACE</span>
          <p>My Organization</p>
        </div>

        <nav className="navigation">
          <span className="nav-heading">MENU</span>

          {menuItems.map((item) => (
            <button
              key={item}
              className={`nav-item ${activeTab === item ? 'active' : ''}`}
              onClick={() => setActiveTab(item)}
            >
              <span>
                {item === 'Overview' ? '⌂' :
                  item === 'All Invoices' ? '▤' :
                    item === 'Pending Review' ? '◷' :
                      item === 'Verified' ? '✓' : '⚙'}
              </span>
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="user-avatar">MS</div>
          <div>
            <strong>Admin User</strong>
            <small>admin@invoiceiq.com</small>
          </div>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> {activeTab}
          </div>

          <div className="topbar-right">
            <button className="notification">♧</button>
            <div className="profile-avatar">MS</div>
          </div>
        </header>

        <section className="dashboard-content">

          <div className="welcome-section">
            <div>
              <p className="greeting">MONDAY, DECEMBER 01, 2026</p>
              <h1>{activeTab === 'Overview' ? 'Dashboard Overview' : activeTab}</h1>
              <p className="subtitle">
                Welcome back! Here's what's happening with your invoices.
              </p>
            </div>

            <div>
              <input
                type="file"
                id="invoice-upload"
                accept=".pdf"
                hidden
                onChange={(event) => {
                  const file = event.target.files[0]
                  if (file) {
                    setSelectedFile(file)
                    alert(`Selected invoice: ${file.name}`)
                  }
                }}
              />

              <button
                className="upload-button"
                onClick={() => {
                  if (selectedFile) {
                    handleUpload()
                  } else {
                    document.getElementById('invoice-upload').click()
                  }
                }}
                disabled={uploading}
              >
                {uploading
                  ? 'Uploading...'
                  : selectedFile
                    ? 'Process Invoice'
                    : '+ Upload Invoice'}
              </button>
            </div>
          </div>

          <div className="ai-banner">


            <div className="ai-icon">✦</div>
            <div>
              <h3>AI-Powered Invoice Processing</h3>
              <p>
                Let InvoiceIQ extract, analyze and verify your invoices automatically.
              </p>
            </div>
            <span className="ai-status">● AI READY</span>
          </div>
          {/* Extracted Invoice Details */}
          {invoiceData && (
            <div className="ai-banner">
              <div>
                <h3>Invoice Processing Successful!</h3>

                <p>Invoice Number: {invoiceData.invoiceNumber}</p>
                <p>Invoice Date: {invoiceData.invoiceDate}</p>
                <p>GSTIN: {invoiceData.gstin}</p>
                <p>Subtotal: ₹{invoiceData.subtotal}</p>
                <p>GST Amount: ₹{invoiceData.gstAmount}</p>
                <p>Total Amount: ₹{invoiceData.totalAmount}</p>
                <p>Payment Status: {invoiceData.paymentStatus}</p>
              </div>
            </div>
          )}

          {uploadError && (
            <p style={{ color: 'red' }}>{uploadError}</p>
          )}

          <div className="section-heading">
            <h2>Overview</h2>
            <span>Last 30 days ▾</span>
          </div>

          <div className="stats-grid">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.title}>
                <div className="stat-top">
                  <span>{stat.title}</span>
                  <span className="stat-icon">{stat.icon}</span>
                </div>
                <h2>{stat.value}</h2>
                <p>{stat.change}</p>
              </div>
            ))}
          </div>
          <div className="section-heading">
            <h2>Recent Activity</h2>
            <span>Latest Updates</span>
          </div>

          <div style={{
            background: 'white',
            padding: '15px',
            borderRadius: '10px',
            border: '1px solid #e5e7eb',
            marginBottom: '25px'
          }}>
            {invoices.slice(0, 5).length === 0 ? (
              <p>No recent activity yet.</p>
            ) : (
              invoices.slice(0, 5).map((invoice, index) => (
                <div
                  key={invoice.id}
                  style={{
                    background: index === 0 ? '#f0fdf4' : 'transparent',
                    borderRadius: '8px',
                    padding: '12px'
                  }}

                >
                  <span style={{ marginRight: '10px', fontSize: '20px' }}>
                    📄
                  </span>
                  <strong style={{ color: 'rgb(107, 114, 128)' }}>{invoice.vendor}</strong>
                  <p style={{ margin: '5px 0', color: '#6b7280' }}>
                    Invoice {invoice.id} uploaded successfully.
                    <p style={{ margin: '5px 0', color: '#9ca3af', fontSize: '12px' }}>
                      Date: {invoice.date}
                    </p>
                  </p>
                  <span style={{ color: '#16a34a', fontSize: '13px' }}>
                    {invoice.status}
                  </span>
                </div>
              ))
            )}
          </div>

          <div className="section-heading invoice-heading">
            <div>
              <h2>Recent Invoices</h2>
              <p>Track and manage your latest invoice activity.</p>
            </div>
            <button className="view-all">View all →</button>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <input
              type="text"
              placeholder="Search by Invoice ID or Vendor..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              style={{
                padding: '10px',
                width: '100%',
                border: '1px solid #ddd',
                borderRadius: '8px'
              }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              style={{
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              <option value="All">All Invoices</option>
              <option value="Verified">Verified</option>
              <option value="Pending">Pending</option>
              <option value="Review">Review</option>
            </select>
          </div>

          <div className="invoice-table">
            <div className="table-header">
              <span>INVOICE ID</span>
              <span>VENDOR</span>
              <span>DATE</span>
              <span>AMOUNT</span>
              <span>STATUS</span>
            </div>

            {invoices
              .filter((invoice) =>
                invoice.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                invoice.vendor.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .filter((invoice) =>
                statusFilter === 'All' || invoice.status === statusFilter
              )
              .map((invoice) => (
                <div className="table-row" key={invoice.id}>
                  <strong>{invoice.id}</strong>
                  <span>{invoice.vendor}</span>
                  <span>{invoice.date}</span>
                  <strong>{invoice.amount}</strong>

                  <span className={`status ${invoice.status.toLowerCase()}`}>
                    {invoice.status}
                  </span>

                  <button
                    onClick={() => setSelectedInvoice(invoice)}
                    style={{
                      background: '#dcfce7',
                      color: '#16a34a',
                      border: 'none',
                      padding: '6px 10px',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    View
                  </button>

                  <button
                    onClick={() => {
                      const newVendor = window.prompt(
                        'Enter new vendor name:',
                        invoice.vendor
                      )

                      if (newVendor !== null && newVendor.trim() !== '') {
                        const newAmount = window.prompt(
                          'Enter new invoice amount:',
                          invoice.amount
                        )

                        if (newAmount !== null && newAmount.trim() !== '') {
                          setInvoices((previousInvoices) =>
                            previousInvoices.map((item) =>
                              item.id === invoice.id
                                ? {
                                  ...item,
                                  vendor: newVendor,
                                  amount: newAmount
                                }
                                : item
                            )
                          )
                        }
                      }
                    }}
                    style={{
                      background: '#dbeafe',
                      color: '#2563eb',
                      border: 'none',
                      padding: '6px 10px',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => {
                      const confirmDelete = window.confirm(
                        'Are you sure you want to delete this invoice?'
                      )

                      if (confirmDelete) {
                        setInvoices((previousInvoices) =>
                          previousInvoices.filter((item) => item.id !== invoice.id)
                        )
                      }
                    }}
                    style={{
                      background: '#fee2e2',
                      color: '#dc2626',
                      border: 'none',
                      padding: '6px 10px',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    Delete
                  </button>
                </div>
              ))}
          </div>

          {selectedInvoice && (
            <div style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'rgba(0,0,0,0.5)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              zIndex: 1000
            }}>
              <div style={{
                background: 'white',
                padding: '25px',
                borderRadius: '12px',
                width: '400px',
                maxWidth: '90%',
                color: '#1f2937'

              }}>
                <h2 style={{
                  fontSize: '22px',
                  fontWeight: '700',
                  color: '#111827',
                  marginBottom: '20px',
                  paddingBottom: '12px',
                  borderBottom: '2px solid #e5e7eb'
                }}>
                  Invoice Details
                </h2>

                <div style={{
                  background: '#f9fafb',
                  padding: '15px',
                  borderRadius: '8px',
                  marginTop: '15px'
                }}>
                  <p style={{ margin: '10px 0' }}>
                    <strong>Invoice ID:</strong> {selectedInvoice.id}
                  </p>

                  <p style={{ margin: '10px 0' }}>
                    <strong>Vendor:</strong> {selectedInvoice.vendor}
                  </p>

                  <p style={{ margin: '10px 0' }}>
                    <strong>Date:</strong> {selectedInvoice.date}
                  </p>

                  <p style={{ margin: '10px 0' }}>
                    <strong>Amount:</strong> {selectedInvoice.amount}
                  </p>

                  <p style={{ margin: '10px 0' }}>
                    <strong>Status:</strong>{' '}
                    <span style={{
                      background: '#dcfce7',
                      color: '#15803d',
                      padding: '5px 12px',
                      borderRadius: '20px',
                      fontSize: '13px',
                      fontWeight: '600'
                    }}>
                      {selectedInvoice.status}
                    </span>
                  </p>
                </div>
                <button
                  onClick={downloadInvoicePDF}
                  style={{
                    background: '#16a34a',
                    color: 'white',
                    border: 'none',
                    padding: '10px 18px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    marginRight: '10px',
                    marginTop: '10px'
                  }}
                >
                  Download PDF
                </button>

                <button
                  onClick={() => setSelectedInvoice(null)}
                  style={{
                    background: '#2563eb',
                    color: 'white',
                    border: 'none',
                    padding: '10px 18px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    marginTop: '10px'
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          )}

          <footer className="footer">
            © 2026 InvoiceIQ. AI-powered invoice intelligence.
          </footer>

        </section>
      </main>
    </div>
  )
}

export default App
