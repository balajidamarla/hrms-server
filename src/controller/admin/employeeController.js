import { prisma } from "../../utils/prismaClient.js"; // make sure you have prismaClient.js
// prismaClient.js => import { PrismaClient } from "@prisma/client"; const prisma = new PrismaClient(); export default prisma;
import bcrypt from "bcryptjs";
//
// Get all employees
//
export const getEmployees = async (req, res) => {
  try {
    const search = req.query.search ? String(req.query.search) : "";

    const employees = await prisma.employee.findMany({
      where: search
        ? {
            fullName: {
              contains: search, // no mode here
            },
          }
        : {}, // all employees if no search
    });

    res.json(employees);
  } catch (err) {
    console.error("Error fetching employees:", err.message);
    res.status(500).json({ error: "Failed to fetch employees" });
  }
};

//
// Get employee by ID
//
export const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await prisma.employee.findUnique({
      where: { id: parseInt(id) },
    });

    if (!employee) return res.status(404).json({ error: "Employee not found" });

    res.json(employee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//
// Create new employee
//
export const createEmployee = async (req, res) => {
  try {
    let data = req.body;

    // Hardcode role as "employee"
    data.role = "employee";

    // Hash password before saving
    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }

    // Convert string dates to Date objects
    if (data.dob) data.dob = new Date(data.dob);
    if (data.dateOfJoining) data.dateOfJoining = new Date(data.dateOfJoining);

    const employee = await prisma.employee.create({
      data,
    });

    res.status(201).json(employee);
  } catch (err) {
    console.error("Error creating employee:", err.message);
    res.status(500).json({ error: err.message });
  }
};

//
// Update employee
//
export const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    let data = req.body;

    if (data.dob) data.dob = new Date(data.dob);
    if (data.dateOfJoining) data.dateOfJoining = new Date(data.dateOfJoining);

    const employee = await prisma.employee.update({
      where: { id: parseInt(id) },
      data,
    });

    res.json(employee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//
// Delete employee
//
export const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.employee.delete({
      where: { id: parseInt(id) },
    });

    res.json({ message: "Employee deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
