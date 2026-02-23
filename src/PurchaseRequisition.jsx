import React from "react";
import { useNavigate } from "react-router-dom";
import { MdAdd, MdEdit, MdDelete, MdShoppingCart, MdInfoOutline } from "react-icons/md";

export default function PurchaseRequisition() {
  const navigate = useNavigate();

  // Test Data
  const requisitions = [
    { id: 1, dept: "IT Support", item: "Laptop L340", qty: 2, purpose: "New Joiner", date: "2026-02-23", status: "Approved" },
    { id: 2, dept: "Admin", item: "Printer Ink", qty: 10, purpose: "Monthly Stock", date: "2026-02-22", status: "Pending" },
  ];

  return (
    <div className="container-fluid">
      {/* PAGE HEADER */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h2 className="fw-bold text-dark mb-1">Purchase Requisition</h2>
          <p className="text-muted small mb-0">Track and manage internal purchase requests.</p>
        </div>

        <button
          className="btn btn-success d-flex align-items-center justify-content-center gap-2 px-4 py-2 shadow-sm rounded-3 fw-bold"
          onClick={() => navigate("/PurchaseAdd")}
        >
          <MdAdd size={20} /> Add Requisition
        </button>
      </div>

      {/* DATA TABLE CARD */}
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="bg-light border-bottom">
                <tr>
                  <th className="ps-4 py-3 text-secondary small fw-bold text-uppercase">S.R</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase">Departments</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase">Item</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase text-center">Qty</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase">Purpose</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase text-center">Pr Date</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase text-center">Status</th>
                  <th className="pe-4 py-3 text-secondary small fw-bold text-uppercase text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {requisitions.map((req, index) => (
                  <tr key={req.id}>
                    <td className="ps-4 text-muted small">{index + 1}</td>
                    <td>
                      <span className="fw-semibold text-dark">{req.dept}</span>
                    </td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <div className="p-2 bg-primary bg-opacity-10 rounded text-primary">
                          <MdShoppingCart size={16} />
                        </div>
                        <span className="fw-medium">{req.item}</span>
                      </div>
                    </td>
                    <td className="text-center">
                      <span className="badge bg-secondary bg-opacity-10 text-secondary border px-2">
                        {req.qty}
                      </span>
                    </td>
                    <td>
                      <span className="text-truncate d-inline-block" style={{ maxWidth: "150px" }} title={req.purpose}>
                        {req.purpose}
                      </span>
                    </td>
                    <td className="text-center small text-muted">{req.date}</td>
                    <td className="text-center">
                      <span className={`badge rounded-pill px-3 py-2 ${
                        req.status === "Approved" ? "bg-success-subtle text-success" : "bg-warning-subtle text-warning"
                      }`}>
                        {req.status}
                      </span>
                    </td>
                    <td className="pe-4 text-end">
                      <div className="d-flex justify-content-end gap-1">
                        <button className="btn btn-light btn-sm border-0 text-primary" title="Edit">
                          <MdEdit size={18} />
                        </button>
                        <button className="btn btn-light btn-sm border-0 text-info" title="Details">
                          <MdInfoOutline size={18} />
                        </button>
                        <button className="btn btn-light btn-sm border-0 text-danger" title="Delete">
                          <MdDelete size={18} />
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

      {/* EMPTY STATE HELPER */}
      {requisitions.length === 0 && (
        <div className="text-center py-5 bg-white rounded-4 shadow-sm mt-3">
          <div className="text-muted opacity-50 mb-3">
             <MdShoppingCart size={60} />
          </div>
          <h5 className="text-muted">No Requisitions Found</h5>
        </div>
      )}
    </div>
  );
}