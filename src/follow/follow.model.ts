import {model,Schema} from "mongoose";
const schema=new Schema({follower:{type:Schema.Types.ObjectId,ref:"User",required:true},following:{type:Schema.Types.ObjectId,ref:"User",required:true},status:{type:String,enum:["pending","accepted"],default:"accepted"}},{timestamps:true});
schema.index({follower:1,following:1},{unique:true});
export const Follow=model("Follow",schema);
