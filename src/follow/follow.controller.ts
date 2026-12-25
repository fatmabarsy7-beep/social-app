import {NextFunction,Response} from "express";
import {AuthRequest} from "../middleware/auth.middleware.js";
import followService from "./follow.service.js";
class FollowController{
  follow=async(req:AuthRequest,res:Response,next:NextFunction)=>{try{const data=await followService.follow(req.user!.userId,req.params.id);res.status(201).json({success:true,data});}catch(error){next(error);}};
  unfollow=async(req:AuthRequest,res:Response,next:NextFunction)=>{try{const data=await followService.unfollow(req.user!.userId,req.params.id);res.json({success:true,data});}catch(error){next(error);}};
  respond=async(req:AuthRequest,res:Response,next:NextFunction)=>{try{const data=await followService.respond(req.user!.userId,req.params.followerId,req.body.accept);res.json({success:true,data});}catch(error){next(error);}};
}
export default new FollowController();
