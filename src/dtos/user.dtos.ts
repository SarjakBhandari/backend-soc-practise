import z from "zod";
import { UserSchema } from "../types/user.types";

export const CreateUserDto= UserSchema.pick({id:true,username:true,email:true,name:true,age:true})
export type CreateUserDto= z.infer<typeof CreateUserDto>;

