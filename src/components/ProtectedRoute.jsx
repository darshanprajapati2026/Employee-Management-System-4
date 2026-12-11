import { Navigate, Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";

function ProtectedRoute() {
    const token = localStorage.getItem("adminToken");
    const location = useLocation();

    if (!token) {
        return <Navigate to="/login" replace state={{ from: location }} />;
    }

    return (
        <div className="admin-app">
            <Navbar />
            <main className="admin-main">
                <Outlet />
            </main>
            <footer className="admin-footer">
                Employee Management System · Admin Portal
            </footer>
        </div>
    );
}

export default ProtectedRoute;

































// import { useState, useEffect } from "react";

// import {
//     Navigate,
//     Outlet,
//     NavLink,
//     useNavigate,
//     useLocation,
// } from "react-router-dom";

// function ProtectedRoute() {
//     const token = localStorage.getItem("adminToken");
//     const navigate = useNavigate();
//     const location = useLocation();
//     const admin = JSON.parse(localStorage.getItem("admin") || "{}");
//     const [menuOpen, setMenuOpen] = useState(false);
//     const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

//     // Detect screen size
//     useEffect(() => {
//         const handleResize = () => {
//             const mobile = window.innerWidth <= 768;

//             setIsMobile(mobile);

//             if (!mobile) {
//                 setMenuOpen(false);
//             }
//         };

//         window.addEventListener("resize", handleResize);

//         return () => {
//             window.removeEventListener("resize", handleResize);
//         };
//     }, []);

//     // Close sidebar after navigation
//     useEffect(() => {
//         setMenuOpen(false);
//     }, [location.pathname]);

//     const handleLogout = () => {
//         localStorage.removeItem("adminToken");
//         localStorage.removeItem("admin");

//         navigate("/login", { replace: true });
//     };

//     if (!token) {
//         return <Navigate to="/login" replace />;
//     }

//     const linkStyle = ({ isActive }) => ({
//         display: "flex",
//         alignItems: "center",
//         gap: "12px",
//         padding: "13px 16px",
//         marginBottom: "8px",
//         borderRadius: "8px",
//         textDecoration: "none",
//         color: isActive ? "#ffffff" : "#cbd5e1",
//         background: isActive ? "#2563eb" : "transparent",
//         fontWeight: isActive ? "600" : "400",
//         transition: "0.2s",
//     });

//     return (
//         <div
//             style={{
//                 display: "flex",
//                 minHeight: "100vh",
//                 background: "#f4f6f9",
//                 fontFamily: "Arial, sans-serif",
//                 position: "relative",
//             }}
//         >
//             {/* Mobile Overlay */}
//             {isMobile && menuOpen && (
//                 <div
//                     onClick={() => setMenuOpen(false)}
//                     style={{
//                         position: "fixed",
//                         inset: 0,
//                         background: "rgba(0,0,0,0.5)",
//                         zIndex: 998,
//                     }}
//                 />
//             )}

//             {/* Sidebar */}
//             <aside
//                 style={{
//                     width: "250px",
//                     minWidth: "250px",
//                     background: "#111827",
//                     color: "#ffffff",
//                     display: "flex",
//                     flexDirection: "column",
//                     padding: "24px 16px",
//                     boxSizing: "border-box",
//                     minHeight: "100vh",

//                     position: isMobile ? "fixed" : "relative",
//                     top: 0,
//                     left: isMobile
//                         ? (menuOpen ? "0" : "-260px")
//                         : "0",

//                     height: isMobile ? "100vh" : "auto",
//                     zIndex: 999,
//                     transition: "left 0.3s ease",
//                     overflowY: "auto",
//                 }}
//             >
//                 {/* Logo / Title */}
//                 <div style={{
//                     padding: "0 10px 20px",
//                     borderBottom: "1px solid #374151",
//                     marginBottom: "20px",
//                 }}>
//                     <h2 style={{ margin: 0, fontSize: "21px" }}>
//                         EMS Admin
//                     </h2>

//                     <p style={{
//                         color: "#9ca3af",
//                         fontSize: "12px",
//                         marginBottom: "15px",
//                     }}>
//                         Employee Management
//                     </p>

//                     <div style={{
//                         background: "#1f2937",
//                         padding: "12px",
//                         borderRadius: "8px",
//                     }}>
//                         <p style={{
//                             color: "#ffffff",
//                             fontSize: "13px",
//                             fontWeight: "600",
//                             margin: "0 0 7px",
//                             overflowWrap: "anywhere",
//                         }}>
//                             {admin.email || "Admin"}
//                         </p>

//                         <span style={{
//                             background: "#065f46",
//                             color: "#d1fae5",
//                             padding: "4px 9px",
//                             borderRadius: "20px",
//                             fontSize: "11px",
//                             textTransform: "uppercase",
//                         }}>
//                             {admin.role || "Admin"}
//                         </span>
//                     </div>
//                 </div>

//                 {/* Navigation */}
//                 <p
//                     style={{
//                         color: "#9ca3af",
//                         fontSize: "11px",
//                         fontWeight: "bold",
//                         paddingLeft: "12px",
//                         letterSpacing: "1px",
//                     }}
//                 >
//                     MAIN MENU
//                 </p>

//                 <NavLink to="/" end style={linkStyle}>
//                     <span>▦</span>
//                     Dashboard
//                 </NavLink>

//                 <NavLink to="/employees" style={linkStyle}>
//                     <span>♙</span>
//                     Employee List
//                 </NavLink>

//                 <NavLink to="/add" style={linkStyle}>
//                     <span>＋</span>
//                     Add Employee
//                 </NavLink>

//                 <NavLink to="/profile" style={linkStyle}>
//                     <span>♙</span>Admin Profile
//                 </NavLink>

//                 {/* Logout */}
//                 <div style={{ marginTop: "auto" }}>
//                     <div
//                         style={{
//                             borderTop: "1px solid #374151",
//                             marginBottom: "15px",
//                         }}
//                     />

//                     <button
//                         onClick={handleLogout}
//                         style={{
//                             width: "100%",
//                             padding: "13px 16px",
//                             background: "#dc2626",
//                             color: "#ffffff",
//                             border: "none",
//                             borderRadius: "8px",
//                             cursor: "pointer",
//                             fontSize: "14px",
//                             textAlign: "left",
//                         }}
//                     >
//                         ↪ Logout
//                     </button>
//                 </div>
//             </aside>

//             {/* Main Content */}
//             <main
//                 style={{
//                     flex: 1,
//                     minWidth: 0,
//                     minHeight: "100vh",
//                     width: "100%",
//                 }}
//             >
//                 {/* Mobile Header */}
//                 {isMobile && (
//                     <div
//                         style={{
//                             height: "60px",
//                             background: "#ffffff",
//                             display: "flex",
//                             alignItems: "center",
//                             padding: "0 18px",
//                             gap: "15px",
//                             boxShadow: "0 2px 5px rgba(0,0,0,0.08)",
//                             position: "sticky",
//                             top: 0,
//                             zIndex: 997,
//                         }}
//                     >
//                         <button
//                             onClick={() => setMenuOpen(!menuOpen)}
//                             aria-label="Toggle navigation menu"
//                             aria-expanded={menuOpen}
//                             style={{
//                                 border: "none",
//                                 background: "transparent",
//                                 fontSize: "26px",
//                                 cursor: "pointer",
//                                 color: "#111827",
//                             }}
//                         >
//                             {menuOpen ? "✕" : "☰"}
//                         </button>

//                         <h3
//                             style={{
//                                 margin: 0,
//                                 fontSize: "18px",
//                                 color: "#111827",
//                             }}
//                         >
//                             EMS Admin
//                         </h3>
//                     </div>
//                 )}

//                 <Outlet />
//             </main>
//         </div>
//     );
// }

// export default ProtectedRoute;


