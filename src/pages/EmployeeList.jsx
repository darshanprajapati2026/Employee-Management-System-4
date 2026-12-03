import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();
    const [selectedDepartment, setSelectedDepartment] = useState("All");
    const [sortConfig, setSortConfig] = useState({
        key: "",
        direction: "asc",
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [employeesPerPage, setEmployeesPerPage] = useState(5);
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
            .then((data) => setEmployees(data))
            .catch((err) => console.error(err));

    }, []);

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (!confirmed) {
            return;
        }
        try {
            const response = await fetch(
                `http://localhost:5000/employees/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
                    },
                }
            );

            if (response.ok) {
                // Remove the deleted employee from the UI
                setEmployees((prevEmployees) =>
                    prevEmployees.filter((emp) => emp._id !== id)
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
    // Search employees by name or email (Combine search and department filtering)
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

    const sortedEmployees = [...filteredEmployees].sort((a, b) => {
        if (!sortConfig.key) return 0;

        let valueA = a[sortConfig.key];
        let valueB = b[sortConfig.key];

        // Handle strings
        if (typeof valueA === "string") {
            valueA = valueA.toLowerCase();
            valueB = valueB.toLowerCase();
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
    };

    // const sortedEmployees = [...filteredEmployees].sort(...);

    const indexOfLastEmployee = currentPage * employeesPerPage;
    const indexOfFirstEmployee = indexOfLastEmployee - employeesPerPage;

    const currentEmployees = sortedEmployees.slice(
        indexOfFirstEmployee,
        indexOfLastEmployee
    );

    const totalPages = Math.max(
        1,
        Math.ceil(sortedEmployees.length / employeesPerPage)
    );

    useEffect(() => {
        setCurrentPage(1);
    }, [
        searchTerm,
        selectedDepartment,
        sortConfig.key,
        sortConfig.direction,
    ]);

    return (
        <div style={{ padding: "20px" }}>

            <h2>Employee List</h2>

            <div
                style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                    marginBottom: "20px",
                    flexWrap: "wrap",
                }}
            >
                <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ padding: "8px", width: "300px" }}
                />

                <select
                    value={selectedDepartment}
                    onChange={(e) => setSelectedDepartment(e.target.value)}
                    style={{ padding: "8px" }}
                >
                    <option value="All">All Departments</option>
                    <option value="IT">IT</option>
                    <option value="HR">HR</option>
                    <option value="Finance">Finance</option>
                    <option value="Sales">Sales</option>
                </select>

                <label>
                    Show:
                    <select
                        value={employeesPerPage}
                        onChange={(e) => {
                            const value =
                                e.target.value === "All"
                                    ? Math.max(sortedEmployees.length, 1)
                                    : Number(e.target.value);

                            setEmployeesPerPage(value);
                            setCurrentPage(1);
                        }}
                        style={{ marginLeft: "5px", padding: "4px" }}
                    >
                        <option value="All">All</option>
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                    </select>
                </label>
            </div>

            <table border="1" cellPadding="10" style={{ width: "100%" }}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th
                            onClick={() => handleSort("name")}
                            style={{ cursor: "pointer" }}
                        >
                            Name{" "}
                            {sortConfig.key === "name"
                                ? sortConfig.direction === "asc"
                                    ? "↑"
                                    : "↓"
                                : ""}
                        </th>
                        <th>Email</th>
                        <th
                            onClick={() => handleSort("department")}
                            style={{ cursor: "pointer" }}
                        >
                            Department{" "}
                            {sortConfig.key === "department"
                                ? sortConfig.direction === "asc"
                                    ? "↑"
                                    : "↓"
                                : ""}
                        </th>
                        <th
                            onClick={() => handleSort("salary")}
                            style={{ cursor: "pointer" }}
                        >
                            Salary{" "}
                            {sortConfig.key === "salary"
                                ? sortConfig.direction === "asc"
                                    ? "↑"
                                    : "↓"
                                : ""}
                        </th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredEmployees.length > 0 ? (
                        currentEmployees.map((employee, index) => (
                            <tr key={employee._id}>
                                <td>{indexOfFirstEmployee + index + 1}</td> {/* Serial number */}
                                <td>{employee.name}</td>
                                <td>{employee.email}</td>
                                <td>{employee.department}</td>
                                <td>{employee.salary}</td>
                                <td>
                                    <button onClick={() => navigate(`/edit/${employee._id}`)}>
                                        Edit
                                    </button>
                                    <button onClick={() => handleDelete(employee._id)}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5">No employees found.</td>
                        </tr>
                    )}
                </tbody >
            </table >
            <div style={{ marginTop: "20px" }}>
                <button
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                >
                    Previous
                </button>
                <span style={{ margin: "0 10px" }}>
                    Page {currentPage} of {totalPages}
                </span>
                <button
                    onClick={() =>
                        setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                    }
                    disabled={currentPage === totalPages}
                >
                    Next
                </button>
            </div>
        </div >
    );
}

export default EmployeeList;