import { Router } from "express";
let router = Router();
import { userRegister } from "../CONTROLLER/userRegister.js";

router.post('/user/register',userRegister);

export default router