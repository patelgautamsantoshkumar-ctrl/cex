import express, {type Request, type Response,type NextFunction} from "express";
import {StatusCodes} from "http-status-codes";
import {signupSchema,signinSchema} from "../validators/auth.schema";
import bcrypt from "bcrypt";
import {addUser,getUserByEmail,getpasswordByEmail} from "../repo/User/user.repository";
import jwt from "jsonwebtoken";
import"dotenv/config";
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



export const signin = async (req: Request, res: Response, next: NextFunction) => {
    try{
        const result = await signinSchema.safeParse(req.body);
        if (!result.success) {
            return res.status(StatusCodes.BAD_REQUEST).json({message:"Please enter a valid email or password"});
        }
        const {email, password} = result.data;

        const user = await getpasswordByEmail(email);
        if(user==null){
            return res.status(StatusCodes.BAD_REQUEST).json({message:"Invalid email or password"});
        }
        const validPassword = await bcrypt.compare(password, user.hashed_password);
        if(!validPassword){
            return res.status(StatusCodes.BAD_REQUEST).json({message:"Invalid password"});
        }
        const secret:string=<string> process.env.JWT_SECRET;
        const token = jwt.sign({id:user.id},secret,{expiresIn: "24h"});
        res.cookie("token",token,{httpOnly:true,maxAge:  24 * 60 * 60 * 1000,});
        res.status(StatusCodes.ACCEPTED).json({

            user: {id:user.id,email:user.email},
            message:"User login successfully",

        })

    }catch(err){
        next(err);
    }

}
export const logout = (req: Request, res: Response) => {
    res.clearCookie("token");

    res.status(StatusCodes.OK).json({
        message: "Logged out successfully"
    });
};