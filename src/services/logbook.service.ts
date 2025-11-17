import { pool2 } from "../config/database";
import { logbookSql } from "../sql/logbook.sql";
import { Logbook } from "../models/logbook.model";

export class LogbookService {

    async insertQuery(logbook: Omit<Logbook, "id">): Promise<Logbook> {
        const result = await pool2.query(logbookSql.insert, [logbook.unit_no, logbook.topic, logbook.teaching_learning_activites, logbook.teaching_materials, logbook.no_of_students, logbook.remarks]);
        return result.rows[0];
    }

    async updateQuery(logbook: Logbook): Promise<Logbook> {
        const result = await pool2.query(logbookSql.update, [logbook.unit_no, logbook.topic, logbook.teaching_learning_activites, logbook.teaching_materials, logbook.no_of_students, logbook.remarks, logbook.id]);
        return result.rows[0];
    }

    async deleteQuery(logbook: Logbook): Promise<void> {
        const result = await pool2.query(logbookSql.delete, [logbook.id]);
    }

    async getAllQuery(logbook: Logbook): Promise<Logbook[]> {
        const result = await pool2.query(logbookSql.getAll);
        return result.rows[0];
    }
}