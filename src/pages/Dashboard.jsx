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

function Dashboard() {
    const [employeeCount, setEmployeeCount] = useState(0);
    const [departmentCounts, setDepartmentCounts] = useState({});

    useEffect(() => {
        fetch("http://localhost:5000/employees", {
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
                    counts[department] =
                        (counts[department] || 0) + 1;
                });

                setDepartmentCounts(counts);
            })
            .catch((err) => console.error(err));
    }, []);

    const chartData = Object.entries(departmentCounts).map(
        ([department, count]) => ({
            department,
            count,
        })
    );

    return (
        <div style={{ padding: "20px" }}>
            <h1>Dashboard</h1>

            <h2>Total Employees: {employeeCount}</h2>

            <h3>Employees per Department</h3>



            <div
                style={{
                    display: "grid",
                    gridTemplateColumns:
                        "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "16px",
                    marginTop: "20px",
                }}
            >
                {Object.entries(departmentCounts).map(
                    ([department, count]) => (
                        <div
                            key={department}
                            style={{
                                border: "1px solid #ccc",
                                borderRadius: "8px",
                                padding: "16px",
                            }}
                        >
                            <h3>{department}</h3>
                            <p>
                                {count} Employee
                                {count !== 1 ? "s" : ""}
                            </p>
                        </div>
                    )
                )}
            </div>

            <div style={{ width: "100%", height: 300 }}>
                <ResponsiveContainer>
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="department" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="count" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export default Dashboard;