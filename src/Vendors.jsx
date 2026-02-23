import React from "react";
import { useNavigate } from "react-router-dom";
import { 
  MdBusiness, MdAdd, MdEdit, MdDelete, 
  MdPhone, MdLocationOn, MdEmail 
} from "react-icons/md";

export default function Vendors() {
  const navigate = useNavigate();

  // Vendor Directory Data
  const vendorData = [
    { 
      id: 1, 
      name: "Gkon Technologies", 
      contact: "+91 9876543210", 
      email: "info@gkon.com",
      address: "Industrial Area, Phase 7, Mohali" 
    },
    { 
      id: 2, 
      name: "Reliance Electricals", 
      contact: "+91 9988776655", 
      email: "sales@reliance.com",
      address: "Nariman Point, Mumbai, MH" 
    },
  ];

  return (
    <div className="container-fluid px-4">
      {/* --- HEADER SECTION --- */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-1">Vendor Directory</h2>
          <p className="text-muted small mb-0">Manage your suppliers and their contact details.</p>
        </div>

        <button
          className="btn btn-primary d-flex align-items-center gap-2 px-4 py-2 shadow-sm fw-bold border-0 mt-3 mt-md-0"
          style={{ borderRadius: "10px", backgroundColor: "#0d6efd" }}
          onClick={() => navigate("/VendorAdd")}
        >
          <MdAdd size={22} /> Add New Vendor
        </button>
      </div>

      {/* --- VENDORS TABLE CARD --- */}
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="bg-light border-bottom">
                <tr>
                  <th className="ps-4 py-3 text-secondary small fw-bold text-uppercase" style={{ width: "80px" }}>S.R</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase">Vendor Details</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase">Contact Info</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase">Office Address</th>
                  <th className="pe-4 py-3 text-secondary small fw-bold text-uppercase text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {vendorData.map((vendor, index) => (
                  <tr key={vendor.id}>
                    <td className="ps-4 text-muted small">{index + 1}</td>
                    <td>
                      <div className="d-flex align-items-center gap-3">
                        <div className="p-2 bg-primary bg-opacity-10 rounded-3 text-primary">
                          <MdBusiness size={24} />
                        </div>
                        <div>
                          <div className="fw-bold text-dark">{vendor.name}</div>
                          <small className="text-muted">ID: VND-00{vendor.id}</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="d-flex flex-column gap-1">
                        <div className="small d-flex align-items-center gap-2">
                          <MdPhone className="text-success" size={14} /> {vendor.contact}
                        </div>
                        <div className="small d-flex align-items-center gap-2 text-muted">
                          <MdEmail className="text-primary" size={14} /> {vendor.email}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="small text-muted d-flex align-items-start gap-2" style={{ maxWidth: "250px" }}>
                        <MdLocationOn className="text-danger mt-1" size={16} />
                        <span>{vendor.address}</span>
                      </div>
                    </td>
                    <td className="pe-4 text-end">
                      <div className="d-flex justify-content-end gap-2">
                        <button className="btn btn-outline-secondary btn-sm border shadow-sm px-3">
                          <MdEdit size={16} /> Edit
                        </button>
                        <button className="btn btn-outline-danger btn-sm border shadow-sm">
                          <MdDelete size={16} />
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
      {vendorData.length === 0 && (
        <div className="text-center py-5">
          <MdBusiness size={50} className="text-light mb-3" />
          <h5 className="text-muted">No vendors registered yet.</h5>
        </div>
      )}
    </div>
  );
}