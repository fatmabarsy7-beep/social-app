import { NextFunction, Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware.js";
import commentService from "./comment.service.js";
class CommentController {
  create = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try { const data = await commentService.create(req.params.postId, req.body, req.user!.userId); res.status(201).json({ success: true, message: "Comment created successfully", data }); } catch (error) { next(error); }
  };
  getPostComments = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try { const data = await commentService.getPostComments(req.params.postId); res.json({ success: true, data }); } catch (error) { next(error); }
  };
  getOne = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try { const data = await commentService.getOne(req.params.id); res.json({ success: true, data }); } catch (error) { next(error); }
  };
  update = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try { const data = await commentService.update(req.params.id, req.body, req.user!.userId); res.json({ success: true, message: "Comment updated successfully", data }); } catch (error) { next(error); }
  };
  delete = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try { const data = await commentService.delete(req.params.id, req.user!.userId); res.json({ success: true, message: "Comment deleted successfully", data }); } catch (error) { next(error); }
  };
}
export default new CommentController();
