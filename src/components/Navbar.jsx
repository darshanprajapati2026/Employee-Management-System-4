import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();
    let admin = {};

    try {
        admin = JSON.parse(localStorage.getItem("admin") || "{}");
    } catch {
        admin = {};
    }

    const handleLogout = () => {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("admin");
        navigate("/login", { replace: true });
    };

    const navClass = ({ isActive }) =>
        `top-nav-link${isActive ? " active" : ""}`;

    return (
        <header className="app-header">
            <div className="app-header-top">
                <div className="app-brand">
                    <span className="brand-mark">EMS</span>
                    <div>
                        <strong>Employee Management System</strong>
                        <small>Administration Portal</small>
                    </div>
                </div>

                <div className="admin-header-info">
                    <span className="admin-avatar">
                        {(admin.email || "A").charAt(0).toUpperCase()}
                    </span>
                    <span className="admin-header-email">{admin.email || "Administrator"}</span>
                </div>
            </div>

            <nav className="top-navigation" aria-label="Main navigation">
                <div className="top-navigation-links">
                    <NavLink to="/dashboard" className={navClass}>▦ <span>Dashboard</span></NavLink>
                    <NavLink to="/employees" className={navClass}>♙ <span>Employee List</span></NavLink>
                    <NavLink to="/add" className={navClass}>＋ <span>Add Employee</span></NavLink>
                    <NavLink to="/profile" className={navClass}>◎ <span>Admin Profile</span></NavLink>
                </div>
                <button type="button" className="logout-button" onClick={handleLogout}>
                    ↪ <span>Logout</span>
                </button>
            </nav>
        </header>
    );
}

export default Navbar;
