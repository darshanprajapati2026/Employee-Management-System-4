
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

import { useEffect, useState } from "react";
import API_URL from "../api";

function Dashboard() {
    const [employeeCount, setEmployeeCount] = useState(0);
    const [departmentCounts, setDepartmentCounts] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API_URL}/employees`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
            },
        })
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Failed to fetch employees");
                }
                return res.json();
            })
            .then((employees) => {
                setEmployeeCount(employees.length);

                const counts = {};

                employees.forEach((employee) => {
                    const department = employee.department || "Unknown";
                    counts[department] = (counts[department] || 0) + 1;
                });

                setDepartmentCounts(counts);
            })
            .catch((err) => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    const chartData = Object.entries(departmentCounts).map(
        ([department, count]) => ({
            department,
            count,
        })
    );

    const cardStyle = {
        background: "#ffffff",
        padding: "clamp(16px, 3vw, 24px)",
        borderRadius: "12px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
        border: "1px solid #e5e7eb",
        boxSizing: "border-box",
        minWidth: 0,
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                width: "100%",
                padding: "clamp(16px, 3vw, 30px)",
                background: "#f4f6f9",
                boxSizing: "border-box",
                fontFamily: "Arial, sans-serif",
                overflowX: "hidden",
            }}
        >
            {/* Header */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "15px",
                    marginBottom: "25px",
                }}
            >
                <div style={{ minWidth: 0 }}>
                    <h1
                        style={{
                            margin: 0,
                            color: "#1f2937",
                            fontSize: "clamp(24px, 4vw, 32px)",
                        }}
                    >
                        Dashboard
                    </h1>

                    <p
                        style={{
                            color: "#6b7280",
                            marginBottom: 0,
                            fontSize: "14px",
                        }}
                    >
                        Welcome to Employee Management System
                    </p>
                </div>

                <div
                    style={{
                        background: "#ffffff",
                        padding: "10px 16px",
                        borderRadius: "8px",
                        border: "1px solid #e5e7eb",
                        color: "#374151",
                        fontSize: "14px",
                    }}
                >
                    Admin Panel
                </div>
            </div>

            {/* Summary Cards */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
                    gap: "16px",
                    marginBottom: "25px",
                }}
            >
                <div
                    style={{
                        ...cardStyle,
                        borderLeft: "5px solid #2563eb",
                    }}
                >
                    <p style={{ color: "#6b7280", margin: 0 }}>
                        Total Employees
                    </p>

                    <h1
                        style={{
                            color: "#1d4ed8",
                            marginBottom: 0,
                            fontSize: "clamp(28px, 4vw, 36px)",
                        }}
                    >
                        {loading ? "..." : employeeCount}
                    </h1>
                </div>

                <div
                    style={{
                        ...cardStyle,
                        borderLeft: "5px solid #059669",
                    }}
                >
                    <p style={{ color: "#6b7280", margin: 0 }}>
                        Total Departments
                    </p>

                    <h1
                        style={{
                            color: "#059669",
                            marginBottom: 0,
                            fontSize: "clamp(28px, 4vw, 36px)",
                        }}
                    >
                        {loading ? "..." : chartData.length}
                    </h1>
                </div>
            </div>

            {/* Department Overview */}
            <div style={{ ...cardStyle, marginBottom: "25px" }}>
                <h2
                    style={{
                        color: "#1f2937",
                        marginTop: 0,
                        fontSize: "clamp(18px, 3vw, 22px)",
                    }}
                >
                    Department Overview
                </h2>

                {loading ? (
                    <p>Loading departments...</p>
                ) : chartData.length === 0 ? (
                    <p style={{ color: "#6b7280" }}>
                        No department records found.
                    </p>
                ) : (
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))",
                            gap: "14px",
                        }}
                    >
                        {chartData.map((item) => (
                            <div
                                key={item.department}
                                style={{
                                    padding: "18px",
                                    background: "#f9fafb",
                                    borderRadius: "10px",
                                    border: "1px solid #e5e7eb",
                                    minWidth: 0,
                                    boxSizing: "border-box",
                                }}
                            >
                                <h3
                                    style={{
                                        color: "#374151",
                                        marginTop: 0,
                                        overflowWrap: "anywhere",
                                    }}
                                >
                                    {item.department}
                                </h3>

                                <h2
                                    style={{
                                        color: "#2563eb",
                                        marginBottom: 0,
                                    }}
                                >
                                    {item.count}
                                </h2>

                                <p
                                    style={{
                                        color: "#6b7280",
                                        marginBottom: 0,
                                    }}
                                >
                                    {item.count === 1 ? "Employee" : "Employees"}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Department Chart */}
            <div style={cardStyle}>
                <h2
                    style={{
                        color: "#1f2937",
                        marginTop: 0,
                        fontSize: "clamp(18px, 3vw, 22px)",
                    }}
                >
                    Employees per Department
                </h2>

                {loading ? (
                    <p>Loading chart...</p>
                ) : chartData.length === 0 ? (
                    <p style={{ color: "#6b7280" }}>
                        No data available for chart.
                    </p>
                ) : (
                    <div
                        style={{
                            width: "100%",
                            height: "clamp(260px, 45vw, 350px)",
                            minWidth: 0,
                        }}
                    >
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={chartData}
                                margin={{
                                    top: 10,
                                    right: 10,
                                    left: -15,
                                    bottom: 5,
                                }}
                            >
                                <CartesianGrid strokeDasharray="3 3" />

                                <XAxis
                                    dataKey="department"
                                    tick={{ fontSize: 11 }}
                                    interval={0}
                                />

                                <YAxis
                                    allowDecimals={false}
                                    width={40}
                                    tick={{ fontSize: 11 }}
                                />

                                <Tooltip />

                                <Bar
                                    dataKey="count"
                                    fill="#2563eb"
                                    radius={[6, 6, 0, 0]}
                                    maxBarSize={65}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Dashboard;

