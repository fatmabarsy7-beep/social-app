import {NextFunction,Response} from "express";
import {AuthRequest} from "../middleware/auth.middleware.js";
import userService from "./user.service.js";
class UserController{
  getProfile=async(req:AuthRequest,res:Response,next:NextFunction)=>{try{const data=await userService.getProfile(req.params.id,req.user!.userId);res.json({success:true,data});}catch(error){next(error);}};
  updateProfile=async(req:AuthRequest,res:Response,next:NextFunction)=>{try{const data=await userService.updateProfile(req.user!.userId,req.body);res.json({success:true,data});}catch(error){next(error);}};
  search=async(req:AuthRequest,res:Response,next:NextFunction)=>{try{const data=await userService.search(String(req.query.q||""),req.user!.userId);res.json({success:true,data});}catch(error){next(error);}};
  suggestions=async(req:AuthRequest,res:Response,next:NextFunction)=>{try{const data=await userService.suggestions(req.user!.userId);res.json({success:true,data});}catch(error){next(error);}};
}
export default new UserController();
