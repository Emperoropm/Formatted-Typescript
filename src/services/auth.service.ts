import { pool2 } from "../config/database";
import { AppError } from "../error/app.error";
import { UserAuth } from "../models/auth.model";
import { User } from "../models/user.model";
import { authSql } from "../sql/auth.sql";
import bcrypt from "bcryptjs";
export class AuthService {

    async findUserByEmail(email: string): Promise<UserAuth> {
        const result = await pool2.query(authSql.findUserByEmail, [email]);
        return result.rows[0];
    }

    async insertQuery(userAuth: Omit<UserAuth, "id">): Promise<UserAuth> {

        const user: UserAuth = await this.findUserByEmail(userAuth.email!);

        if (user) throw new AppError("Email already registered", 409, { email: "The email is already used" });

        const hashPassword = await bcrypt.hash(userAuth.password!, 10);

        const result = await pool2.query(authSql.insert, [userAuth.name, userAuth.email, hashPassword, userAuth.role]);
        return result.rows[0];
    }

}
