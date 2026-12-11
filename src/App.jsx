import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/login";
import Dashboard from "./pages/Dashboard";
import EmployeeList from "./pages/EmployeeList";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";
import AdminProfile from "./pages/AdminProfile";
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* Admin-only pages */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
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









// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { useEffect } from "react";
// import Dashboard from "./pages/Dashboard";
// import EmployeeList from "./pages/EmployeeList";
// import AddEmployee from "./pages/AddEmployee";
// import EditEmployee from "./pages/EditEmployee";
// import Login from "./pages/login";
// import ProtectedRoute from "./components/ProtectedRoute";
// import AdminProfile from "./pages/AdminProfile";
// import API_URL from "./api";

// function App() {
//   useEffect(() => {
//     fetch(`${API_URL}/`)
//       .then((res) => res.text())
//       .then((data) => console.log(data))
//       .catch((err) => console.error(err));
//   }, []);

//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Public Route */}
//         <Route path="/login" element={<Login />} />

//         {/* Protected Admin Routes */}
//         <Route element={<ProtectedRoute />}>
//           <Route path="/" element={<Dashboard />} />
//           <Route path="/employees" element={<EmployeeList />} />
//           <Route path="/add" element={<AddEmployee />} />
//           <Route path="/edit/:id" element={<EditEmployee />} />
//           <Route path="/profile" element={<AdminProfile />} />
//         </Route>
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;
