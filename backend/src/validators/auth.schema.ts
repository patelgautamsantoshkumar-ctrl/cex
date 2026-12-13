import {z} from "zod";

export const signupSchema = z.object({
    email: z.email(),
    password: z.string().min(8),
    name: z.string().min(1),
    username: z.string().min(5),
});

export const signinSchema = z.object({
    email: z.email(),
    password: z.string().min(8),

});