require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

/* ===========================
   CORS Configuration
=========================== */

const allowedOrigins = [
  "http://localhost:5173",
  "https://vercel-frontend-nine-ruddy.vercel.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests without origin (Postman etc.)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

/* ===========================
   Middlewares
=========================== */

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());

/* ===========================
   Routes
=========================== */

const userRouter = require("./src/routes/user.routes");
const goalRouter = require("./src/routes/goal.routes");
const sessionRouter = require("./src/routes/session.routes");
const adminRouter = require("./src/routes/admin.routes");

app.use("/api/v1/users", userRouter);
app.use("/api/v1/goals", goalRouter);
app.use("/api/v1/sessions", sessionRouter);
app.use("/api/admin", adminRouter);

/* ===========================
   Health Check
=========================== */

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Learnix API is running 🚀",
  });
});

module.exports = { app };