
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditEmployee() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        department: "",
        salary: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    // Detect screen size
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Load employee data
    useEffect(() => {
        fetch(`http://192.168.1.9:5000/employees/${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
            },
        })
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Failed to fetch employee details.");
                }
                return res.json();
            })
            .then((data) => setEmployee(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [id]);

    const handleChange = (e) => {
        setEmployee({
            ...employee,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        if (Number(employee.salary) < 0) {
            setError("Salary cannot be negative.");
            return;
        }

        setSaving(true);

        try {
            const response = await fetch(
                `http://localhost:5000/employees/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
                    },
                    body: JSON.stringify({
                        ...employee,
                        salary: Number(employee.salary),
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to update employee.");
            }

            alert("Employee updated successfully!");
            navigate("/employees");

        } catch (err) {
            setError(err.message || "Unable to connect to server.");
        } finally {
            setSaving(false);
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
                    Edit Employee
                </h1>

                <p
                    style={{
                        color: "#6b7280",
                        fontSize: isMobile ? "13px" : "15px",
                        lineHeight: 1.5,
                    }}
                >
                    Update the employee information below.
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

                {loading ? (
                    <p style={{ color: "#6b7280" }}>
                        Loading employee details...
                    </p>
                ) : error && !employee._id ? (
                    <div>
                        <p style={{ color: "#b91c1c" }}>{error}</p>

                        <button
                            type="button"
                            onClick={() => navigate("/employees")}
                            style={{
                                ...buttonStyle,
                                background: "#2563eb",
                                color: "#ffffff",
                                border: "none",
                            }}
                        >
                            Back to Employee List
                        </button>
                    </div>
                ) : (
                    <>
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
                                    placeholder="Enter employee name"
                                    value={employee.name}
                                    onChange={handleChange}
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
                                    placeholder="Enter employee email"
                                    value={employee.email}
                                    onChange={handleChange}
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
                                    value={employee.department}
                                    onChange={handleChange}
                                    style={inputStyle}
                                    required
                                >
                                    <option value="">
                                        Select Department
                                    </option>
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
                                    placeholder="Enter employee salary"
                                    value={employee.salary}
                                    onChange={handleChange}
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
                                    disabled={saving}
                                    style={{
                                        ...buttonStyle,
                                        border: "none",
                                        background: saving ? "#93c5fd" : "#2563eb",
                                        color: "#ffffff",
                                        cursor: saving ? "not-allowed" : "pointer",
                                    }}
                                >
                                    {saving ? "Updating..." : "Update Employee"}
                                </button>
                            </div>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
}

export default EditEmployee;

