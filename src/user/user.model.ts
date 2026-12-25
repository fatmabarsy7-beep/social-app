import { model, Schema } from "mongoose";
import { Gender, provider } from "../lib/enum/enum.js";
import { IUser } from "./interface/user.interface.js";
const schema = new Schema<IUser>({
  userName:{type:String,required:true,trim:true,minlength:2,maxlength:20},
  email:{type:String,required:true,unique:true,trim:true,lowercase:true,minlength:3},
  password:{type:String,required:function(this:IUser){return this.provider===provider.LOCAL;},trim:true},
  provider:{type:Number,default:provider.LOCAL,enum:provider},
  gender:{type:Number,default:Gender.MAILE,enum:Gender},
  isVerified:{type:Boolean,default:false}, isDeleted:{type:Boolean,default:false}, isPrivate:{type:Boolean,default:false},
  bio:{type:String,maxlength:250}, profileImage:{type:String}
},{timestamps:true});
export const User=model<IUser>("User",schema);
