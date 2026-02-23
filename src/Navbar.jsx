import React, { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { MdNotifications, MdSearch } from "react-icons/md";

export default function Navbar() {
  const [openSearch, setOpenSearch] = useState(false);
  const [openNoti, setOpenNoti] = useState(false);
  const notiRef = useRef();

  // Close notification on outside click
  useEffect(() => {
    const handler = (e) => {
      if (notiRef.current && !notiRef.current.contains(e.target)) {
        setOpenNoti(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm position-fixed top-0 w-100 z-3" style={{ height: '65px' }}>
      <div className="container-fluid px-3 px-md-4">
        
        {/* LEFT: LOGO */}
        <NavLink className="navbar-brand d-flex align-items-center" to="/overview">
          <img 
            // src="https://www.gkontechnologies.com/logo4.png" 
            // alt="logo" 
            className="rounded-2"
            style={{ height: '45px', width: 'auto', objectFit: 'contain' }} 
          />
        </NavLink>

        {/* RIGHT: SEARCH, NOTIFICATION, PROFILE */}
        <div className="d-flex align-items-center gap-2 gap-md-3">
          
          {/* SEARCH SECTION */}
          <div className="d-flex align-items-center position-relative">
            <div className={`d-flex align-items-center bg-white rounded-pill px-2 transition-all ${openSearch ? 'w-auto' : 'w-40'}`} 
                 style={{ transition: 'width 0.3s ease', overflow: 'hidden' }}>
              <MdSearch
                size={24}
                className="text-dark cursor-pointer p-1"
                onClick={() => setOpenSearch(!openSearch)}
                style={{ cursor: 'pointer' }}
              />
              <input
                type="search"
                placeholder="Search..."
                className={`form-control border-0 shadow-none bg-transparent py-1 ${openSearch ? 'd-block' : 'd-none'}`}
                style={{ width: '150px', fontSize: '14px' }}
              />
            </div>
          </div>

          {/* NOTIFICATION DROPDOWN */}
          <div className="position-relative" ref={notiRef}>
            <div className="position-relative p-2 cursor-pointer text-white" onClick={() => setOpenNoti(!openNoti)} style={{ cursor: 'pointer' }}>
              <MdNotifications size={26} />
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger border border-light" style={{ fontSize: '10px', padding: '3px 6px' }}>
                3
              </span>
            </div>

            {/* Notification Popup Logic using Bootstrap classes */}
            {openNoti && (
              <div className="position-absolute end-0 mt-2 bg-white shadow-lg rounded-3 border-0 py-2 z-3 animate__animated animate__fadeIn" style={{ width: '280px' }}>
                <div className="px-3 py-2 border-bottom fw-bold text-dark d-flex justify-content-between">
                  <span>Notifications</span>
                  <span className="badge bg-primary-subtle text-primary">New</span>
                </div>
                <ul className="list-group list-group-flush" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                  <li className="list-group-item list-group-item-action border-0 py-3 cursor-pointer">
                    <small className="d-block fw-semibold text-dark">New User Registered</small>
                    <small className="text-muted">A new profile was created 5m ago</small>
                  </li>
                  <li className="list-group-item list-group-item-action border-0 py-3">
                    <small className="d-block fw-semibold text-dark">Follow Request</small>
                    <small className="text-muted">You have a new request</small>
                  </li>
                </ul>
                <div className="text-center py-2 border-top">
                  <small className="text-primary fw-bold cursor-pointer" style={{ cursor: 'pointer' }}>View All</small>
                </div>
              </div>
            )}
          </div>

          {/* PROFILE AVATAR */}
          <NavLink to="/profile" className="ms-1">
            <div className="rounded-circle overflow-hidden border border-2 border-primary" style={{ width: '42px', height: '42px' }}>
              <img 
                className="w-100 h-100 object-fit-cover" 
                src="./img/011.jpg" 
                alt="profile" 
                onError={(e) => { e.target.src = "https://ui-avatars.com/api/?name=Sunil"; }} // Fallback image
              />
            </div>
          </NavLink>

        </div>
      </div>
    </nav>
  );
}