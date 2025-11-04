// routes/admin.js
import express from "express";
import { authenticate, authorizeRoles } from "../utils/jwt.js";

const router = express.Router();

// Admin dashboard
router.get("/admin/home", authenticate, authorizeRoles("admin"), (req, res) => {
  res.json({ message: "Welcome Admin!", user: req.user });
});

export default router;
