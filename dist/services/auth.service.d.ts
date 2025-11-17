import { UserAuth } from "../models/auth.model";
export declare class AuthService {
    findUserByEmail(email: string): Promise<UserAuth>;
    insertQuery(userAuth: Omit<UserAuth, "id">): Promise<UserAuth>;
}
//# sourceMappingURL=auth.service.d.ts.map