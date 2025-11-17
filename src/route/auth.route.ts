import { AuthController } from "../controllers/auth.controller";

import { Router } from "express";

const router =Router();

let authController =new AuthController();

router.post("/",(request,response,next)=>{
    authController.insertUser(request,response,next);
});

export default router;