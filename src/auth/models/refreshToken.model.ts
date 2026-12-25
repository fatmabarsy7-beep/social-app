import {model,Schema} from "mongoose";
const schema=new Schema({userId:{type:Schema.Types.ObjectId,ref:"User",required:true,index:true},token:{type:String,required:true,unique:true},expiresAt:{type:Date,required:true,expires:0},revoked:{type:Boolean,default:false}},{timestamps:true});
export const RefreshToken=model("RefreshToken",schema);
