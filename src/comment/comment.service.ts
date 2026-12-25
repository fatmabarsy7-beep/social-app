import { Types } from "mongoose";
import { AppError } from "../lib/error/error.js";
import { Post } from "../post/post.model.js";
import commentRepository from "./comment.repository.js";
import { CreateCommentDto, UpdateCommentDto } from "./comment.interface.js";
class CommentService {
  private validateId(id: string, label: string) {
    if (!Types.ObjectId.isValid(id)) throw new AppError(`Invalid ${label} ID`, 400);
  }
  private validateContent(content: unknown) {
    if (typeof content !== "string" || !content.trim()) throw new AppError("Comment content is required", 400);
    if (content.trim().length > 5000) throw new AppError("Comment cannot exceed 5000 characters", 400);
  }
  create = async (postId: string, data: CreateCommentDto, userId: string) => {
    this.validateId(postId, "post"); this.validateContent(data?.content);
    const post = await Post.findById(postId);
    if (!post) throw new AppError("Post not found", 404);
    return commentRepository.createComment({ content: data.content.trim(), postId, userId });
  };
  getPostComments = async (postId: string) => {
    this.validateId(postId, "post");
    if (!await Post.exists({ _id: postId })) throw new AppError("Post not found", 404);
    return commentRepository.findByPost(postId);
  };
  getOne = async (id: string) => {
    this.validateId(id, "comment");
    const comment = await commentRepository.findById(id);
    if (!comment) throw new AppError("Comment not found", 404);
    return comment;
  };
  update = async (id: string, data: UpdateCommentDto, userId: string) => {
    this.validateId(id, "comment"); this.validateContent(data?.content);
    const comment = await commentRepository.findById(id);
    if (!comment) throw new AppError("Comment not found", 404);
    if (String(comment.userId) !== userId) throw new AppError("Only the comment owner can update it", 403);
    return commentRepository.updateById(id, data.content!.trim());
  };
  delete = async (id: string, userId: string) => {
    this.validateId(id, "comment");
    const comment = await commentRepository.findById(id);
    if (!comment) throw new AppError("Comment not found", 404);
    const post = await Post.findById(comment.postId);
    const isCommentOwner = String(comment.userId) === userId;
    const isPostOwner = !!post && String(post.userId) === userId;
    if (!isCommentOwner && !isPostOwner) throw new AppError("Only comment owner or post owner can delete it", 403);
    await commentRepository.deleteById(id);
    return { deleted: true };
  };
}
export default new CommentService();
