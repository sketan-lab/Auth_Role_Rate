import type { Request, Response } from "express";
import { prisma } from "../prisma.ts";
import { loginSchema } from "../validation/validation.ts";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
export const loginUser = async (req: Request, res: Response) => {
    try {
        const parsedData = loginSchema.parse(req.body);

        const existingUser = await prisma.user.findUnique({
            where: { Username: parsedData.Username }
        });

        if (!existingUser) {
            return res.status(401).json({ error: "Invalid username or password" });
        }

        const ok=await bcrypt.compare(parsedData.Password,existingUser.Password);
        if(!ok){
            return res.status(401).json({ error: "Invalid username or password" });
        }
        
        // Generate JWT token
        const token = jwt.sign(
            { userId: existingUser.Id },
            process.env.JWT_SECRET_KEY!,
            { expiresIn: "1h" }
        );

        return res.status(200).json({
            message: "Login successful",
            token
        });

    } catch (error) {
        return res.status(500).json({ error: "Internal server error" });
    }
};
