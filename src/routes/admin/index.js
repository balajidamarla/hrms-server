import express from "express";
import employeeRoutes from "./employeeRoutes.js";
import attendanceRoutes from "./attendanceRoutes.js";
import leaveRoutes from "./leaveRoutes.js";

import authRoutes from "./authRoutes.js";
import { authMiddleware, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", (req, res) => res.json({ message: "API working" }));

// Auth routes
router.use("/auth", authRoutes);

// Protected routes
router.use("/employees", authMiddleware, isAdmin, employeeRoutes);
router.use("/attendance", authMiddleware, attendanceRoutes);
router.use("/leaves", authMiddleware, leaveRoutes);

export default router;
