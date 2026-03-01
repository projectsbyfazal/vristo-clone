import express from "express";
import { getUser, loginUser, registerUser } from "../controller/users.js";
import auth from "../middleware/auth.js";
const router = express.Router();

router.post("/user/register", registerUser);
router.post("/user/login", loginUser);

router.get("/getUser", auth, getUser);

export default router;
