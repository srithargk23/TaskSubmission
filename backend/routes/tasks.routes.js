import { Router } from "express";
import auth from "../middleware/auth.middleware.js";
import upload from "../middleware/upload.middleware.js";
import { getTasks, createTask, updateTask, deleteTask } from "../controllers/tasks.controller.js";

const router = Router();

router.get("/", auth, getTasks);
router.post("/", auth, upload.single("attachment"), createTask);
router.put("/:id", auth, upload.single("attachment"), updateTask);
router.delete("/:id", auth, deleteTask);

export default router;
