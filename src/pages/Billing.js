import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { invoices as initialInvoices } from '../data/mockData';
import { Plus, Download, DollarSign, TrendingUp, Clock, CheckCircle, X } from 'lucide-react';
import './Billing.css';

const Billing = () => {
  const { projects } = useApp();
  const [invoices, setInvoices] = useState(initialInvoices);
  const [showNewInvoiceModal, setShowNewInvoiceModal] = useState(false);
  const [newInvoice, setNewInvoice] = useState({
    projectId: '',
    amount: '',
    issueDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    status: 'Pending'
  });
  const totalRevenue = invoices.reduce((sum, inv) => sum + inv.amount, 0);
  const paidInvoices = invoices.filter(inv => inv.status === 'Paid');
  const pendingInvoices = invoices.filter(inv => inv.status === 'Pending');

  return (
    <div className="billing-page">
      <div className="page-header">
        <div>
          <h1>Billing & Invoices</h1>
          <p className="subtitle">Manage payments and financial reports</p>
        </div>
        <button className="btn-primary" onClick={() => setShowNewInvoiceModal(true)}>
          <Plus size={18} />
          New Invoice
        </button>
      </div>

      <div className="billing-stats">
        <div className="billing-stat">
          <div className="stat-icon" style={{ background: '#f0f4ff', color: '#667eea' }}>
            <DollarSign size={24} />
          </div>
          <div>
            <div className="stat-label">Total Revenue</div>
            <div className="stat-value">${totalRevenue.toLocaleString()}</div>
          </div>
        </div>
        <div className="billing-stat">
          <div className="stat-icon" style={{ background: '#f0fdf4', color: '#10b981' }}>
            <CheckCircle size={24} />
          </div>
          <div>
            <div className="stat-label">Paid Invoices</div>
            <div className="stat-value">{paidInvoices.length}</div>
          </div>
        </div>
        <div className="billing-stat">
          <div className="stat-icon" style={{ background: '#fffbeb', color: '#f59e0b' }}>
            <Clock size={24} />
          </div>
          <div>
            <div className="stat-label">Pending</div>
            <div className="stat-value">{pendingInvoices.length}</div>
          </div>
        </div>
        <div className="billing-stat">
          <div className="stat-icon" style={{ background: '#faf5ff', color: '#8b5cf6' }}>
            <TrendingUp size={24} />
          </div>
          <div>
            <div className="stat-label">This Month</div>
            <div className="stat-value">$23K</div>
          </div>
        </div>
      </div>

      <div className="invoices-card">
        <div className="card-header">
          <h2>Recent Invoices</h2>
        </div>
        <div className="invoices-table">
          <table>
            <thead>
              <tr>
                <th>Invoice ID</th>
                <th>Project</th>
                <th>Amount</th>
                <th>Issue Date</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map(invoice => {
                const project = projects.find(p => p.id === invoice.projectId);
                return (
                <tr key={invoice.id}>
                  <td className="invoice-id">#{invoice.id.toString().padStart(4, '0')}</td>
                  <td>{project ? project.name : `Project #${invoice.projectId}`}</td>
                  <td className="invoice-amount">${invoice.amount.toLocaleString()}</td>
                  <td>{new Date(invoice.issueDate).toLocaleDateString()}</td>
                  <td>{new Date(invoice.dueDate).toLocaleDateString()}</td>
                  <td>
                    <span className={`invoice-status ${invoice.status.toLowerCase()}`}>
                      {invoice.status}
                    </span>
                  </td>
                  <td>
                    <button className="action-btn">
                      <Download size={16} />
                    </button>
                  </td>
                </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showNewInvoiceModal && (
        <div className="invoice-modal-overlay" onClick={() => setShowNewInvoiceModal(false)}>
          <div className="invoice-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Create New Invoice</h2>
              <button className="modal-close" onClick={() => setShowNewInvoiceModal(false)}>
                <X size={24} />
              </button>
            </div>

            <form className="invoice-form" onSubmit={(e) => {
              e.preventDefault();
              const invoiceToAdd = {
                id: Math.max(...invoices.map(inv => inv.id), 0) + 1,
                projectId: parseInt(newInvoice.projectId),
                amount: parseFloat(newInvoice.amount),
                issueDate: newInvoice.issueDate,
                dueDate: newInvoice.dueDate,
                status: newInvoice.status
              };
              setInvoices([invoiceToAdd, ...invoices]);
              setShowNewInvoiceModal(false);
              setNewInvoice({
                projectId: '',
                amount: '',
                issueDate: new Date().toISOString().split('T')[0],
                dueDate: '',
                status: 'Pending'
              });
            }}>
              <div className="form-grid">
                <div className="form-group full-width">
                  <label htmlFor="invoiceProject">Select Project *</label>
                  <select
                    id="invoiceProject"
                    value={newInvoice.projectId}
                    onChange={(e) => setNewInvoice({...newInvoice, projectId: e.target.value})}
                    required
                  >
                    <option value="">Choose a project...</option>
                    {projects.map(project => (
                      <option key={project.id} value={project.id}>
                        {project.name} - {project.client}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="invoiceAmount">Invoice Amount ($) *</label>
                  <input
                    id="invoiceAmount"
                    type="number"
                    placeholder="Enter amount"
                    value={newInvoice.amount}
                    onChange={(e) => setNewInvoice({...newInvoice, amount: e.target.value})}
                    required
                    min="0"
                    step="0.01"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="invoiceStatus">Status *</label>
                  <select
                    id="invoiceStatus"
                    value={newInvoice.status}
                    onChange={(e) => setNewInvoice({...newInvoice, status: e.target.value})}
                    required
                  >
                    <option value="Pending">Pending</option>
                    <option value="Paid">Paid</option>
                    <option value="Overdue">Overdue</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="issueDate">Issue Date *</label>
                  <input
                    id="issueDate"
                    type="date"
                    value={newInvoice.issueDate}
                    onChange={(e) => setNewInvoice({...newInvoice, issueDate: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="dueDate">Due Date *</label>
                  <input
                    id="dueDate"
                    type="date"
                    value={newInvoice.dueDate}
                    onChange={(e) => setNewInvoice({...newInvoice, dueDate: e.target.value})}
                    required
                    min={newInvoice.issueDate}
                  />
                </div>
              </div>

              <div className="invoice-preview">
                <h3>Invoice Preview</h3>
                <div className="preview-details">
                  <div className="preview-row">
                    <span>Project:</span>
                    <strong>
                      {newInvoice.projectId ? 
                        projects.find(p => p.id === parseInt(newInvoice.projectId))?.name || 'Not selected' 
                        : 'Not selected'}
                    </strong>
                  </div>
                  <div className="preview-row">
                    <span>Amount:</span>
                    <strong>${newInvoice.amount || '0.00'}</strong>
                  </div>
                  <div className="preview-row">
                    <span>Status:</span>
                    <span className={`invoice-status ${newInvoice.status.toLowerCase()}`}>
                      {newInvoice.status}
                    </span>
                  </div>
                  <div className="preview-row">
                    <span>Due Date:</span>
                    <strong>
                      {newInvoice.dueDate ? 
                        new Date(newInvoice.dueDate).toLocaleDateString() 
                        : 'Not set'}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setShowNewInvoiceModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-submit">
                  <Plus size={18} />
                  Create Invoice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Billing;
