import { LogbookController } from "../controllers/logbook.controller";
import {Router} from "express";

const router=Router();
let logbookController = new LogbookController();

router.post("/",(request,response,next)=>{

    logbookController.insertLogbook(request,response,next);
});

export default router;