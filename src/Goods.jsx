import React from "react";
import { useNavigate } from "react-router-dom";
import { 
  MdAdd, MdEdit, MdDelete, MdInventory2, 
  MdCheckCircle, MdError, MdHourglassEmpty 
} from "react-icons/md";

export default function Goods() {
  const navigate = useNavigate();

  // Inventory/Goods Dummy Data
  const goodsData = [
    { id: 1, purId: "PUR-8821", item: "Industrial Sensors", qty: "200 Nos", status: "Passed", date: "2026-02-21" },
    { id: 2, purId: "PUR-8825", item: "Copper Wiring", qty: "50 Rolls", status: "Pending", date: "2026-02-23" },
    { id: 3, purId: "PUR-8830", item: "Steel Plates", qty: "15 Sheets", status: "Rejected", date: "2026-02-24" },
  ];

  // Status Badge Logic
  const getStatusBadge = (status) => {
    switch (status) {
      case "Passed":
        return <span className="badge bg-success-subtle text-success px-3 py-2 rounded-pill"><MdCheckCircle className="me-1" /> Passed</span>;
      case "Rejected":
        return <span className="badge bg-danger-subtle text-danger px-3 py-2 rounded-pill"><MdError className="me-1" /> Rejected</span>;
      default:
        return <span className="badge bg-warning-subtle text-warning px-3 py-2 rounded-pill"><MdHourglassEmpty className="me-1" /> Pending</span>;
    }
  };

  return (
    <div className="container-fluid px-4">
      {/* --- HEADER SECTION --- */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-1">Goods Receipt (GRN)</h2>
          <p className="text-muted small mb-0">Track received inventory and quality inspection status.</p>
        </div>

        <button
          className="btn btn-success d-flex align-items-center gap-2 px-4 py-2 shadow-sm fw-bold border-0 mt-3 mt-md-0"
          onClick={() => navigate("/GoodsAdd")}
        >
          <MdAdd size={22} /> Add New Goods
        </button>
      </div>

      {/* --- TABLE CARD --- */}
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="bg-light border-bottom">
                <tr>
                  <th className="ps-4 py-3 text-secondary small fw-bold text-uppercase">S.R</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase">Purchase ID</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase">Item Description</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase text-center">Received Qty</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase text-center">Inspect Status</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase text-center">GR Date</th>
                  <th className="pe-4 py-3 text-secondary small fw-bold text-uppercase text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {goodsData.map((item, index) => (
                  <tr key={item.id}>
                    <td className="ps-4 text-muted small">{index + 1}</td>
                    <td><span className="fw-bold text-dark">{item.purId}</span></td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <MdInventory2 className="text-primary opacity-75" size={20} />
                        <span className="fw-medium">{item.item}</span>
                      </div>
                    </td>
                    <td className="text-center">
                      <span className="fw-bold text-secondary">{item.qty}</span>
                    </td>
                    <td className="text-center">
                      {getStatusBadge(item.status)}
                    </td>
                    <td className="text-center small text-muted">
                      {item.date}
                    </td>
                    <td className="pe-4 text-end">
                      <div className="d-flex justify-content-end gap-2">
                        <button className="btn btn-sm btn-outline-primary border-0 bg-primary-subtle rounded-3" title="Edit">
                          <MdEdit size={18} />
                        </button>
                        <button className="btn btn-sm btn-outline-danger border-0 bg-danger-subtle rounded-3" title="Delete">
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

      {/* FOOTER INFO */}
      <div className="mt-4 p-3 bg-white rounded-3 shadow-sm border-start border-4 border-primary">
        <div className="d-flex align-items-center gap-2 text-muted small">
          <strong>Pro Tip:</strong> Only "Passed" goods will reflect in your main Inventory Stock.
        </div>
      </div>
    </div>
  );
}