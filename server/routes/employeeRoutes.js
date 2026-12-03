import express from "express";
import Employee from "../models/Employee.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all Employee APIs (Admin Login Required)
router.use(authMiddleware);

// GET /employees - View all employees
router.get("/", async (req, res) => {
    try {
        const employees = await Employee.find();
        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({
            message: "Error fetching employees",
            error: error.message,
        });
    }
});

// POST /employees - Add a new employee
router.post("/", async (req, res) => {
    try {
        const lastEmployee = await Employee.findOne().sort({ id: -1 });

        const nextId = lastEmployee ? lastEmployee.id + 1 : 1;

        const employee = new Employee({
            id: nextId,
            ...req.body,
        });

        await employee.save();

        res.status(201).json(employee);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET /employees/:id - Get one employee by ID
router.get("/:id", async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);

        if (!employee) {
            return res.status(404).json({ message: "Employee not found" });
        }

        res.json(employee);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// PUT /employees/:id - Update an existing employee
router.put("/:id", async (req, res) => {
    try {
        const updatedEmployee = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!updatedEmployee) {
            return res.status(404).json({
                message: "Employee not found",
            });
        }

        res.status(200).json(updatedEmployee);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// DELETE /employees/:id - Delete an employee
router.delete("/:id", async (req, res) => {
    try {
        const deletedEmployee = await Employee.findByIdAndDelete(req.params.id);

        if (!deletedEmployee) {
            return res.status(404).json({
                message: "Employee not found",
            });
        }

        res.status(200).json({
            message: "Employee deleted successfully",
            employee: deletedEmployee,
        });
    } catch (error) {
        res.status(500).json({
            message: "Error deleting employee",
            error: error.message,
        });
    }
});

export default router;










// import express from "express";
// import Employee from "../models/Employee.js";

// const router = express.Router();

// // GET /employees - View all employees
// router.get("/", async (req, res) => {
//     try {
//         const employees = await Employee.find();
//         res.status(200).json(employees);
//     } catch (error) {
//         res.status(500).json({
//             message: "Error fetching employees",
//             error: error.message,
//         });
//     }
// });

// // POST /employees - Add a new employee

// router.post("/", async (req, res) => {
//     try {
//         // Find the employee with the highest numeric id
//         const lastEmployee = await Employee.findOne().sort({ id: -1 });

//         const nextId = lastEmployee ? lastEmployee.id + 1 : 1;

//         const employee = new Employee({
//             id: nextId,
//             ...req.body,
//         });

//         await employee.save();

//         res.status(201).json(employee);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// });

// // GET /employees/:id - Get one employee by ID

// router.get("/:id", async (req, res) => {
//     try {
//         const employee = await Employee.findById(req.params.id);

//         if (!employee) {
//             return res.status(404).json({ message: "Employee not found" });
//         }

//         res.json(employee);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// });

// // PUT /employees/:id - Update an existing employee
// router.put("/:id", async (req, res) => {
//     try {
//         const updatedEmployee = await Employee.findByIdAndUpdate(
//             req.params.id,
//             req.body,
//             {
//                 new: true,
//                 runValidators: true,
//             }
//         );

//         if (!updatedEmployee) {
//             return res.status(404).json({
//                 message: "Employee not found",
//             });
//         }

//         res.status(200).json(updatedEmployee);
//     } catch (error) {
//         res.status(500).json({
//             message: error.message,
//         });
//     }
// });

// // DELETE /employees/:id - Delete an employee
// router.delete("/:id", async (req, res) => {
//     try {
//         const deletedEmployee = await Employee.findByIdAndDelete(req.params.id);

//         if (!deletedEmployee) {
//             return res.status(404).json({
//                 message: "Employee not found",
//             });
//         }

//         res.status(200).json({
//             message: "Employee deleted successfully",
//             employee: deletedEmployee,
//         });
//     } catch (error) {
//         res.status(500).json({
//             message: "Error deleting employee",
//             error: error.message,
//         });
//     }
// });

// export default router;

