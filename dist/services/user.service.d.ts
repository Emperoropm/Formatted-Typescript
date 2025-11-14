import { User } from "../models/user.model";
export declare class UserService {
    registerUser(user: Omit<User, "id">): Promise<User>;
    loginUser(user: Omit<User, "id">): Promise<void>;
}
//# sourceMappingURL=user.service.d.ts.map