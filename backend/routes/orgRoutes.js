import express from "express";
import { checkAuth, loginUser, registerUser } from "../controller/orgController.js";
import authmiddleware from "../middleware/authUser.js";

const orgRouter = express.Router();

orgRouter.post('/login', loginUser);
orgRouter.post('/signup', registerUser);
orgRouter.get('/check', authmiddleware, checkAuth);

export default orgRouter;