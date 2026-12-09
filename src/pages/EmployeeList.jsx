
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../api";

function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedDepartment, setSelectedDepartment] = useState("All");

    const [sortConfig, setSortConfig] = useState({
        key: "",
        direction: "asc",
    });

    const [currentPage, setCurrentPage] = useState(1);
    const [employeesPerPage, setEmployeesPerPage] = useState("5");
    const [loading, setLoading] = useState(true);

    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

    const navigate = useNavigate();

    // Detect screen size
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    // Fetch employees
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
            .then((data) => setEmployees(data))
            .catch((err) => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    // Delete employee
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (!confirmed) return;

        try {
            const response = await fetch(
                `${API_URL}/employees/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
                    },
                }
            );

            if (response.ok) {
                setEmployees((prev) =>
                    prev.filter((emp) => emp._id !== id)
                );

                alert("Employee deleted successfully!");
            } else {
                alert("Failed to delete employee.");
            }
        } catch (error) {
            console.error(error);
            alert("An error occurred while deleting the employee.");
        }
    };

    // Search and department filtering
    const filteredEmployees = employees.filter((employee) => {
        const matchesSearch =
            (employee.name || "")
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
            (employee.email || "")
                .toLowerCase()
                .includes(searchTerm.toLowerCase());

        const matchesDepartment =
            selectedDepartment === "All" ||
            employee.department === selectedDepartment;

        return matchesSearch && matchesDepartment;
    });

    // Sorting
    const sortedEmployees = [...filteredEmployees].sort((a, b) => {
        if (!sortConfig.key) return 0;

        let valueA = a[sortConfig.key] ?? "";
        let valueB = b[sortConfig.key] ?? "";

        if (sortConfig.key === "salary") {
            valueA = Number(valueA);
            valueB = Number(valueB);
        } else {
            valueA = String(valueA).toLowerCase();
            valueB = String(valueB).toLowerCase();
        }

        if (valueA < valueB) {
            return sortConfig.direction === "asc" ? -1 : 1;
        }

        if (valueA > valueB) {
            return sortConfig.direction === "asc" ? 1 : -1;
        }

        return 0;
    });

    const handleSort = (key) => {
        let direction = "asc";

        if (
            sortConfig.key === key &&
            sortConfig.direction === "asc"
        ) {
            direction = "desc";
        }

        setSortConfig({ key, direction });
        setCurrentPage(1);
    };

    // Pagination
    const pageSize =
        employeesPerPage === "All"
            ? Math.max(sortedEmployees.length, 1)
            : Number(employeesPerPage);

    const totalPages = Math.max(
        1,
        Math.ceil(sortedEmployees.length / pageSize)
    );

    const indexOfFirstEmployee = (currentPage - 1) * pageSize;

    const currentEmployees = sortedEmployees.slice(
        indexOfFirstEmployee,
        indexOfFirstEmployee + pageSize
    );

    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, selectedDepartment]);

    // Department options
    const departments = [
        ...new Set(
            employees.map((emp) => emp.department).filter(Boolean)
        ),
    ].sort();

    // Table styles
    const thStyle = {
        padding: "15px",
        textAlign: "left",
        color: "#475569",
        fontSize: "13px",
        background: "#f8fafc",
        whiteSpace: "nowrap",
    };

    const tdStyle = {
        padding: "15px",
        borderTop: "1px solid #e5e7eb",
        color: "#374151",
        fontSize: "14px",
    };

    const actionButton = {
        padding: "8px 12px",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        fontSize: "12px",
        fontWeight: "600",
        whiteSpace: "nowrap",
    };

    const controlStyle = {
        padding: "12px",
        border: "1px solid #d1d5db",
        borderRadius: "7px",
        background: "#ffffff",
        fontSize: "14px",
        boxSizing: "border-box",
        width: isMobile ? "100%" : "auto",
        minWidth: 0,
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                width: "100%",
                padding: "clamp(15px, 3vw, 30px)",
                boxSizing: "border-box",
                background: "#f4f6f9",
                fontFamily: "Arial, sans-serif",
                overflowX: "hidden",
            }}
        >
            {/* Page Header */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: isMobile ? "stretch" : "center",
                    flexDirection: isMobile ? "column" : "row",
                    flexWrap: "wrap",
                    gap: "15px",
                    marginBottom: "25px",
                }}
            >
                <div>
                    <h1
                        style={{
                            margin: 0,
                            color: "#1f2937",
                            fontSize: "clamp(23px, 4vw, 32px)",
                        }}
                    >
                        Employee Management
                    </h1>

                    <p style={{ color: "#6b7280", marginBottom: 0 }}>
                        Manage and organize your employees
                    </p>
                </div>

                <button
                    onClick={() => navigate("/add")}
                    style={{
                        background: "#2563eb",
                        color: "#ffffff",
                        padding: "12px 18px",
                        border: "none",
                        borderRadius: "7px",
                        cursor: "pointer",
                        fontWeight: "600",
                        width: isMobile ? "100%" : "auto",
                    }}
                >
                    + Add Employee
                </button>
            </div>

            {/* Employee Count Card */}
            <div
                style={{
                    background: "#ffffff",
                    padding: "20px",
                    borderRadius: "10px",
                    border: "1px solid #e5e7eb",
                    borderLeft: "5px solid #2563eb",
                    marginBottom: "25px",
                    width: "100%",
                    maxWidth: "260px",
                    boxSizing: "border-box",
                }}
            >
                <p style={{ color: "#6b7280", margin: 0 }}>
                    Total Employees
                </p>

                <h2 style={{ color: "#2563eb", marginBottom: 0 }}>
                    {loading ? "..." : employees.length}
                </h2>
            </div>

            {/* Main Table Container */}
            <div
                style={{
                    background: "#ffffff",
                    borderRadius: "12px",
                    padding: "clamp(12px, 2.5vw, 22px)",
                    border: "1px solid #e5e7eb",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
                    minWidth: 0,
                    boxSizing: "border-box",
                }}
            >
                <h2
                    style={{
                        marginTop: 0,
                        color: "#1f2937",
                        fontSize: "clamp(18px, 3vw, 22px)",
                    }}
                >
                    All Employees
                </h2>

                {/* Search and Filters */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: isMobile
                            ? "1fr"
                            : "minmax(200px, 1fr) auto auto",
                        gap: "12px",
                        marginBottom: "20px",
                    }}
                >
                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            ...controlStyle,
                            width: "100%",
                        }}
                    />

                    <select
                        value={selectedDepartment}
                        onChange={(e) =>
                            setSelectedDepartment(e.target.value)
                        }
                        style={controlStyle}
                    >
                        <option value="All">All Departments</option>

                        {departments.map((department) => (
                            <option key={department} value={department}>
                                {department}
                            </option>
                        ))}
                    </select>

                    <select
                        value={employeesPerPage}
                        onChange={(e) => {
                            setEmployeesPerPage(e.target.value);
                            setCurrentPage(1);
                        }}
                        style={controlStyle}
                    >
                        <option value="5">Show 5</option>
                        <option value="10">Show 10</option>
                        <option value="20">Show 20</option>
                        <option value="All">Show All</option>
                    </select>
                </div>

                {/* Employee Table */}
                {loading ? (
                    <p style={{ padding: "20px", color: "#6b7280" }}>
                        Loading employees...
                    </p>
                ) : (
                    <div
                        style={{
                            width: "100%",
                            overflowX: "auto",
                            WebkitOverflowScrolling: "touch",
                            borderRadius: "8px",
                        }}
                    >
                        <table
                            style={{
                                width: "100%",
                                borderCollapse: "collapse",
                                minWidth: "750px",
                            }}
                        >
                            <thead>
                                <tr>
                                    <th style={thStyle}>ID</th>

                                    {[
                                        ["name", "Name"],
                                        ["email", "Email"],
                                        ["department", "Department"],
                                        ["salary", "Salary"],
                                    ].map(([key, label]) => (
                                        <th
                                            key={key}
                                            style={{
                                                ...thStyle,
                                                cursor: "pointer",
                                            }}
                                            onClick={() => handleSort(key)}
                                        >
                                            {label}{" "}
                                            {sortConfig.key === key
                                                ? sortConfig.direction === "asc"
                                                    ? "↑"
                                                    : "↓"
                                                : "↕"}
                                        </th>
                                    ))}

                                    <th style={thStyle}>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {currentEmployees.length > 0 ? (
                                    currentEmployees.map((employee, index) => (
                                        <tr key={employee._id}>
                                            <td style={tdStyle}>
                                                {indexOfFirstEmployee + index + 1}
                                            </td>

                                            <td style={tdStyle}>
                                                <strong>{employee.name}</strong>
                                            </td>

                                            <td style={tdStyle}>
                                                {employee.email}
                                            </td>

                                            <td style={tdStyle}>
                                                <span
                                                    style={{
                                                        background: "#eff6ff",
                                                        color: "#1d4ed8",
                                                        padding: "5px 10px",
                                                        borderRadius: "20px",
                                                        fontSize: "12px",
                                                    }}
                                                >
                                                    {employee.department}
                                                </span>
                                            </td>

                                            <td style={tdStyle}>
                                                {employee.salary}
                                            </td>

                                            <td style={tdStyle}>
                                                <div
                                                    style={{
                                                        display: "flex",
                                                        gap: "8px",
                                                    }}
                                                >
                                                    <button
                                                        onClick={() =>
                                                            navigate(`/edit/${employee._id}`)
                                                        }
                                                        style={{
                                                            ...actionButton,
                                                            background: "#dbeafe",
                                                            color: "#1d4ed8",
                                                        }}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            handleDelete(employee._id)
                                                        }
                                                        style={{
                                                            ...actionButton,
                                                            background: "#fee2e2",
                                                            color: "#b91c1c",
                                                        }}
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            style={{
                                                ...tdStyle,
                                                textAlign: "center",
                                                padding: "35px",
                                                color: "#6b7280",
                                            }}
                                        >
                                            No employees found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Pagination */}
                {!loading && sortedEmployees.length > 0 && (
                    <div
                        style={{
                            display: "flex",
                            flexDirection: isMobile ? "column" : "row",
                            justifyContent: "space-between",
                            alignItems: isMobile ? "stretch" : "center",
                            flexWrap: "wrap",
                            gap: "12px",
                            marginTop: "22px",
                        }}
                    >
                        <p
                            style={{
                                color: "#6b7280",
                                fontSize: "13px",
                                margin: 0,
                            }}
                        >
                            Showing {indexOfFirstEmployee + 1} to{" "}
                            {Math.min(
                                indexOfFirstEmployee + pageSize,
                                sortedEmployees.length
                            )}{" "}
                            of {sortedEmployees.length} employees
                        </p>

                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: isMobile
                                    ? "space-between"
                                    : "flex-end",
                                gap: "6px",
                                flexWrap: "wrap",
                            }}
                        >
                            <button
                                onClick={() =>
                                    setCurrentPage((prev) =>
                                        Math.max(prev - 1, 1)
                                    )
                                }
                                disabled={currentPage === 1}
                                style={{
                                    padding: "9px 12px",
                                    border: "1px solid #d1d5db",
                                    borderRadius: "6px",
                                    background: "#ffffff",
                                    cursor: "pointer",
                                }}
                            >
                                Previous
                            </button>

                            <span
                                style={{
                                    padding: "9px 4px",
                                    fontSize: "13px",
                                    whiteSpace: "nowrap",
                                }}
                            >
                                Page {currentPage} of {totalPages}
                            </span>

                            <button
                                onClick={() =>
                                    setCurrentPage((prev) =>
                                        Math.min(prev + 1, totalPages)
                                    )
                                }
                                disabled={currentPage === totalPages}
                                style={{
                                    padding: "9px 12px",
                                    border: "1px solid #d1d5db",
                                    borderRadius: "6px",
                                    background: "#ffffff",
                                    cursor: "pointer",
                                }}
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default EmployeeList;

