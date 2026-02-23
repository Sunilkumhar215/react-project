import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MdDelete, MdEdit, MdPersonAdd, MdSearch } from "react-icons/md";

export default function UserList({ users, setUsers }) {
    const navigate = useNavigate();
    const [edituser, setedituser] = useState(null);
    const [search, setSearch] = useState("");
    const [sortOrder, setSortOrder] = useState("asc");
    const [status, setStatus] = useState({});

    useEffect(() => {
        setStatus((prev) => {
            const next = { ...prev };
            users.forEach((u) => {
                if (next[u.id] === undefined) next[u.id] = 1;
            });
            return next;
        });
    }, [users]);

    const filteredUsers = useMemo(() => {
        return [...users]
            .filter((u) =>
                `${u.name} ${u.email}`.toLowerCase().includes(search.toLowerCase())
            )
            .sort((a, b) => (sortOrder === "asc" ? a.id - b.id : b.id - a.id));
    }, [users, search, sortOrder]);

    const handleUpdate = (e) => {
        e.preventDefault();
        setUsers((prev) => prev.map((u) => (u.id === edituser.id ? edituser : u)));
        alert('User Updated!');
        setedituser(null);
    };

    return (
        <div className="container-fluid py-4">
            {/* HEADER SECTION */}
            <div className="row mb-4 align-items-center">
                <div className="col-12 col-md-6">
                    <h2 className="fw-bold text-dark">User Management</h2>
                </div>
                <div className="col-12 col-md-6 text-md-end mt-3 mt-md-0">
                    <button className="btn btn-primary d-inline-flex align-items-center gap-2 shadow-sm" onClick={() => navigate("/adduserlist")}>
                        <MdPersonAdd size={20} /> Add New User
                    </button>
                </div>
            </div>

            {/* SEARCH CARD */}
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                    <div className="input-group">
                        <span className="input-group-text bg-white border-end-0">
                            <MdSearch size={22} className="text-muted" />
                        </span>
                        <input
                            type="text"
                            className="form-control border-start-0 ps-0"
                            placeholder="Search by name or email..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* TABLE CARD */}
            <div className="card border-0 shadow-sm">
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th className="ps-4">ID</th>
                                    <th style={{cursor: 'pointer'}} onClick={() => setSortOrder(s => s === 'asc' ? 'desc' : 'asc')}>
                                        Name {sortOrder === 'asc' ? '↑' : '↓'}
                                    </th>
                                    <th className="d-none d-lg-table-cell">Username</th>
                                    <th>Email</th>
                                    <th>Status</th>
                                    <th className="text-end pe-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredUsers.map((u) => (
                                    <tr key={u.id}>
                                        <td className="ps-4 text-muted">{u.id}</td>
                                        <td>
                                            <div className="fw-bold text-primary">{u.name}</div>
                                        </td>
                                        <td className="d-none d-lg-table-cell">{u.username}</td>
                                        <td>{u.email}</td>
                                        <td>
                                            <span 
                                                className={`badge rounded-pill ${status[u.id] === 1 ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}
                                                style={{ cursor: 'pointer', padding: '8px 12px' }}
                                                onClick={() => setStatus({...status, [u.id]: status[u.id] === 1 ? 0 : 1})}
                                            >
                                                {status[u.id] === 1 ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="text-end pe-4">
                                            <button className="btn btn-outline-primary btn-sm me-2" onClick={() => setedituser(u)}>
                                                <MdEdit size={18} />
                                            </button>
                                            <button className="btn btn-outline-danger btn-sm" onClick={() => {if(window.confirm('Delete?')) setUsers(prev => prev.filter(user => user.id !== u.id))}}>
                                                <MdDelete size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* EDIT MODAL (Custom Bootstrap Style Overlay) */}
            {edituser && (
                <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ background: 'rgba(0,0,0,0.5)', zIndex: 1050 }}>
                    <div className="card shadow-lg border-0" style={{ width: '100%', maxWidth: '500px' }}>
                        <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                            <h5 className="mb-0 fw-bold">Edit User Details</h5>
                            <button className="btn-close" onClick={() => setedituser(null)}></button>
                        </div>
                        <form onSubmit={handleUpdate} className="card-body p-4">
                            <div className="mb-3">
                                <label className="form-label fw-semibold">Full Name</label>
                                <input type="text" className="form-control" value={edituser.name} onChange={(e) => setedituser({...edituser, name: e.target.value})} required />
                            </div>
                            <div className="mb-4">
                                <label className="form-label fw-semibold">Email</label>
                                <input type="email" className="form-control" value={edituser.email} onChange={(e) => setedituser({...edituser, email: e.target.value})} required />
                            </div>
                            <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                                <button type="button" className="btn btn-light px-4" onClick={() => setedituser(null)}>Cancel</button>
                                <button type="submit" className="btn btn-primary px-4 shadow-sm">Update User</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}