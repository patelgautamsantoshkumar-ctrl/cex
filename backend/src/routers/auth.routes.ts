import express from "express";

import {Router} from "express";
import {signup,signin} from "../controllers/auth.controllers";

const router = Router();

router.post("/signup",signup);
router.post("/signin",signin);
//router.post("/logout")

export default router;