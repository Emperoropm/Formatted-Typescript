import { LogbookService } from "../services/logbook.service";
import { NextFunction, Request, Response } from "express";
export declare class LogbookController {
    logbookService: LogbookService;
    constructor();
    insertLogbook(request: Request, response: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=logbook.controller.d.ts.map