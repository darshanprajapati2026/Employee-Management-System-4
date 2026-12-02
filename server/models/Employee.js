import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    id: {
        type: Number,
        unique: true,
    },
    name: String,
    email: String,
    department: String,
    salary: Number,
});

export default mongoose.model("Employee", employeeSchema);