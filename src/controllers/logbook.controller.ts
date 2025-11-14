import { Logbook } from "../models/logbook.model";
import { LogbookService } from "../services/logbook.service";
import { NextFunction, Request,Response } from "express";
import { validate } from "class-validator";
import { AppError } from "../error/app.error";


export class LogbookController{

    logbookService:LogbookService;
    constructor() {
        this.logbookService = new LogbookService();
    }

    async insertLogbook(request:Request,response:Response,next:NextFunction):Promise<void>{
       try{
        let logbook=new Logbook(request.body.id,request.body.unit_no,request.body.topic,request.body.teaching_learning_activites,request.body.teaching_materials,request.body.no_of_students,request.body.remarks);
        const errors = await validate(logbook);
        if(errors.length>0){
            const validationError:Record<string,string>={};
            for(const err of errors){
                if(err.constraints){
                    const message = Object.values(err.constraints);
                    if(message.length>0 && typeof message[0]==="string"){
                        validationError[err.property]=message[0];
                    }
                }
            
            }
            throw new AppError("validation failed",400,validationError);
        }


        const result= await this.logbookService.insertQuery(request.body);
        response.status(201).json({
            message:"Successully inserted",
            data:result
        });
    }catch(error){
        next(error);
    }

    }

}
