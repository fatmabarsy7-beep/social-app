import { model,Schema } from "mongoose";
const schema=new Schema({email:{type:String,required:true,index:true},code:{type:String,required:true},purpose:{type:String,enum:["verify","reset"],required:true},expiresAt:{type:Date,required:true,expires:0}},{timestamps:true});
export const Otp=model("Otp",schema);
