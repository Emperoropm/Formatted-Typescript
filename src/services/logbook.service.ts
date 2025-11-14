import {pool2} from "../config/database";
import { logbookSql } from "../sql/logbook.sql";
import { Logbook } from "../models/logbook.model";

export class LogbookService{

    async insertQuery(logbook:Omit<Logbook,"id">):Promise<Logbook>{
        const result = await pool2.query(logbookSql.insert,[logbook.unit_no,logbook.topic,logbook.teaching_learning_activites,logbook.teaching_materials,logbook.no_of_students,logbook.remarks]);
        return result.rows[0];
    }
}