
import { Navigate, Outlet, Link, useNavigate } from "react-router-dom";

function ProtectedRoute() {
    const token = localStorage.getItem("adminToken");
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("admin");
        navigate("/login", { replace: true });
    };

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return (
        <>
            <nav
                style={{
                    padding: "10px",
                    display: "flex",
                    gap: "15px",
                    alignItems: "center",
                }}
            >
                <Link to="/">Dashboard</Link>
                <Link to="/employees">Employee List</Link>
                <Link to="/add">Add Employee</Link>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </nav>

            <Outlet />
        </>
    );
}

export default ProtectedRoute;
