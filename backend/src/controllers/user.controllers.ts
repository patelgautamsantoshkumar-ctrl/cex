import express, {type Request, type Response,type NextFunction} from "express";
import {StatusCodes} from "http-status-codes";
import{getUserById} from "../repo/User/user.repository";

export const getUserProfile = async (req: express.Request, res: express.Response) => {
    const userId = req.user?.id;
    const userEmail = req.user?.email;
    console.log(userId);
    console.log(userEmail);
    if (!userId || !userEmail) {
        return res.status(StatusCodes.NOT_FOUND).json({
            message:"User not found",
        })
    }
    const user = await getUserById(userId);
    if (!user) {
        return res.status(StatusCodes.NOT_FOUND).json({
            message:"User not found",
        })
    }
    res.status(StatusCodes.OK).json({
        message:"Welcome back!",
        user:user,
    })

}