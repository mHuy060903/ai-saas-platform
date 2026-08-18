import { Router } from "express";
import authRoutes from ".././modules/auth/auth.routes";
import { authenticate } from "../middlewares/auth.middleware";
const router = Router();



router.use("/auth", authRoutes);
router.get(
 "/me",
 authenticate,
 async(req : any,res)=>{
    res.json(req.user);
 }
);

export default router;