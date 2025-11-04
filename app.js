import express from "express";
import cors from "cors";
// import employeeRoutes from "./routes/employeeRoutes.js";
import employeeRoutes from "./src/routes/admin/employeeRoutes.js";
import attendanceRoutes from "./src/routes/admin/attendanceRoutes.js";
// import attendanceListRoutes from "./routes/attendanceListRoute.js";
import attendanceTableRoutes from "./src/routes/admin/attendanceTableRoutes.js";
import authRoutes from "./src/routes/admin/auth.js";

import employeeSpecificRoutes from "./src/routes/employee.js";

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173", // React dev server
    credentials: true, // allow cookies/sessions if needed
  })
);
app.use(express.json());

//API
app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/attendance", attendanceRoutes);
// app.use("/api/attendanceList", attendanceListRoutes);
app.use("/api/attendanceTable", attendanceTableRoutes);

app.use("/api/attendence/employees", employeeSpecificRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on port http:localhost:${PORT}`)
);
