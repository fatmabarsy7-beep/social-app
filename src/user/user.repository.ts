import { IUser } from "./interface/user.interface.js";
import { User } from "./user.model.js";
import { AbstractRepository } from "../lib/db/abstracts.repository.js";
export class UserRepository extends AbstractRepository<IUser>{
  constructor(){ super(User); }
  async findByEmail(email:string){ return User.findOne({email:email}); }
  async findById(id:string){ return User.findById(id); }
  async searchUsers(search:string,userId:string){
    return User.find({_id:{$ne:userId},isDeleted:false,isVerified:true,userName:{$regex:search,$options:"i"}}).select("userName profileImage isPrivate").limit(20);
  }
}
export default new UserRepository();
