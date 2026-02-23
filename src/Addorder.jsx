import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  MdArrowBack, MdStore, MdBadge, MdShoppingCart, 
  MdNumbers, MdPayments, MdCalendarMonth, MdReceiptLong 
} from "react-icons/md";

export default function AddOrder() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    select: "",
    vendorId: "",
    itemId: "",
    quantity: "",
    rate: "",
    poDate: ""
  });

  const [error, setError] = useState({});

  const validate = () => {
    let newError = {};
    if (!formData.select) newError.select = "Purchase category is required";
    if (!formData.vendorId) newError.vendorId = "Vendor selection is required";
    if (!formData.itemId) newError.itemId = "Item ID is required";
    if (!formData.quantity) newError.quantity = "Enter quantity";
    if (!formData.rate) newError.rate = "Enter unit rate";
    if (!formData.poDate) newError.poDate = "Select PO date";
    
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
      console.log("Generating PO:", formData);
      alert("Purchase Order Created Successfully!");
      navigate(-1);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-11">
          
          {/* Header */}
          <div className="d-flex align-items-center justify-content-between mb-4 px-2">
            <div className="d-flex align-items-center">
              <button className="btn btn-white rounded-circle shadow-sm p-2 border-0 me-3" onClick={() => navigate(-1)}>
                <MdArrowBack size={24} />
              </button>
              <div>
                <h3 className="fw-bold text-dark mb-0">Generate Purchase Order</h3>
                <p className="text-muted small mb-0">Official document for procurement and billing.</p>
              </div>
            </div>
            <MdReceiptLong size={40} className="text-primary opacity-25 d-none d-md-block" />
          </div>

          {/* Form Card */}
          <div className="bg-white p-4 p-md-5 rounded-5 shadow-sm border-0">
            <form onSubmit={handleSubmit}>
              <div className="row g-4">
                
                {/* Purchase Category */}
                <div className="col-md-6">
                  <div className="form-floating">
                    <select 
                      name="select"
                      className={`form-select border-0 bg-light rounded-4 px-4 ${error.select ? 'is-invalid' : ''}`}
                      id="orderCat"
                      value={formData.select}
                      onChange={handleChange}
                    >
                      <option value="">Select Category</option>
                      <option>Pharmacy</option>
                      <option>Laboratory</option>
                      <option>ICU</option>
                    </select>
                    <label htmlFor="orderCat" className="text-muted d-flex align-items-center gap-2 px-4">
                      <MdStore className="text-primary" /> Purchase Department
                    </label>
                  </div>
                  {error.select && <small className="text-danger ms-3 mt-1">{error.select}</small>}
                </div>

                {/* Vendor ID */}
                <div className="col-md-6">
                  <div className="form-floating">
                    <input
                      type="text"
                      name="vendorId"
                      className={`form-control border-0 bg-light rounded-4 px-4 ${error.vendorId ? 'is-invalid' : ''}`}
                      id="vendorInput"
                      placeholder="VND-001"
                      onChange={handleChange}
                    />
                    <label htmlFor="vendorInput" className="text-muted d-flex align-items-center gap-2 px-4">
                      <MdBadge className="text-primary" /> Vendor ID / Name
                    </label>
                  </div>
                  {error.vendorId && <small className="text-danger ms-3 mt-1">{error.vendorId}</small>}
                </div>

                {/* Item ID */}
                <div className="col-md-12">
                  <div className="form-floating">
                    <input
                      type="text"
                      name="itemId"
                      className={`form-control border-0 bg-light rounded-4 px-4 ${error.itemId ? 'is-invalid' : ''}`}
                      id="itemInput"
                      placeholder="Item Name"
                      onChange={handleChange}
                    />
                    <label htmlFor="itemInput" className="text-muted d-flex align-items-center gap-2 px-4">
                      <MdShoppingCart className="text-primary" /> Item Details (ID or Description)
                    </label>
                  </div>
                  {error.itemId && <small className="text-danger ms-3 mt-1">{error.itemId}</small>}
                </div>

                {/* Quantity & Rate - In one row */}
                <div className="col-md-4">
                  <div className="form-floating">
                    <input
                      type="number"
                      name="quantity"
                      className={`form-control border-0 bg-light rounded-4 px-4 ${error.quantity ? 'is-invalid' : ''}`}
                      id="qtyInput"
                      placeholder="10"
                      onChange={handleChange}
                    />
                    <label htmlFor="qtyInput" className="text-muted d-flex align-items-center gap-2 px-4">
                      <MdNumbers className="text-primary" /> Quantity
                    </label>
                  </div>
                  {error.quantity && <small className="text-danger ms-3 mt-1">{error.quantity}</small>}
                </div>

                <div className="col-md-4">
                  <div className="form-floating">
                    <input
                      type="number"
                      name="rate"
                      className={`form-control border-0 bg-light rounded-4 px-4 ${error.rate ? 'is-invalid' : ''}`}
                      id="rateInput"
                      placeholder="500"
                      onChange={handleChange}
                    />
                    <label htmlFor="rateInput" className="text-muted d-flex align-items-center gap-2 px-4">
                      <MdPayments className="text-primary" /> Unit Rate (₹)
                    </label>
                  </div>
                  {error.rate && <small className="text-danger ms-3 mt-1">{error.rate}</small>}
                </div>

                {/* PO Date */}
                <div className="col-md-4">
                  <div className="form-floating">
                    <input
                      type="date"
                      name="poDate"
                      className={`form-control border-0 bg-light rounded-4 px-4 ${error.poDate ? 'is-invalid' : ''}`}
                      id="dateInput"
                      onChange={handleChange}
                    />
                    <label htmlFor="dateInput" className="text-muted d-flex align-items-center gap-2 px-4">
                      <MdCalendarMonth className="text-primary" /> PO Issued Date
                    </label>
                  </div>
                  {error.poDate && <small className="text-danger ms-3 mt-1">{error.poDate}</small>}
                </div>

                {/* Total Summary Mockup */}
                <div className="col-12">
                   <div className="p-3 bg-light rounded-4 d-flex justify-content-between align-items-center mt-3">
                      <span className="text-muted fw-semibold ps-2">Estimated Total:</span>
                      <h4 className="fw-bold text-dark mb-0 pe-2">
                        ₹{(formData.quantity * formData.rate).toLocaleString() || '0'}
                      </h4>
                   </div>
                </div>

                {/* Form Buttons */}
                <div className="col-12 mt-5 text-end">
                  <button type="button" className="btn btn-light px-4 py-3 fw-bold rounded-4 me-3 border-0" onClick={() => navigate(-1)}>
                    Discard
                  </button>
                  <button type="submit" className="btn btn-primary px-5 py-3 fw-bold rounded-4 shadow d-inline-flex align-items-center gap-2 border-0" style={{ backgroundColor: "#2D31FA" }}>
                    Confirm & Generate PO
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