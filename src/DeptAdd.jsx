import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdCorporateFare, MdPerson, MdArrowBack, MdCheckCircle, MdErrorOutline } from "react-icons/md";

export default function AddDepartment() {
  const navigate = useNavigate();
  const [deptData, setDeptData] = useState({ name: "", head: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    let err = {};
    if (!deptData.name) err.name = "Department name is required";
    else if (deptData.name.length < 3) err.name = "Minimum 3 characters needed";
    
    if (!deptData.head) err.head = "Department Head name is required";
    else if (deptData.head.length < 5) err.head = "Minimum 5 characters needed";
    
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(deptData),
      });

      if (response.ok) {
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          navigate(-1); // Automatically go back after success
        }, 2000);
      }
    } catch (err) {
      console.error("API Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8 col-xl-7">
          
          {/* Header & Back Action */}
          <div className="d-flex align-items-center mb-4">
            <button 
              className="btn btn-white rounded-circle shadow-sm p-2 border-0 me-3" 
              onClick={() => navigate(-1)}
            >
              <MdArrowBack size={24} />
            </button>
            <h3 className="fw-bold text-dark mb-0">Create Department</h3>
          </div>

          {/* Main Form Card */}
          <div className="bg-white p-4 p-md-5 rounded-5 shadow-sm border-0 position-relative">
            
            {/* Success Overlay */}
            {success && (
              <div className="position-absolute top-0 start-0 w-100 h-100 bg-white rounded-5 d-flex flex-column align-items-center justify-content-center z-3 animate__animated animate__fadeIn">
                <MdCheckCircle className="text-success mb-2" size={80} />
                <h4 className="fw-bold">Department Added!</h4>
                <p className="text-muted small">Syncing with your ERP dashboard...</p>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="row g-4">
                
                {/* Department Name Field */}
                <div className="col-12">
                  <div className={`form-floating ${errors.name ? 'is-invalid' : ''}`}>
                    <input
                      type="text"
                      className={`form-control border-0 bg-light rounded-4 px-4 ${errors.name ? 'is-invalid' : ''}`}
                      id="deptName"
                      placeholder="IT Department"
                      value={deptData.name}
                      onChange={(e) => setDeptData({...deptData, name: e.target.value})}
                    />
                    <label htmlFor="deptName" className="text-muted d-flex align-items-center gap-2 px-4">
                      <MdCorporateFare className="text-primary" /> Department Name
                    </label>
                  </div>
                  {errors.name && (
                    <div className="text-danger small mt-2 ms-3 d-flex align-items-center gap-1">
                      <MdErrorOutline /> {errors.name}
                    </div>
                  )}
                </div>

                {/* Department Head Field */}
                <div className="col-12">
                  <div className={`form-floating ${errors.head ? 'is-invalid' : ''}`}>
                    <input
                      type="text"
                      className={`form-control border-0 bg-light rounded-4 px-4 ${errors.head ? 'is-invalid' : ''}`}
                      id="deptHead"
                      placeholder="John Doe"
                      value={deptData.head}
                      onChange={(e) => setDeptData({...deptData, head: e.target.value})}
                    />
                    <label htmlFor="deptHead" className="text-muted d-flex align-items-center gap-2 px-4">
                      <MdPerson className="text-primary" /> Assigned Dept. Head
                    </label>
                  </div>
                  {errors.head && (
                    <div className="text-danger small mt-2 ms-3 d-flex align-items-center gap-1">
                      <MdErrorOutline /> {errors.head}
                    </div>
                  )}
                </div>

                {/* Form Actions */}
                <div className="col-12 mt-5">
                  <div className="d-flex gap-3">
                    <button 
                      type="button" 
                      className="btn btn-light w-50 py-3 fw-bold rounded-4 border-0"
                      onClick={() => navigate(-1)}
                    >
                      Discard
                    </button>
                    <button 
                      type="submit" 
                      className="btn btn-dark w-50 py-3 fw-bold rounded-4 shadow-sm d-flex align-items-center justify-content-center gap-2"
                      disabled={loading}
                    >
                      {loading ? (
                        <span className="spinner-border spinner-border-sm"></span>
                      ) : (
                        "Save Department"
                      )}
                    </button>
                  </div>
                </div>

              </div>
            </form>
          </div>

          {/* Bottom Help Text */}
          <p className="text-center text-muted mt-4 small">
            Tip: Heads will receive an email invitation to manage their new department dashboard.
          </p>

        </div>
      </div>
    </div>
  );
}