import { NextFunction, Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware.js";
import postService from "./post.service.js";
class PostController {
  create = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try { const data = await postService.create(req.body, req.user!.userId); res.status(201).json({ success: true, message: "Post created successfully", data }); } catch (error) { next(error); }
  };
  getAll = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try { const data = await postService.getAll(req.user!.userId); res.json({ success: true, data }); } catch (error) { next(error); }
  };
  getOne = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try { const data = await postService.getOne(req.params.id); res.json({ success: true, data }); } catch (error) { next(error); }
  };
  update = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try { const data = await postService.update(req.params.id, req.body, req.user!.userId); res.json({ success: true, message: "Post updated successfully", data }); } catch (error) { next(error); }
  };
  delete = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try { const data = await postService.delete(req.params.id, req.user!.userId); res.json({ success: true, message: "Post deleted successfully", data }); } catch (error) { next(error); }
  };
}
export default new PostController();
