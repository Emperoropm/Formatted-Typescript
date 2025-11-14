import {Router} from "express";
import { Usercontroller } from "../controllers/user.controler";


const router=Router();
let userController =new Usercontroller();
router.post("/",(request,response)=>{
    userController.registerUser(request,response);
});

router.post("/login",(request,response)=>{
userController.loginUser(request,response);
});

export default router;