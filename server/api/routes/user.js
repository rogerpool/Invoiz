import { Router } from "express";
import controlJwt from "../middleware/controlJwt.js";
import { registerUser, loginUser, currentUser } from '../controllers/user/index.js';
import { forgetPassword , resetPassword } from "../controllers/user/auth/forgotPass.js";
import { getAllUsers } from "../controllers/user/auth/allUsers.js";
import multer from "multer";
import { activeUser } from "../controllers/user/auth/activeUser.js";

const upload = multer();
// const upload = multer({ storage: multer.memoryStorage() });
const router = Router();

router.post("/register", upload.none(), registerUser);
router.post('/login', loginUser);
router.get('/me', controlJwt, currentUser);
router.get('/all', getAllUsers)
router.patch('/active/:id', activeUser)
// router.post('/forgetPassword', forgetPassword);
// router.put('/resetPassword/', resetPassword);

export default router;