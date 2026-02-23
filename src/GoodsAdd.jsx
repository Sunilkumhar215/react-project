import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  MdArrowBack, MdLocalShipping, MdBusiness, MdInventory2, 
  MdFactCheck, MdCalendarToday, MdAddCircle 
} from "react-icons/md";

export default function GoodsAdd() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    select: "",
    vendor: "",
    item: "",
    receivedQty: "",
    inspectStatus: "",
    grDate: ""
  });

  const [error, setError] = useState({});

  const validate = () => {
    let newError = {};
    if (!formData.select) newError.select = "Purchase order link is required";
    if (!formData.vendor) newError.vendor = "Vendor name is required";
    if (!formData.item) newError.item = "Item details required";
    if (!formData.receivedQty) newError.receivedQty = "Enter quantity received";
    if (!formData.inspectStatus) newError.inspectStatus = "Select quality status";
    if (!formData.grDate) newError.grDate = "Select receiving date";
    
    setError(newError);
    return Object.keys(newError).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (!!error[e.target.name]) setError({ ...error, [e.target.name]: null });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Goods Received:", formData);
      alert("Goods Receipt Note (GRN) Generated!");
      navigate(-1);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          
          {/* Header */}
          <div className="d-flex align-items-center mb-4 px-2">
            <button className="btn btn-white rounded-circle shadow-sm p-2 border-0 me-3" onClick={() => navigate(-1)}>
              <MdArrowBack size={24} />
            </button>
            <div>
              <h3 className="fw-bold text-dark mb-0">Goods Receipt Entry</h3>
              <p className="text-muted small mb-0">Confirm received inventory and quality check status.</p>
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white p-4 p-md-5 rounded-5 shadow-sm border-0">
            <form onSubmit={handleSubmit}>
              <div className="row g-4">
                
                {/* Linked PO */}
                <div className="col-md-6">
                  <div className="form-floating">
                    <select 
                      name="select"
                      className={`form-select border-0 bg-light rounded-4 px-4 ${error.select ? 'is-invalid' : ''}`}
                      id="poSelect"
                      onChange={handleChange}
                    >
                      <option value="">Link Purchase Order</option>
                      <option>PO-8821 (Pharmacy)</option>
                      <option>PO-8825 (Laboratory)</option>
                      <option>PO-8830 (ICU)</option>
                    </select>
                    <label htmlFor="poSelect" className="text-muted d-flex align-items-center gap-2 px-4">
                      <MdLocalShipping className="text-primary" /> Purchase Order
                    </label>
                  </div>
                  {error.select && <small className="text-danger ms-3 mt-1">{error.select}</small>}
                </div>

                {/* Vendor Name */}
                <div className="col-md-6">
                  <div className="form-floating">
                    <input
                      type="text"
                      name="vendor"
                      className={`form-control border-0 bg-light rounded-4 px-4 ${error.vendor ? 'is-invalid' : ''}`}
                      id="vendorInput"
                      placeholder="Vendor"
                      onChange={handleChange}
                    />
                    <label htmlFor="vendorInput" className="text-muted d-flex align-items-center gap-2 px-4">
                      <MdBusiness className="text-primary" /> Vendor Name
                    </label>
                  </div>
                  {error.vendor && <small className="text-danger ms-3 mt-1">{error.vendor}</small>}
                </div>

                {/* Item Details */}
                <div className="col-12">
                  <div className="form-floating">
                    <input
                      type="text"
                      name="item"
                      className={`form-control border-0 bg-light rounded-4 px-4 ${error.item ? 'is-invalid' : ''}`}
                      id="itemInput"
                      placeholder="Item"
                      onChange={handleChange}
                    />
                    <label htmlFor="itemInput" className="text-muted d-flex align-items-center gap-2 px-4">
                      <MdInventory2 className="text-primary" /> Item Description
                    </label>
                  </div>
                  {error.item && <small className="text-danger ms-3 mt-1">{error.item}</small>}
                </div>

                {/* Received Quantity */}
                <div className="col-md-4">
                  <div className="form-floating">
                    <input
                      type="number"
                      name="receivedQty"
                      className={`form-control border-0 bg-light rounded-4 px-4 ${error.receivedQty ? 'is-invalid' : ''}`}
                      id="qtyInput"
                      placeholder="100"
                      onChange={handleChange}
                    />
                    <label htmlFor="qtyInput" className="text-muted d-flex align-items-center gap-2 px-4">
                      <MdAddCircle className="text-primary" /> Received Qty
                    </label>
                  </div>
                  {error.receivedQty && <small className="text-danger ms-3 mt-1">{error.receivedQty}</small>}
                </div>

                {/* Inspect Status Dropdown */}
                <div className="col-md-4">
                  <div className="form-floating">
                    <select 
                      name="inspectStatus"
                      className={`form-select border-0 bg-light rounded-4 px-4 ${error.inspectStatus ? 'is-invalid' : ''}`}
                      id="statusSelect"
                      onChange={handleChange}
                    >
                      <option value="">Select Status</option>
                      <option value="Passed">✅ Passed</option>
                      <option value="Pending">⏳ Pending</option>
                      <option value="Rejected">❌ Rejected</option>
                    </select>
                    <label htmlFor="statusSelect" className="text-muted d-flex align-items-center gap-2 px-4">
                      <MdFactCheck className="text-primary" /> Quality Check
                    </label>
                  </div>
                  {error.inspectStatus && <small className="text-danger ms-3 mt-1">{error.inspectStatus}</small>}
                </div>

                {/* GR Date */}
                <div className="col-md-4">
                  <div className="form-floating">
                    <input
                      type="date"
                      name="grDate"
                      className={`form-control border-0 bg-light rounded-4 px-4 ${error.grDate ? 'is-invalid' : ''}`}
                      id="dateInput"
                      onChange={handleChange}
                    />
                    <label htmlFor="dateInput" className="text-muted d-flex align-items-center gap-2 px-4">
                      <MdCalendarToday className="text-primary" /> Delivery Date
                    </label>
                  </div>
                  {error.grDate && <small className="text-danger ms-3 mt-1">{error.grDate}</small>}
                </div>

                {/* Submit Actions */}
                <div className="col-12 mt-5 text-end">
                  <button type="button" className="btn btn-light px-4 py-3 fw-bold rounded-4 me-3 border-0" onClick={() => navigate(-1)}>
                    Discard
                  </button>
                  <button type="submit" className="btn btn-success px-5 py-3 fw-bold rounded-4 shadow d-inline-flex align-items-center gap-2 border-0">
                    Generate GRN & Update Stock
                  </button>
                </div>

              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}