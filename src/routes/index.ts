import { Router } from "express";
import { authRoutes } from "../modules/auth/auth.route";
import { leadRoutes } from "../modules/lead/lead.route";

const router = Router();

router.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "DocCloser lead API is running",
    data: null,
  });
});

router.use("/auth", authRoutes);
router.use("/leads", leadRoutes);

export const appRoutes = router;
