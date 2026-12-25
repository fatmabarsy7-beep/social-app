import {Router} from "express";
import followController from "./follow.controller.js";
import {authMiddleware} from "../middleware/auth.middleware.js";
const router=Router();
router.use(authMiddleware);
router.post("/:id",followController.follow);
router.delete("/:id",followController.unfollow);
router.patch("/requests/:followerId",followController.respond);
export default router;
