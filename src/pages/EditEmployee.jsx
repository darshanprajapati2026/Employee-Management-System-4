import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditEmployee() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        department: "",
        salary: "",
    });

    // Load employee data
    useEffect(() => {

        fetch(`http://localhost:5000/employees/${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
            },
        })
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Failed to fetch employee");
                }
                return res.json();
            })
            .then((data) => setEmployee(data))
            .catch((err) => console.error(err));

    }, [id]);

    const handleChange = (e) => {
        setEmployee({
            ...employee,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const response = await fetch(
            `http://localhost:5000/employees/${id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
                },
                body: JSON.stringify(employee),
            }
        );

        if (response.ok) {
            alert("Employee updated successfully!");
            navigate("/employees");
        } else {
            alert("Failed to update employee.");
        }
    };

    return (
        <div>
            <h2>Edit Employee</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={employee.name}
                    onChange={handleChange}
                />
                <br /><br />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={employee.email}
                    onChange={handleChange}
                />
                <br /><br />

                <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    value={employee.department}
                    onChange={handleChange}
                />
                <br /><br />

                <input
                    type="number"
                    name="salary"
                    placeholder="Salary"
                    value={employee.salary}
                    onChange={handleChange}
                />
                <br /><br />

                <button type="submit">Update Employee</button>
            </form>
        </div>
    );
}

export default EditEmployee;