import {NextFunction,Request,Response} from "express";
import authService from "./auth.service.js";
class AuthController{
  register=async(req:Request,res:Response,next:NextFunction)=>{try{const data=await authService.register(req.body);res.status(201).json({success:true,message:"User created successfully",data});}catch(error){next(error);}};
  verifyEmail=async(req:Request,res:Response,next:NextFunction)=>{try{const data=await authService.verifyEmail(req.body.email,req.body.code);res.json({success:true,data});}catch(error){next(error);}};
  login=async(req:Request,res:Response,next:NextFunction)=>{try{const data=await authService.login(req.body.email,req.body.password);res.json({success:true,data});}catch(error){next(error);}};
  refresh=async(req:Request,res:Response,next:NextFunction)=>{try{const data=await authService.refresh(req.body.refreshToken);res.json({success:true,data});}catch(error){next(error);}};
  logout=async(req:Request,res:Response,next:NextFunction)=>{try{const data=await authService.logout(req.body.refreshToken);res.json({success:true,data});}catch(error){next(error);}};
  forgotPassword=async(req:Request,res:Response,next:NextFunction)=>{try{const data=await authService.forgotPassword(req.body.email);res.json({success:true,data});}catch(error){next(error);}};
  resetPassword=async(req:Request,res:Response,next:NextFunction)=>{try{const data=await authService.resetPassword(req.body.email,req.body.code,req.body.newPassword);res.json({success:true,data});}catch(error){next(error);}};
  google=async(req:Request,res:Response,next:NextFunction)=>{try{const data=await authService.googleSignIn(req.body.idToken);res.json({success:true,data});}catch(error){next(error);}};
}
export default new AuthController();
