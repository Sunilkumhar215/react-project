import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdPerson, MdEmail, MdAlternateEmail, MdArrowBack, MdCheck } from "react-icons/md";

export default function AddUser({ setUsers }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", username: "", email: "" });
  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    let err = {};
    if (!formData.name) err.name = "Name is required";
    if (!formData.username) err.username = "Username is required";
    if (!formData.email) err.email = "Email is required";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    // API Call logic
    setIsSuccess(true);
    setTimeout(() => {
        alert("User Integrated Successfully!");
        navigate("/overview");
    }, 1000);
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          
          {/* Top Header with Back Button */}
          <div className="d-flex align-items-center justify-content-between mb-4">
            <button className="btn btn-light rounded-circle p-2 shadow-sm" onClick={() => navigate(-1)}>
              <MdArrowBack size={24} />
            </button>
            <h4 className="fw-bold mb-0 text-dark">Account Configuration</h4>
            <div style={{ width: "40px" }}></div> {/* Balance Spacer */}
          </div>

          <div className="bg-white p-5 rounded-5 shadow-sm border">
            <form onSubmit={handleAdd}>
              <div className="row g-4">
                
                {/* Full Name */}
                <div className="col-md-6">
                  <div className="form-floating mb-1">
                    <input
                      type="text"
                      className={`form-control border-0 bg-light rounded-3 ${errors.name ? 'is-invalid' : ''}`}
                      id="nameInput"
                      placeholder="Sunil Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                    <label htmlFor="nameInput" className="text-muted d-flex align-items-center gap-2">
                        <MdPerson /> Full Name
                    </label>
                  </div>
                  {errors.name && <small className="text-danger ms-2">{errors.name}</small>}
                </div>

                {/* Username */}
                <div className="col-md-6">
                  <div className="form-floating mb-1">
                    <input
                      type="text"
                      className={`form-control border-0 bg-light rounded-3 ${errors.username ? 'is-invalid' : ''}`}
                      id="userInput"
                      placeholder="sunil99"
                      value={formData.username}
                      onChange={(e) => setFormData({...formData, username: e.target.value})}
                    />
                    <label htmlFor="userInput" className="text-muted d-flex align-items-center gap-2">
                        <MdAlternateEmail /> Unique Username
                    </label>
                  </div>
                  {errors.username && <small className="text-danger ms-2">{errors.username}</small>}
                </div>

                {/* Email Address */}
                <div className="col-12">
                  <div className="form-floating mb-1">
                    <input
                      type="email"
                      className={`form-control border-0 bg-light rounded-3 ${errors.email ? 'is-invalid' : ''}`}
                      id="emailInput"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                    <label htmlFor="emailInput" className="text-muted d-flex align-items-center gap-2">
                        <MdEmail /> Business Email Address
                    </label>
                  </div>
                  {errors.email && <small className="text-danger ms-2">{errors.email}</small>}
                </div>

                {/* Action Buttons */}
                <div className="col-12 mt-5">
                  <div className="d-flex gap-3 justify-content-end">
                    <button type="button" className="btn btn-light px-5 py-3 fw-semibold rounded-3 text-muted" onClick={() => navigate(-1)}>
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-dark px-5 py-3 fw-semibold rounded-3 d-flex align-items-center gap-2 shadow">
                      {isSuccess ? <MdCheck size={20} /> : null} 
                      {isSuccess ? "Saved" : "Save User Details"}
                    </button>
                  </div>
                </div>

              </div>
            </form>
          </div>

          {/* Helper Note */}
          <div className="mt-4 text-center">
             <p className="text-muted small">
                <MdCheck className="text-success" /> All users added will be automatically assigned to the 'General' department.
             </p>
          </div>

        </div>
      </div>
    </div>
  );
}