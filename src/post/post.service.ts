import { Types } from "mongoose";
import { AppError } from "../lib/error/error.js";
import postRepository from "./post.repository.js";
import { Comment } from "../comment/comment.model.js";
import { CreatePostDto, UpdatePostDto } from "./post.interface.js";

class PostService {
  private validateId(id: string) {
    if (!Types.ObjectId.isValid(id)) throw new AppError("Invalid post ID", 400);
  }
  private validateData(data: CreatePostDto) {
    if (!data || typeof data.title !== "string" || !data.title.trim()) throw new AppError("Title is required", 400);
    if (typeof data.content !== "string" || !data.content.trim()) throw new AppError("Content is required", 400);
    if (data.title.trim().length > 150) throw new AppError("Title cannot exceed 150 characters", 400);
    if (data.content.trim().length > 10000) throw new AppError("Content cannot exceed 10000 characters", 400);
  }
  create = async (data: CreatePostDto, userId: string) => {
    this.validateData(data);
    return postRepository.createPost({ title: data.title.trim(), content: data.content.trim(), userId });
  };
  getAll = async (userId: string) => postRepository.findAllByUser(userId);
  getOne = async (id: string) => {
    this.validateId(id);
    const post = await postRepository.findById(id);
    if (!post) throw new AppError("Post not found", 404);
    return post;
  };
  update = async (id: string, data: UpdatePostDto, userId: string) => {
    this.validateId(id);
    if (!data || (data.title === undefined && data.content === undefined)) throw new AppError("Provide title or content", 400);
    if (data.title !== undefined && (typeof data.title !== "string" || !data.title.trim() || data.title.trim().length > 150)) throw new AppError("Invalid title", 400);
    if (data.content !== undefined && (typeof data.content !== "string" || !data.content.trim() || data.content.trim().length > 10000)) throw new AppError("Invalid content", 400);
    const post = await postRepository.findById(id);
    if (!post) throw new AppError("Post not found", 404);
    if (String(post.userId) !== userId) throw new AppError("Only the post owner can update it", 403);
    const update: UpdatePostDto = {};
    if (data.title !== undefined) update.title = data.title.trim();
    if (data.content !== undefined) update.content = data.content.trim();
    return postRepository.updateById(id, update);
  };
  delete = async (id: string, userId: string) => {
    this.validateId(id);
    const post = await postRepository.findById(id);
    if (!post) throw new AppError("Post not found", 404);
    if (String(post.userId) !== userId) throw new AppError("Only the post owner can delete it", 403);
    await Comment.deleteMany({ postId: post._id });
    await postRepository.deleteById(id);
    return { deleted: true };
  };
}
export default new PostService();
