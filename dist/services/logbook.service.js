"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogbookService = void 0;
const database_1 = require("../config/database");
const logbook_sql_1 = require("../sql/logbook.sql");
class LogbookService {
    async insertQuery(logbook) {
        const result = await database_1.pool2.query(logbook_sql_1.logbookSql.insert, [logbook.unit_no, logbook.topic, logbook.teaching_learning_activites, logbook.teaching_materials, logbook.no_of_students, logbook.remarks]);
        return result.rows[0];
    }
    async updateQuery(logbook) {
        const result = await database_1.pool2.query(logbook_sql_1.logbookSql.update, [logbook.unit_no, logbook.topic, logbook.teaching_learning_activites, logbook.teaching_materials, logbook.no_of_students, logbook.remarks, logbook.id]);
        return result.rows[0];
    }
    async deleteQuery(logbook) {
        const result = await database_1.pool2.query(logbook_sql_1.logbookSql.delete, [logbook.id]);
    }
    async getAllQuery(logbook) {
        const result = await database_1.pool2.query(logbook_sql_1.logbookSql.getAll);
        return result.rows[0];
    }
}
exports.LogbookService = LogbookService;
//# sourceMappingURL=logbook.service.js.map