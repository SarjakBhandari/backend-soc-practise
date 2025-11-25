import { z } from 'zod';

export const UserSchema= z.object({
    id: z.string().min(1,{message:"ID is mandatory"}),
    username:z.string().min(1,{message:"Username is mandatory"}),
    email:z.string().min(1,{message:"Email is mandatory"}),
    name:z.string().min(1,{message:"Name is mandatory"}),
    age:z.int().optional()
});

export type User = z.infer<typeof UserSchema>;