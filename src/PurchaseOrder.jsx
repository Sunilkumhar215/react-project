import React from "react";
import { useNavigate } from "react-router-dom";
import { MdAdd, MdEdit, MdDelete, MdShoppingBag, MdPrint } from "react-icons/md";

export default function PurchaseOrder() {
  const navigate = useNavigate();

  // ERP Demo Data
  const orders = [
    { id: 1, poNo: "PO-2026-001", vendor: "Reliance Digital", item: "Keyboard & Mouse", qty: 25, rate: "₹1,200", date: "2026-02-21", status: "Sent" },
    { id: 2, poNo: "PO-2026-002", vendor: "Gkon Pvt Ltd", item: "Server Rack", qty: 1, rate: "₹45,000", date: "2026-02-23", status: "Pending" },
  ];

  return (
    <div className="container-fluid">
      {/* --- HEADER SECTION --- */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-1">Purchase Order</h2>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0 small">
              <li className="breadcrumb-item text-muted">Purchase</li>
              <li className="breadcrumb-item active text-primary fw-semibold">Orders List</li>
            </ol>
          </nav>
        </div>

        <button
          className="btn btn-success d-flex align-items-center gap-2 px-4 py-2 shadow-sm fw-bold border-0 mt-3 mt-md-0"
          style={{ borderRadius: "10px" }}
          onClick={() => navigate("/Addorder")}
        >
          <MdAdd size={22} /> New Purchase Order
        </button>
      </div>

      {/* --- DATA TABLE CARD --- */}
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="bg-light text-secondary border-bottom">
                <tr>
                  <th className="ps-4 py-3 small fw-bold text-uppercase">S.R</th>
                  <th className="py-3 small fw-bold text-uppercase">PO Number</th>
                  <th className="py-3 small fw-bold text-uppercase">Vendor</th>
                  <th className="py-3 small fw-bold text-uppercase">Item</th>
                  <th className="py-3 small fw-bold text-uppercase text-center">Qty</th>
                  <th className="py-3 small fw-bold text-uppercase">Rate</th>
                  <th className="py-3 small fw-bold text-uppercase text-center">PO Date</th>
                  <th className="py-3 small fw-bold text-uppercase text-center">Status</th>
                  <th className="pe-4 py-3 small fw-bold text-uppercase text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, index) => (
                  <tr key={order.id}>
                    <td className="ps-4 text-muted small">{index + 1}</td>
                    <td>
                      <span className="text-primary fw-bold">{order.poNo}</span>
                    </td>
                    <td>
                      <div className="fw-semibold text-dark">{order.vendor}</div>
                    </td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <MdShoppingBag className="text-secondary opacity-50" />
                        <span>{order.item}</span>
                      </div>
                    </td>
                    <td className="text-center">
                      <span className="badge bg-light text-dark border px-2 py-1">{order.qty}</span>
                    </td>
                    <td className="fw-bold text-dark">{order.rate}</td>
                    <td className="text-center small text-muted">{order.date}</td>
                    <td className="text-center">
                      <span className={`badge rounded-pill px-3 py-2 ${
                        order.status === "Sent" ? "bg-info-subtle text-info" : "bg-warning-subtle text-warning"
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="pe-4 text-end">
                      <div className="d-flex justify-content-end gap-2">
                        <button className="btn btn-sm btn-outline-primary border-0" title="Edit">
                          <MdEdit size={18} />
                        </button>
                        <button className="btn btn-sm btn-outline-dark border-0" title="Print PO">
                          <MdPrint size={18} />
                        </button>
                        <button className="btn btn-sm btn-outline-danger border-0" title="Delete">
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

      {/* Footer Info */}
      <div className="mt-3 text-end px-2">
        <p className="small text-muted">Total Active Orders: <span className="fw-bold text-dark">{orders.length}</span></p>
      </div>
    </div>
  );
}