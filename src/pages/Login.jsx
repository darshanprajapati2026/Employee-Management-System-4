import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../api";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/api/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed. Please check your details.");
            }

            localStorage.setItem("adminToken", data.token);
            localStorage.setItem("admin", JSON.stringify(data.admin));
            navigate("/dashboard", { replace: true });
        } catch (err) {
            setError(err.message || "Unable to connect to the server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="login-page">
            <section className="login-panel">
                <Link to="/" className="login-back-link">← Back to Home</Link>
                <div className="login-brand-mark">EMS</div>
                <p className="login-eyebrow">EMPLOYEE MANAGEMENT SYSTEM</p>
                <h1>Admin Login</h1>
                <p className="login-description">
                    Sign in to access your employee management dashboard.
                </p>

                {error && <div className="login-error" role="alert">{error}</div>}

                <form onSubmit={handleLogin} className="login-form">
                    <label htmlFor="admin-email">Admin Email</label>
                    <input
                        id="admin-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter admin email"
                        autoComplete="username"
                        required
                    />

                    <label htmlFor="admin-password">Password</label>
                    <input
                        id="admin-password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                        autoComplete="current-password"
                        required
                    />

                    <label className="show-password-label">
                        <input
                            type="checkbox"
                            checked={showPassword}
                            onChange={(e) => setShowPassword(e.target.checked)}
                        />
                        Show password
                    </label>

                    <button type="submit" disabled={loading} className="login-submit">
                        {loading ? "Signing in..." : "Sign In"}
                    </button>
                </form>

                <p className="login-security-note">🔒 Secure administrator access only</p>
            </section>
        </main>
    );
}

export default Login;














// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import API_URL from "../api";

// function Login() {
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [showPassword, setShowPassword] = useState(false);
//     const [error, setError] = useState("");
//     const [loading, setLoading] = useState(false);

//     const navigate = useNavigate();

//     const handleLogin = async (e) => {
//         e.preventDefault();

//         setError("");
//         setLoading(true);

//         try {
//             const response = await fetch(
//                 `${API_URL}/api/auth/login`,
//                 {
//                     method: "POST",
//                     headers: {
//                         "Content-Type": "application/json"
//                     },
//                     body: JSON.stringify({ email, password })
//                 }
//             );

//             const data = await response.json();

//             if (!response.ok) {
//                 throw new Error(data.message || "Login failed");
//             }

//             // Store Admin login information
//             localStorage.setItem("adminToken", data.token);
//             localStorage.setItem("admin", JSON.stringify(data.admin));

//             // Redirect to Dashboard
//             navigate("/", { replace: true });

//         } catch (err) {
//             setError(err.message || "Unable to connect to server");
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div
//             style={{
//                 minHeight: "100vh",
//                 display: "flex",
//                 justifyContent: "center",
//                 alignItems: "center",
//                 background: "#f3f4f6",
//             }}
//         >
//             <form
//                 onSubmit={handleLogin}
//                 style={{
//                     width: "350px",
//                     padding: "30px",
//                     background: "#ffffff",
//                     borderRadius: "10px",
//                     boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
//                 }}
//             >
//                 <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
//                     Admin Login
//                 </h2>

//                 <p style={{ textAlign: "center", color: "#666" }}>
//                     Employee Management System
//                 </p>

//                 {error && (
//                     <p style={{ color: "red", textAlign: "center" }}>
//                         {error}
//                     </p>
//                 )}

//                 <label>Admin Email</label>

//                 <input
//                     type="email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="Enter Admin email"
//                     required
//                     style={{
//                         width: "100%",
//                         padding: "10px",
//                         margin: "8px 0 15px",
//                         boxSizing: "border-box",
//                     }}
//                 />

//                 <label>Password</label>

//                 <input
//                     type={showPassword ? "text" : "password"}
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     placeholder="Enter password"
//                     required
//                     style={{
//                         width: "100%",
//                         padding: "10px",
//                         margin: "8px 0",
//                         boxSizing: "border-box",
//                     }}
//                 />

//                 <div style={{ marginBottom: "20px" }}>
//                     <label>
//                         <input
//                             type="checkbox"
//                             checked={showPassword}
//                             onChange={(e) => setShowPassword(e.target.checked)}
//                         />{" "}
//                         Show Password
//                     </label>
//                 </div>

//                 <button
//                     type="submit"
//                     disabled={loading}
//                     style={{
//                         width: "100%",
//                         padding: "12px",
//                         background: "#2563eb",
//                         color: "white",
//                         border: "none",
//                         borderRadius: "5px",
//                         cursor: "pointer",
//                     }}
//                 >
//                     {loading ? "Logging in..." : "Login"}
//                 </button>
//             </form>
//         </div>
//     );
// }

// export default Login;
