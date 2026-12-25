import { Gender, provider } from "../../lib/enum/enum.js";
export interface IUser {
  userName: string; email: string; password?: string; provider: provider; gender: Gender;
  isVerified: boolean; isDeleted: boolean; isPrivate: boolean; bio?: string; profileImage?: string;
}
