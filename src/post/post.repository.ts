import { Types } from "mongoose";
import { AbstractRepository } from "../lib/db/abstracts.repository.js";
import { Post, IPost } from "./post.model.js";
export class PostRepository extends AbstractRepository<IPost> {
  constructor() { super(Post); }
  createPost(data: { title: string; content: string; userId: string }) {
    return Post.create({ ...data, userId: new Types.ObjectId(data.userId) });
  }
  findAllByUser(userId: string) {
    return Post.find({ userId }).sort({ createdAt: -1 });
  }
  findById(id: string) { return Post.findById(id); }
  updateById(id: string, data: Partial<IPost>) {
    return Post.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }
  deleteById(id: string) { return Post.findByIdAndDelete(id); }
}
export default new PostRepository();
