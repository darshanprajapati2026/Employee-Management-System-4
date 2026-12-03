
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/User.js";

dotenv.config({ path: "./server/.env" });

const createAdmin = async () => {
    try {
        // Check environment variables
        const { MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

        if (!MONGO_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
            throw new Error("Missing required environment variables");
        }

        // Connect to MongoDB
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB Connected");

        const email = ADMIN_EMAIL.toLowerCase().trim();

        // Check whether Admin already exists
        const existingAdmin = await User.findOne({ email });

        if (existingAdmin) {
            console.log("Admin account already exists:", email);
            return;
        }

        // Hash Admin password
        const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12);

        // Create Admin account
        const admin = await User.create({
            email,
            password: hashedPassword,
            role: "admin",
        });

        console.log("Admin account created successfully!");
        console.log("Admin Email:", admin.email);

    } catch (error) {
        console.error("Admin Creation Error:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();
