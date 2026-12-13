import express from "express";

import {Router} from "express";
import {signup} from "../controllers/auth.controllers";

const router = Router();

router.post("/signup",signup);
//router.post("/api/auth/signin")
//router.post("/api/auth/logout")

export default router;