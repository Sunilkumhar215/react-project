import React from "react";
import { 
  MdInventory, MdAdd, MdEdit, MdDelete, 
  MdWarning, MdAnalytics, MdHistory 
} from "react-icons/md";

export default function Inventory() {
  // Demo Data for Inventory Management
  const inventoryData = [
    { id: 1, name: "Power Adapter 12V", category: "Electronics", stock: 15, reorder: 20, expiry: "2027-12-01" },
    { id: 2, name: "Industrial Grease", category: "Maintenance", stock: 120, reorder: 50, expiry: "2026-05-15" },
    { id: 3, name: "PVC Pipes 2-inch", category: "Hardware", stock: 5, reorder: 10, expiry: "N/A" },
  ];

  return (
    <div className="container-fluid">
      {/* HEADER SECTION */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-1">Stock Inventory</h2>
          <p className="text-muted small mb-0">Monitor real-time stock levels and reorder alerts.</p>
        </div>
        
        <div className="d-flex gap-2 mt-3 mt-md-0">
          <button className="btn btn-outline-primary d-flex align-items-center gap-2 fw-bold">
            <MdAnalytics size={20} /> Report
          </button>
          <button className="btn btn-success d-flex align-items-center gap-2 fw-bold shadow-sm">
            <MdAdd size={22} /> Add New Item
          </button>
        </div>
      </div>

      {/* QUICK STATS (Optional but recommended for UI balance) */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card border-0 shadow-sm p-3 bg-primary text-white rounded-4">
            <small className="opacity-75">Total Items</small>
            <h4 className="fw-bold mb-0">450</h4>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm p-3 bg-danger text-white rounded-4">
            <small className="opacity-75">Low Stock Alert</small>
            <h4 className="fw-bold mb-0">12 Items</h4>
          </div>
        </div>
      </div>

      {/* INVENTORY TABLE CARD */}
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="bg-light border-bottom">
                <tr>
                  <th className="ps-4 py-3 text-secondary small fw-bold text-uppercase">S.R</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase">Item Name</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase text-center">Category</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase text-center">Stock Qty</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase text-center">Reorder Level</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase">Expiry Date</th>
                  <th className="pe-4 py-3 text-secondary small fw-bold text-uppercase text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {inventoryData.map((item, index) => {
                  const isLowStock = item.stock <= item.reorder;
                  
                  return (
                    <tr key={item.id}>
                      <td className="ps-4 text-muted small">{index + 1}</td>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <div className="p-2 bg-light rounded text-primary">
                            <MdInventory size={18} />
                          </div>
                          <span className="fw-bold text-dark">{item.name}</span>
                        </div>
                      </td>
                      <td className="text-center">
                        <span className="badge bg-light text-primary border">{item.category}</span>
                      </td>
                      <td className="text-center">
                        <span className={`fw-bold fs-6 ${isLowStock ? 'text-danger animate-pulse' : 'text-success'}`}>
                          {item.stock}
                          {isLowStock && <MdWarning className="ms-1" title="Low Stock" />}
                        </span>
                      </td>
                      <td className="text-center text-muted fw-medium">{item.reorder}</td>
                      <td className="small">{item.expiry}</td>
                      <td className="pe-4 text-end">
                        <div className="d-flex justify-content-end gap-1">
                          <button className="btn btn-sm btn-white border text-primary" title="History">
                            <MdHistory size={18} />
                          </button>
                          <button className="btn btn-sm btn-white border text-secondary" title="Edit">
                            <MdEdit size={18} />
                          </button>
                          <button className="btn btn-sm btn-white border text-danger" title="Delete">
                            <MdDelete size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}