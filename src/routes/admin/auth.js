import express from "express";
import bcrypt from "bcryptjs";
import { prisma } from "../../utils/prismaClient.js";
import { generateToken } from "../../utils/jwt.js";

const router = express.Router();

// Admin registration (optional)
router.post("/register", async (req, res) => {
  const { fullName, email, password, role } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { fullName, email, password: hashedPassword, role },
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Login endpoint (admin or employee)
// POST /api/auth/login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. Check admin table first
    let user = await prisma.user.findUnique({ where: { email } });
    let role = "admin";

    // 2. If not found, check employee table
    if (!user) {
      user = await prisma.employee.findUnique({ where: { email } });
      role = "employee";
    }

    if (!user) return res.status(404).json({ message: "User not found" });

    // 3. Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    // 4. Generate JWT
    const token = generateToken({ id: user.id, role });

    // 5. Send response
    res.json({
      token,
      role,
      fullName: user.fullName,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});


export default router;
