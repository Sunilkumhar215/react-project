import React from "react";
import { useNavigate } from "react-router-dom";
import { MdDelete, MdEdit, MdAddBusiness } from "react-icons/md";

export default function Departments() {
  const navigate = useNavigate();

  // Dummy data for structure (Aap ise props ya API se replace kar sakte hain)
  const deptData = [
    { id: 1, name: "IT Department", head: "Sunil Kumar", status: "Active" },
    { id: 2, name: "HR Department", head: "Anjali Sharma", status: "Inactive" },
  ];

  return (
    <div className="container-fluid">
      {/* Header Section */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-1">Departments</h2>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item small">Dashboard</li>
              <li className="breadcrumb-item active small text-primary" aria-current="page">Departments</li>
            </ol>
          </nav>
        </div>

        <button
          className="btn btn-success d-flex align-items-center gap-2 shadow-sm px-4 py-2"
          style={{ borderRadius: "8px" }}
          onClick={() => navigate("/DeptAdd")}
        >
          <MdAddBusiness size={20} />
          <span>Add Department</span>
        </button>
      </div>

      {/* Table Card Section */}
      <div className="card border-0 shadow-sm rounded-3">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="ps-4 py-3 text-secondary small fw-bold text-uppercase">S.R</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase">Dept Name</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase">Dept Head</th>
                  <th className="py-3 text-secondary small fw-bold text-uppercase">Status</th>
                  <th className="pe-4 py-3 text-secondary small fw-bold text-uppercase text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {deptData.map((dept, index) => (
                  <tr key={dept.id}>
                    <td className="ps-4 fw-medium text-muted">{index + 1}</td>
                    <td>
                      <div className="fw-bold text-dark">{dept.name}</div>
                    </td>
                    <td>{dept.head}</td>
                    <td>
                      <span 
                        className={`badge rounded-pill ${
                          dept.status === "Active" 
                          ? "bg-success-subtle text-success" 
                          : "bg-danger-subtle text-danger"
                        }`}
                        style={{ padding: "6px 12px" }}
                      >
                        {dept.status}
                      </span>
                    </td>
                    <td className="pe-4 text-end">
                      <div className="d-flex justify-content-end gap-2">
                        <button className="btn btn-outline-primary btn-sm border-0 bg-light-subtle">
                          <MdEdit size={18} />
                        </button>
                        <button className="btn btn-outline-danger btn-sm border-0 bg-light-subtle">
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
      
      {/* If table is empty */}
      {deptData.length === 0 && (
        <div className="text-center py-5">
           <p className="text-muted">No departments found. Click "Add Department" to create one.</p>
        </div>
      )}
    </div>
  );
}