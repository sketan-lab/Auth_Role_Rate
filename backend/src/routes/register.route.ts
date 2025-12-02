import { Router } from "express";
import { registerUser } from "../controllers/register.controllers.ts";

const router = Router();

/**
 * @swagger
 * /register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Name:
 *                 type: string
 *                 example: John Doe
 *               Username:
 *                 type: string
 *                 example: johndoe
 *               Password:
 *                 type: string
 *                 example: MySecurePassword123
 *               Age:
 *                 type: integer
 *                 example: 30
 *               Role:
 *                 type: string
 *                 enum: [user, admin]
 *                 example: user
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Bad request
 */
router.post("/register", registerUser);

export default router;
