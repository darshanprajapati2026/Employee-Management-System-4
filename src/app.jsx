
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";

import Dashboard from "./pages/Dashboard";
import EmployeeList from "./pages/EmployeeList";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminProfile from "./pages/AdminProfile";
import API_URL from "./api";

function App() {
    useEffect(() => {
        fetch(`${API_URL}/`)
            .then((res) => res.text())
            .then((data) => console.log(data))
            .catch((err) => console.error(err));
    }, []);

    return (
        <BrowserRouter>
            <Routes>
                {/* Public Route */}
                <Route path="/login" element={<Login />} />

                {/* Protected Admin Routes */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/employees" element={<EmployeeList />} />
                    <Route path="/add" element={<AddEmployee />} />
                    <Route path="/edit/:id" element={<EditEmployee />} />
                    <Route path="/profile" element={<AdminProfile />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
