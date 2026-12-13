import express, {type Request, type Response,type NextFunction} from "express";
import {StatusCodes} from "http-status-codes";
import {signupSchema} from "../validators/auth.schema";
import bcrypt from "bcrypt";
import {addUser,getUserByEmail} from "../repo/User/user.repository";


export const signup = async (req: Request, res: Response, next: NextFunction) => {
    try{

        const result = await signupSchema.safeParse(req.body);

        if (!result.success) {
            res.status(400).json({
                message: "Email and password are required"
            });
            return;
        }

        const {name, email, password,username} = result.data;
        const emailExists = await getUserByEmail(email);
        if(emailExists !== null){
           return  res.status(StatusCodes.CONFLICT).json({message:"Email already exists"});
        }
        const passwordHash:string = await bcrypt.hash(password, 12);

        const user = await addUser(name,email,passwordHash,username);

        res.status(StatusCodes.CREATED).json({
            message: "User created successfully",
            user
        });


    }catch(err){
        next(err);
    }
}