import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
    MdHome, MdPerson, MdVisibility, MdCreate, MdSettings,
    MdTableChart, MdInsertDriveFile, MdMenu, MdChevronLeft,
    MdExpandMore, MdExpandLess, MdStore, MdReceipt, MdInventory, 
    MdBusiness, MdAppRegistration, MdCalculate
} from "react-icons/md";

export default function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);
    
    // Sabhi 8 dropdowns ka state
    const [openDrop, setOpenDrop] = useState({
        users: false,
        dept: false,
        purchase: false,
        order: false,
        goods: false,
        entry: false,
        vendors: false,
        inventory: false,
    });

    const toggleDropdown = (key) => {
        // Sirf wahi dropdown khule jo click kiya hai, baaki band ho jayein (Accordion style)
        setOpenDrop((prev) => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    const toggleSidebar = () => setCollapsed(!collapsed);

    // Reusable NavLink Class Function
    const navLinkClass = ({ isActive }) => 
        `nav-link d-flex align-items-center gap-3 px-3 py-2 rounded-2 transition-all my-1 ${
            isActive ? "bg-primary text-white shadow" : "text-light opacity-75"
        }`;

    // Helper for Dropdown Parents
    const dropdownHeader = (key, icon, label) => (
        <div 
            className="d-flex align-items-center justify-content-between px-3 py-2 rounded-2 text-light cursor-pointer opacity-75"
            style={{ cursor: 'pointer' }}
            onClick={() => toggleDropdown(key)}
        >
            <div className="d-flex align-items-center gap-3">
                {icon}
                {!collapsed && <span>{label}</span>}
            </div>
            {!collapsed && (openDrop[key] ? <MdExpandLess /> : <MdExpandMore />)}
        </div>
    );

    return (
        <aside 
            className="bg-dark text-white vh-100 position-fixed start-0 top-0 d-flex flex-column shadow-lg z-3"
            style={{ 
                width: collapsed ? "75px" : "260px", 
                transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                overflowX: "hidden"
            }}
        >
            {/* 1. BRANDING HEADER */}
            <div className="d-flex align-items-center justify-content-between p-3 border-bottom border-secondary" style={{ minHeight: '65px' }}>
                {!collapsed && (
                    <NavLink to="/overview" className="text-decoration-none text-white fw-bold fs-5">
                        GKON <span className="text-primary small">ERP</span>
                    </NavLink>
                )}
                <button className="btn btn-link text-white p-0 border-0" onClick={toggleSidebar}>
                    {collapsed ? <MdMenu size={24} /> : <MdChevronLeft size={24} />}
                </button>
            </div>

            {/* 2. SCROLLABLE MENU */}
            <nav className="flex-grow-1 overflow-auto p-2" style={{ scrollbarWidth: 'none' }}>
                
                {/* --- USERS --- */}
                <div className="mb-1">
                    {dropdownHeader("users", <MdHome size={22} className="text-primary" />, "Users")}
                    {!collapsed && openDrop.users && (
                        <div className="ms-4 d-flex flex-column gap-1 animate__animated animate__fadeIn">
                            <NavLink to="/overview" className={navLinkClass}>
                                <MdVisibility size={18} /> <span>Users List</span>
                            </NavLink>
                            <NavLink to="/AdduserList" className={navLinkClass}>
                                <MdCreate size={18} /> <span>Add User</span>
                            </NavLink>
                        </div>
                    )}
                </div>

                {/* --- DEPARTMENTS --- */}
                <div className="mb-1">
                    {dropdownHeader("dept", <MdTableChart size={22} className="text-success" />, "Departments")}
                    {!collapsed && openDrop.dept && (
                        <div className="ms-4 d-flex flex-column gap-1">
                            <NavLink to="/Departments" className={navLinkClass}>
                                <MdVisibility size={18} /> <span>Dept List</span>
                            </NavLink>
                            <NavLink to="/DeptAdd" className={navLinkClass}>
                                <MdCreate size={18} /> <span>Add Dept</span>
                            </NavLink>
                        </div>
                    )}
                </div>

                {/* --- PURCHASE --- */}
                <div className="mb-1">
                    {dropdownHeader("purchase", <MdReceipt size={22} className="text-info" />, "Purchase")}
                    {!collapsed && openDrop.purchase && (
                        <div className="ms-4 d-flex flex-column gap-1">
                            <NavLink to="/PurchaseRequisition" className={navLinkClass}>
                                <MdVisibility size={18} /> <span>P. List</span>
                            </NavLink>
                            <NavLink to="/PurchaseAdd" className={navLinkClass}>
                                <MdCreate size={18} /> <span>P. Add</span>
                            </NavLink>
                        </div>
                    )}
                </div>

                {/* --- PURCHASE ORDER --- */}
                <div className="mb-1">
                    {dropdownHeader("order", <MdStore size={22} className="text-warning" />, "Purchase Order")}
                    {!collapsed && openDrop.order && (
                        <div className="ms-4 d-flex flex-column gap-1">
                            <NavLink to="/PurchaseOrder" className={navLinkClass}>
                                <MdVisibility size={18} /> <span>Order List</span>
                            </NavLink>
                            <NavLink to="/Addorder" className={navLinkClass}>
                                <MdCreate size={18} /> <span>Add Order</span>
                            </NavLink>
                        </div>
                    )}
                </div>

                {/* --- GOODS ORDER --- */}
                <div className="mb-1">
                    {dropdownHeader("goods", <MdInventory size={22} className="text-danger" />, "Goods Order")}
                    {!collapsed && openDrop.goods && (
                        <div className="ms-4 d-flex flex-column gap-1">
                            <NavLink to="/Goods" className={navLinkClass}>
                                <MdVisibility size={18} /> <span>Goods List</span>
                            </NavLink>
                            <NavLink to="/GoodsAdd" className={navLinkClass}>
                                <MdCreate size={18} /> <span>Add Goods</span>
                            </NavLink>
                        </div>
                    )}
                </div>

                {/* --- PURCHASE ENTRY --- */}
                <div className="mb-1">
                    {dropdownHeader("entry", <MdAppRegistration size={22} className="text-light" />, "Purchase Entry")}
                    {!collapsed && openDrop.entry && (
                        <div className="ms-4 d-flex flex-column gap-1">
                            <NavLink to="/PurchaseEntry" className={navLinkClass}>
                                <MdVisibility size={18} /> <span>Entry List</span>
                            </NavLink>
                        </div>
                    )}
                </div>

                {/* --- INVENTORY --- */}
                <div className="mb-1">
                    {dropdownHeader("inventory", <MdTableChart size={22} className="text-primary-emphasis" />, "Inventory")}
                    {!collapsed && openDrop.inventory && (
                        <div className="ms-4 d-flex flex-column gap-1">
                            <NavLink to="/Inventory" className={navLinkClass}>
                                <MdVisibility size={18} /> <span>Inventory List</span>
                            </NavLink>
                        </div>
                    )}
                </div>

                {/* --- VENDORS --- */}
                <div className="mb-1">
                    {dropdownHeader("vendors", <MdBusiness size={22} className="text-info-emphasis" />, "Vendors")}
                    {!collapsed && openDrop.vendors && (
                        <div className="ms-4 d-flex flex-column gap-1">
                            <NavLink to="/Vendors" className={navLinkClass}>
                                <MdVisibility size={18} /> <span>Vendors List</span>
                            </NavLink>
                        </div>
                    )}
                </div>

                <hr className="text-secondary mx-2" />

                {/* 3. STATIC LINKS */}
                <NavLink to="/profile" className={navLinkClass}>
                    <MdPerson size={22} /> {!collapsed && <span>Profile</span>}
                </NavLink>

                <NavLink to="/setting" className={navLinkClass}>
                    <MdSettings size={22} /> {!collapsed && <span>Settings</span>}
                </NavLink>

                <NavLink to="/Calculater" className={navLinkClass}>
                    <MdCalculate size={22} /> {!collapsed && <span>Calculator</span>}
                </NavLink>

            </nav>

            {/* 4. FOOTER */}
            <div className="p-3 bg-black bg-opacity-25 border-top border-secondary text-center">
                <small className="opacity-50" style={{ fontSize: '10px' }}>
                    {collapsed ? "GK" : `© ${new Date().getFullYear()} Gkon Technologies`}
                </small>
            </div>
        </aside>
    );
}