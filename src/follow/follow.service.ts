import {Follow} from "./follow.model.js";
import {User} from "../user/user.model.js";
class FollowService{
  async follow(follower:string,following:string){
    if(follower===following) throw new Error("You cannot follow yourself");
    const target=await User.findById(following);
    if(!target || target.isDeleted) throw new Error("User not found");
    const existing=await Follow.findOne({follower,following});
    if(existing) throw new Error("Already following or requested");
    const status=target.isPrivate?"pending":"accepted";
    await Follow.create({follower,following,status});
    return {message:status==="pending"?"Follow request sent":"Followed successfully",status};
  }
  async unfollow(follower:string,following:string){
    await Follow.deleteOne({follower,following});
    return {message:"Unfollowed successfully"};
  }
  async respond(owner:string,follower:string,accept:boolean){
    const request=await Follow.findOne({follower,following:owner,status:"pending"});
    if(!request) throw new Error("Follow request not found");
    if(accept){request.status="accepted";await request.save();}else await request.deleteOne();
    return {message:accept?"Follow request accepted":"Follow request rejected"};
  }
}
export default new FollowService();
