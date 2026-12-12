import { Router } from "express";
import { getUser, updateUser, changePassword } from "../controllers/userController.js";

const router = Router();

router.get("/:id", getUser);
router.put("/:id", updateUser);
router.put("/:id/password", changePassword);

export default router;
