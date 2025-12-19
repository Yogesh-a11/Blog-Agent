import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { createBlog } from "../controllers/blogController.js";

const router = Router();

router.post('/create-blog',auth, createBlog)

export default router