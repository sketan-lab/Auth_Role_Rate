import express from 'express';
import { authCheck } from '../middleware/authCheck.ts';
import { requireAdmin } from '../middleware/RoleCheck.ts';

const router = express.Router();

/**
 * @swagger
 * /admin/dashboard:
 *   get:
 *     summary: Admin-only dashboard access
 *     description: Returns a message confirming access. Only accessible to users with the admin role.
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Admin access granted
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Admin access granted
 *       401:
 *         description: Unauthorized - Missing or invalid token
 *       403:
 *         description: Forbidden - User does not have admin privileges
 */
router.get("/admin/dashboard", authCheck, requireAdmin, (req, res) => {
  res.json({ message: "Admin access granted" });
});

export default router;
