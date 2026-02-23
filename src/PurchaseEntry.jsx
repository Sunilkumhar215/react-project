import React from "react";
import { useNavigate } from "react-router-dom";
import { MdAdd, MdEdit, MdDelete, MdReceiptLong, MdFileDownload } from "react-icons/md";

export default function PurchaseEntry() {
  const navigate = useNavigate();

  // Dummy Data for Preview
  const entries = [
    { id: 1, grId: "GR-9901", vendor: "Tech Solutions", invoice: "INV-442", qty: "50", price: "₹25,000", status: "Paid", date: "2026-02-20" },
    { id: 2, grId: "GR-9902", vendor: "Global Traders", invoice: "INV-881", qty: "120", price: "₹85,500", status: "Pending", date: "2026-02-22" },
  ];

  return (
    <div className="container-fluid">
      {/* HEADER SECTION */}
      <div className="row mb-4 align-items-center">
        <div className="col-md-6">
          <h2 className="fw-bold text-dark d-flex align-items-center gap-2">
            <MdReceiptLong className="text-primary" /> Goods Receipt
          </h2>
          <p className="text-muted small mb-0">Manage your inventory incoming stock and invoices.</p>
        </div>
        <div className="col-md-6 text-md-end mt-3 mt-md-0">
          <button 
            className="btn btn-success px-4 py-2 shadow-sm fw-bold d-inline-flex align-items-center gap-2"
            onClick={() => navigate("/PurchaseEntryAdd")}
          >
            <MdAdd size={22} /> Add New Entry
          </button>
        </div>
      </div>

      {/* TABLE CARD */}
      <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="bg-light">
                <tr>
                  <th className="ps-4 py-3 text-uppercase small text-secondary fw-bold">S.R</th>
                  <th className="py-3 text-uppercase small text-secondary fw-bold">GRID</th>
                  <th className="py-3 text-uppercase small text-secondary fw-bold">Vendor</th>
                  <th className="py-3 text-uppercase small text-secondary fw-bold">Invoice No</th>
                  <th className="py-3 text-uppercase small text-secondary fw-bold text-center">Billed Qty</th>
                  <th className="py-3 text-uppercase small text-secondary fw-bold">Price</th>
                  <th className="py-3 text-uppercase small text-secondary fw-bold">Payment</th>
                  <th className="py-3 text-uppercase small text-secondary fw-bold">Pur Date</th>
                  <th className="pe-4 py-3 text-uppercase small text-secondary fw-bold text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((item, index) => (
                  <tr key={item.id}>
                    <td className="ps-4 text-muted">{index + 1}</td>
                    <td><span className="fw-bold text-primary">{item.grId}</span></td>
                    <td><div className="fw-semibold text-dark">{item.vendor}</div></td>
                    <td><code className="text-dark bg-light px-2 py-1 rounded small">{item.invoice}</code></td>
                    <td className="text-center"><span className="badge bg-light text-dark border">{item.qty}</span></td>
                    <td className="fw-bold">{item.price}</td>
                    <td>
                      <span className={`badge rounded-pill px-3 py-2 ${
                        item.status === 'Paid' ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="text-muted small">{item.date}</td>
                    <td className="pe-4 text-end">
                      <div className="btn-group shadow-sm">
                        <button className="btn btn-white btn-sm border text-primary" title="Edit">
                          <MdEdit size={18} />
                        </button>
                        <button className="btn btn-white btn-sm border text-danger" title="Delete">
                          <MdDelete size={18} />
                        </button>
                        <button className="btn btn-white btn-sm border text-secondary" title="Download">
                          <MdFileDownload size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      {/* Footer Info */}
      <div className="mt-3 d-flex justify-content-between align-items-center px-2">
        <p className="small text-muted mb-0">Showing {entries.length} entries</p>
        <nav>
          <ul className="pagination pagination-sm mb-0">
            <li className="page-item disabled"><span className="page-link">Previous</span></li>
            <li className="page-item active"><span className="page-link">1</span></li>
            <li className="page-item"><span className="page-link">Next</span></li>
          </ul>
        </nav>
      </div>
    </div>
  );
}