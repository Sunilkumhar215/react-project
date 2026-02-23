import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  MdArrowBack, MdOutlineCategory, MdShoppingCart, 
  MdNumbers, MdAssignment, MdCalendarToday, MdSend 
} from "react-icons/md";

export default function PurchaseAdd() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    select: "",
    item: "",
    quantity: "",
    purpose: "",
    prDate: ""
  });

  const [error, seterror] = useState({});

  const validate = () => {
    let newError = {};
    if (!formData.select) newError.select = "Department is required";
    if (!formData.item) newError.item = "Item name is required";
    if (!formData.quantity) newError.quantity = "Qty is required";
    if (!formData.purpose) newError.purpose = "Purpose is required";
    if (!formData.prDate) newError.prDate = "Date is required";
    
    seterror(newError);
    return Object.keys(newError).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Submitting Requisition:", formData);
      alert("Requisition Sent for Approval!");
      navigate(-1);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (!!error[e.target.name]) seterror({ ...error, [e.target.name]: null });
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          
          {/* Header Section */}
          <div className="d-flex align-items-center mb-4">
            <button className="btn btn-white rounded-circle shadow-sm p-2 border-0 me-3" onClick={() => navigate(-1)}>
              <MdArrowBack size={24} />
            </button>
            <div>
              <h3 className="fw-bold text-dark mb-0">Purchase Requisition</h3>
              <p className="text-muted small">Create a new internal purchase request for approval.</p>
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white p-4 p-md-5 rounded-5 shadow-sm border-0">
            <form onSubmit={handleSubmit}>
              <div className="row g-4">
                
                {/* Department Select */}
                <div className="col-md-6">
                  <div className="form-floating">
                    <select 
                      className={`form-select border-0 bg-light rounded-4 px-4 ${error.select ? 'is-invalid' : ''}`}
                      id="selectDept"
                      name="select"
                      value={formData.select}
                      onChange={handleChange}
                    >
                      <option value="">Choose...</option>
                      <option>Pharmacy</option>
                      <option>Laboratory</option>
                      <option>ICU</option>
                    </select>
                    <label htmlFor="selectDept" className="text-muted d-flex align-items-center gap-2 px-4">
                      <MdOutlineCategory className="text-primary" /> Select Department
                    </label>
                  </div>
                  {error.select && <div className="text-danger small mt-1 ms-3">{error.select}</div>}
                </div>

                {/* Item Input */}
                <div className="col-md-6">
                  <div className="form-floating">
                    <input
                      type="text"
                      name="item"
                      className={`form-control border-0 bg-light rounded-4 px-4 ${error.item ? 'is-invalid' : ''}`}
                      id="itemInput"
                      placeholder="Printer Toner"
                      onChange={handleChange}
                    />
                    <label htmlFor="itemInput" className="text-muted d-flex align-items-center gap-2 px-4">
                      <MdShoppingCart className="text-primary" /> Item Name
                    </label>
                  </div>
                  {error.item && <div className="text-danger small mt-1 ms-3">{error.item}</div>}
                </div>

                {/* Quantity */}
                <div className="col-md-6">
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
                  {error.quantity && <div className="text-danger small mt-1 ms-3">{error.quantity}</div>}
                </div>

                {/* PR Date */}
                <div className="col-md-6">
                  <div className="form-floating">
                    <input
                      type="date"
                      name="prDate"
                      className={`form-control border-0 bg-light rounded-4 px-4 ${error.prDate ? 'is-invalid' : ''}`}
                      id="dateInput"
                      onChange={handleChange}
                    />
                    <label htmlFor="dateInput" className="text-muted d-flex align-items-center gap-2 px-4">
                      <MdCalendarToday className="text-primary" /> Requisition Date
                    </label>
                  </div>
                  {error.prDate && <div className="text-danger small mt-1 ms-3">{error.prDate}</div>}
                </div>

                {/* Purpose - Full Width */}
                <div className="col-12">
                  <div className="form-floating">
                    <textarea
                      name="purpose"
                      className={`form-control border-0 bg-light rounded-4 px-4 ${error.purpose ? 'is-invalid' : ''}`}
                      id="purposeInput"
                      placeholder="Need for new department"
                      style={{ height: "120px" }}
                      onChange={handleChange}
                    ></textarea>
                    <label htmlFor="purposeInput" className="text-muted d-flex align-items-center gap-2 px-4">
                      <MdAssignment className="text-primary" /> Purpose / Justification
                    </label>
                  </div>
                  {error.purpose && <div className="text-danger small mt-1 ms-3">{error.purpose}</div>}
                </div>

                {/* Action Buttons */}
                <div className="col-12 mt-4 text-end">
                  <button type="button" className="btn btn-light px-4 py-3 fw-bold rounded-4 me-2 border-0" onClick={() => navigate(-1)}>
                    Discard
                  </button>
                  <button type="submit" className="btn btn-dark px-5 py-3 fw-bold rounded-4 shadow-sm d-inline-flex align-items-center gap-2">
                    Submit Request <MdSend />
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