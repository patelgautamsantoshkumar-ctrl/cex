import type {NextFunction , Request,Response} from "express";
import {StatusCodes} from "http-status-codes";
import jwt from "jsonwebtoken";
import "dotenv/config";
interface JwtPayload {
    userId: number;
    email: string;
}

export interface AuthRequest extends Request {
    user?: JwtPayload;
}


export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    const token = req.cookies?.token ?? null;
    if (!token) {
        return res.status(StatusCodes.UNAUTHORIZED).json({
            message: "Unauthorized NO access token",
        })
    }
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET!)as JwtPayload;
        if (!decoded) {
            return res.status(StatusCodes.UNAUTHORIZED).json({
                message: "Unauthorized",
            })
        }
        req.user= decoded;
        console.log(decoded);
        next();

    }catch(e){
        next(e);
    }
}