
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import API_URL from "../api";

function AddEmployee() {
    const navigate = useNavigate();

    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        department: "",
        salary: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Detect screen size
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (Number(formData.salary) < 0) {
            setError("Salary cannot be negative.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/employees`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
                },
                body: JSON.stringify({
                    ...formData,
                    salary: Number(formData.salary),
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to add employee.");
            }

            alert("Employee added successfully!");

            setFormData({
                name: "",
                email: "",
                department: "",
                salary: "",
            });

            navigate("/employees");

        } catch (err) {
            setError(err.message || "Unable to connect to server.");
        } finally {
            setLoading(false);
        }
    };

    const inputStyle = {
        width: "100%",
        padding: isMobile ? "13px 11px" : "12px",
        border: "1px solid #d1d5db",
        borderRadius: "7px",
        fontSize: "14px",
        boxSizing: "border-box",
        outline: "none",
        background: "#ffffff",
        minWidth: 0,
    };

    const labelStyle = {
        display: "block",
        marginBottom: "8px",
        fontWeight: "600",
        fontSize: "14px",
        color: "#374151",
    };

    const buttonStyle = {
        width: isMobile ? "100%" : "auto",
        padding: "12px 20px",
        borderRadius: "7px",
        cursor: "pointer",
        fontWeight: "600",
        fontSize: "14px",
        boxSizing: "border-box",
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                width: "100%",
                padding: isMobile ? "20px 14px" : "30px",
                boxSizing: "border-box",
                background: "#f4f6f9",
                fontFamily: "Arial, sans-serif",
                overflowX: "hidden",
            }}
        >
            {/* Page Header */}
            <div style={{ marginBottom: "25px" }}>
                <h1
                    style={{
                        margin: 0,
                        color: "#1f2937",
                        fontSize: isMobile ? "23px" : "28px",
                    }}
                >
                    Add New Employee
                </h1>

                <p
                    style={{
                        color: "#6b7280",
                        fontSize: isMobile ? "13px" : "15px",
                        lineHeight: 1.5,
                    }}
                >
                    Enter employee information to create a new record.
                </p>
            </div>

            {/* Form Card */}
            <div
                style={{
                    background: "#ffffff",
                    width: "100%",
                    maxWidth: "750px",
                    padding: isMobile ? "20px 15px" : "30px",
                    borderRadius: "12px",
                    border: "1px solid #e5e7eb",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
                    boxSizing: "border-box",
                    minWidth: 0,
                }}
            >
                <h2
                    style={{
                        marginTop: 0,
                        marginBottom: "25px",
                        color: "#1f2937",
                        fontSize: isMobile ? "18px" : "20px",
                    }}
                >
                    Employee Information
                </h2>

                {error && (
                    <p
                        role="alert"
                        style={{
                            background: "#fee2e2",
                            color: "#b91c1c",
                            padding: "12px",
                            borderRadius: "6px",
                            fontSize: "14px",
                            overflowWrap: "anywhere",
                        }}
                    >
                        {error}
                    </p>
                )}

                <form onSubmit={handleSubmit}>
                    {/* Employee Name */}
                    <div style={{ marginBottom: "20px" }}>
                        <label style={labelStyle}>
                            Employee Name *
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter employee name"
                            style={inputStyle}
                            required
                        />
                    </div>

                    {/* Email */}
                    <div style={{ marginBottom: "20px" }}>
                        <label style={labelStyle}>
                            Email Address *
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter employee email"
                            style={inputStyle}
                            required
                        />
                    </div>

                    {/* Department */}
                    <div style={{ marginBottom: "20px" }}>
                        <label style={labelStyle}>
                            Department *
                        </label>

                        <select
                            name="department"
                            value={formData.department}
                            onChange={handleChange}
                            style={inputStyle}
                            required
                        >
                            <option value="">Select Department</option>
                            <option value="IT">IT</option>
                            <option value="HR">HR</option>
                            <option value="Finance">Finance</option>
                            <option value="Sales">Sales</option>
                            <option value="Marketing">Marketing</option>
                            <option value="Operations">Operations</option>
                        </select>
                    </div>

                    {/* Salary */}
                    <div style={{ marginBottom: "28px" }}>
                        <label style={labelStyle}>
                            Salary *
                        </label>

                        <input
                            type="number"
                            name="salary"
                            value={formData.salary}
                            onChange={handleChange}
                            placeholder="Enter employee salary"
                            min="0"
                            style={inputStyle}
                            required
                        />
                    </div>

                    {/* Buttons */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: isMobile ? "column-reverse" : "row",
                            gap: "12px",
                            justifyContent: "flex-end",
                            width: "100%",
                        }}
                    >
                        <button
                            type="button"
                            onClick={() => navigate("/employees")}
                            style={{
                                ...buttonStyle,
                                border: "1px solid #d1d5db",
                                background: "#ffffff",
                                color: "#374151",
                            }}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                ...buttonStyle,
                                border: "none",
                                background: loading ? "#93c5fd" : "#2563eb",
                                color: "#ffffff",
                                cursor: loading ? "not-allowed" : "pointer",
                            }}
                        >
                            {loading ? "Adding Employee..." : "Add Employee"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddEmployee;
