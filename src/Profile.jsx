import React from "react";
import { 
  MdVerified, MdEmail, MdPhone, MdLocationOn, 
  MdWork, MdSchool, MdEdit, MdSettings, MdCloudUpload
} from "react-icons/md";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Profile() {
  return (
    <div className="container-fluid py-5 bg-light" style={{ minHeight: "100vh" }}>
      <div className="container">
        <div className="row g-4">
          
          {/* LEFT COLUMN: Profile Summary */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm rounded-5 overflow-hidden">
              <div className="p-5 text-center bg-white">
                <div className="position-relative d-inline-block mb-4">
                  <img
                    src="./img/011.jpg"
                    alt="Sunil"
                    className="rounded-circle shadow-lg border border-4 border-white"
                    style={{ width: "160px", height: "160px", objectFit: "cover" }}
                  />
                  <span className="position-absolute bottom-0 end-0 bg-primary p-2 rounded-circle border border-4 border-white shadow">
                    <MdCloudUpload className="text-white" size={20} />
                  </span>
                </div>
                
                <h3 className="fw-bold mb-1">Sunil Prajapat <MdVerified className="text-primary" size={22} /></h3>
                <p className="text-muted fw-medium mb-4">Senior MERN Developer</p>
                
                <div className="d-flex justify-content-center gap-2 mb-4">
                  <button className="btn btn-dark rounded-pill px-4 py-2 fw-bold">Follow</button>
                  <button className="btn btn-outline-secondary rounded-pill px-4 py-2 fw-bold">Message</button>
                </div>

                <hr className="my-4 opacity-25" />

                <div className="text-start">
                  <h6 className="fw-bold mb-3">Contact Information</h6>
                  <div className="d-flex align-items-center gap-3 mb-3 text-secondary small">
                    <MdEmail size={20} className="text-primary" /> sunil.prajapat@dev.com
                  </div>
                  <div className="d-flex align-items-center gap-3 mb-3 text-secondary small">
                    <MdPhone size={20} className="text-primary" /> +91 98765 43210
                  </div>
                  <div className="d-flex align-items-center gap-3 mb-3 text-secondary small">
                    <MdLocationOn size={20} className="text-primary" /> Rajasthan, India
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Stats & Details */}
          <div className="col-lg-8">
            
            {/* Top Stat Cards */}
            <div className="row g-3 mb-4">
              {[
                { label: "Projects Done", count: "42", color: "primary" },
                { label: "Experience", count: "3+ Years", color: "success" },
                { label: "Client Rating", count: "4.9/5", color: "warning" }
              ].map((stat, i) => (
                <div className="col-md-4" key={i}>
                  <div className="card border-0 shadow-sm rounded-4 p-4 text-center bg-white border-bottom border-4 border-primary">
                    <small className="text-muted fw-bold text-uppercase" style={{ letterSpacing: "1px" }}>{stat.label}</small>
                    <h3 className="fw-bold mb-0 mt-2">{stat.count}</h3>
                  </div>
                </div>
              ))}
            </div>

            {/* About & Skills Tabs */}
            <div className="card border-0 shadow-sm rounded-5 p-4 p-md-5 bg-white mb-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-bold mb-0">Professional Overview</h4>
                <button className="btn btn-light rounded-circle"><MdEdit /></button>
              </div>
              
              <p className="text-secondary leading-relaxed mb-4">
                Experienced MERN Stack Developer with a strong foundation in building robust, scalable 
                enterprise applications. Expertise in React 19, Node.js, and Cloud Architectures. 
                Focusing on delivering high-quality UI/UX with clean, maintainable code.
              </p>

              <h6 className="fw-bold mb-3">Core Expertise</h6>
              <div className="d-flex flex-wrap gap-2 mb-5">
                {["System Design", "Microservices", "React Framework", "NoSQL DB", "UI/UX Architecture"].map(skill => (
                  <span className="badge bg-light text-dark border px-3 py-2 rounded-pill fw-medium" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>

              {/* Experience Timeline Mini */}
              <h6 className="fw-bold mb-3">Recent Activity</h6>
              <div className="border-start border-2 border-primary ps-4 position-relative mb-4">
                <div className="mb-3">
                  <div className="fw-bold small">Lead Developer - ERP System</div>
                  <div className="text-muted extra-small">Jan 2026 - Present</div>
                </div>
                <div>
                  <div className="fw-bold small">Freelance Fullstack Project</div>
                  <div className="text-muted extra-small">Oct 2025 - Dec 2025</div>
                </div>
              </div>
            </div>

            {/* Settings & Socials */}
            <div className="d-flex justify-content-between align-items-center bg-white p-4 rounded-5 shadow-sm">
              <div className="d-flex gap-3">
                <FaGithub size={24} className="text-dark cursor-pointer" />
                <FaLinkedin size={24} className="text-primary cursor-pointer" />
                <FaTwitter size={24} className="text-info cursor-pointer" />
              </div>
              <button className="btn btn-outline-dark rounded-pill px-4 d-flex align-items-center gap-2 border-2 fw-bold">
                <MdSettings /> Account Settings
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}