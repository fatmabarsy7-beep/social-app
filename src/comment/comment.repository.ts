import { Types } from "mongoose";
import { AbstractRepository } from "../lib/db/abstracts.repository.js";
import { Comment, IComment } from "./comment.model.js";
export class CommentRepository extends AbstractRepository<IComment> {
  constructor() { super(Comment); }
  createComment(data: { content: string; postId: string; userId: string }) {
    return Comment.create({ content: data.content, postId: new Types.ObjectId(data.postId), userId: new Types.ObjectId(data.userId) });
  }
  findByPost(postId: string) { return Comment.find({ postId }).sort({ createdAt: 1 }); }
  findById(id: string) { return Comment.findById(id); }
  updateById(id: string, content: string) { return Comment.findByIdAndUpdate(id, { content }, { new: true, runValidators: true }); }
  deleteById(id: string) { return Comment.findByIdAndDelete(id); }
}
export default new CommentRepository();
