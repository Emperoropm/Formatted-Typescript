import {User} from "../models/user.model";
import {pool2} from "../config/database";
import { userSql } from "../sql/user.sql";

export class UserService{

    async registerUser(user: Omit<User,"id">):Promise<User>{
        const result= await pool2.query(userSql.registerQuery,[user.username,user.password]);
        return result.rows[0];
    }

    async loginUser(user:Omit<User,"id">):Promise<void>{
        const result = await pool2.query(userSql.loginQuery,[user.username]);
        
  if (result.rows.length === 0) {
    throw new Error("User not found");
  }

  const dbUser = result.rows[0];

 if(user.password!==dbUser.password){
    throw new Error("Invalid Username or password");
 }

  console.log("Login successful for user:", dbUser.username);
  return dbUser;
    }
}