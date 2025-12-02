import { Router } from "express";
import { loginUser } from "../controllers/login.controllers.ts";
import LoginRateLimiter from "../middleware/RateLimit.ts";

const router = Router();
/**
 * @swagger
 * /login:
 *   post:
 *     summary: User login
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Username:
 *                 type: string
 *                 example: johndoe
 *               Password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid username or password
 */
router.post("/login",LoginRateLimiter, loginUser);

export default router;  