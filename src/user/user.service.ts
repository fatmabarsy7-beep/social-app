import userRepository from "./user.repository.js";
import {Follow} from "../follow/follow.model.js";
class UserService{
  async getProfile(userId:string,viewerId:string){
    const user=await userRepository.findById(userId);
    if(!user || user.isDeleted) throw new Error("User not found");
    const isFollowing=await Follow.exists({follower:viewerId,following:userId,status:"accepted"});
    if(user.isPrivate && viewerId!==userId && !isFollowing) return {user:{_id:user._id,userName:user.userName,profileImage:user.profileImage,isPrivate:true},message:"This account is private"};
    const [followers,following]=await Promise.all([Follow.countDocuments({following:userId,status:"accepted"}),Follow.countDocuments({follower:userId,status:"accepted"})]);
    return {user,followers,following,isFollowing:!!isFollowing};
  }
  async updateProfile(userId:string,data:{userName?:string;bio?:string;profileImage?:string;isPrivate?:boolean}){
    const allowed={userName:data.userName,bio:data.bio,profileImage:data.profileImage,isPrivate:data.isPrivate};
    const updated=await userRepository.update({_id:userId} as any,allowed as any);
    if(!updated || updated.isDeleted) throw new Error("User not found");
    return updated;
  }
  async search(search:string,userId:string){ return userRepository.searchUsers(search,userId); }
  async suggestions(userId:string){
    const following=await Follow.find({follower:userId}).distinct("following");
    return userRepository.searchUsers("",userId).then(users=>users.filter(user=>!following.some(id=>String(id)===String(user._id))).slice(0,10));
  }
}
export default new UserService();
