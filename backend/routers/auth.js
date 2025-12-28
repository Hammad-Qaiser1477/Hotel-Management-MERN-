import express from "express";
import { signup, login, getMe } from "../controllers/AuthController.js";
import { verifyToken, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/signup", signup);
router.post("/login", login);

// Protected route
router.get("/me", verifyToken, getMe);

// RBAC examples
router.get("/admin-dashboard", verifyToken, authorizeRoles("Admin"), (req, res) => {
  res.json({ message: "Welcome Admin!" });
});

router.get("/manager-dashboard", verifyToken, authorizeRoles("Admin", "Manager"), (req, res) => {
  res.json({ message: "Welcome Manager!" });
});

export default router;