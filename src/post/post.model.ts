import { model, Schema, Types } from "mongoose";
export interface IPost {
  userId: Types.ObjectId;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}
const schema = new Schema<IPost>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
  title: { type: String, required: true, trim: true, minlength: 1, maxlength: 150 },
  content: { type: String, required: true, trim: true, minlength: 1, maxlength: 10000 }
}, { timestamps: true });
export const Post = model<IPost>("Post", schema);
