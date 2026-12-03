import { useNavigate } from "react-router-dom";
import { useState } from "react";

function AddEmployee() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        department: "",
        salary: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const response = await fetch("http://localhost:5000/employees", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
            },
            body: JSON.stringify(formData),
        });

        // Inside handleSubmit
        if (response.ok) {
            alert("Employee added successfully!");
            navigate("/employees");

            setFormData({
                name: "",
                email: "",
                department: "",
                salary: "",
            });
        } else {
            alert("Failed to add employee.");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
                required
            />

            <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                required
            />

            <input
                type="text"
                name="department"
                value={formData.department}
                onChange={handleChange}
                placeholder="Department"
                required
            />

            <input
                type="number"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                placeholder="Salary"
                required
            />

            <button type="submit">Add Employee</button>
        </form>
    );
}

export default AddEmployee; 