import { authService } from "../services/auth.service.js";

export const authController = {};

authController.register = async (req, res) => {
  // console.log("authController");
  await authService.register(req.body);
  res.status(201).json({ message: "user registered successfully" });
};
