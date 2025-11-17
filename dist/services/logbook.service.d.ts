import { Logbook } from "../models/logbook.model";
export declare class LogbookService {
    insertQuery(logbook: Omit<Logbook, "id">): Promise<Logbook>;
    updateQuery(logbook: Logbook): Promise<Logbook>;
    deleteQuery(logbook: Logbook): Promise<void>;
    getAllQuery(logbook: Logbook): Promise<Logbook[]>;
}
//# sourceMappingURL=logbook.service.d.ts.map