import type { Request, Response } from "express";
import { prisma } from "../prisma.ts";
import { registerSchema } from "../validation/validation.ts";
import bcrypt from "bcrypt";

export const registerUser = async (req: Request, res: Response) => {
  try {
    // console.log("debug");

    // Validate input using Zod schema
    const parsedData = registerSchema.parse(req.body);

    const existingUser = await prisma.user.findUnique({
      where: { Username: parsedData.Username },
    });

    if (existingUser) {
      return res.status(409).json({ error: "Username already exists" });
    }

    const hashedPassword = await bcrypt.hash(parsedData.Password, 10);

    const newUser = await prisma.user.create({
      data: {
        Name: parsedData.Name,
        Age: parsedData.Age,
        Username: parsedData.Username,
        Password: hashedPassword,
        Role: parsedData.Role, 
      },
    });

    return res
      .status(201)
      .json({ message: "User registered successfully", userId: newUser.Id });
  } catch (error: any) {
    console.error("Register error:", error);

    if (error.name === "ZodError") {
      return res.status(400).json({ error: 'Zod validation error'});
    }
    return res.status(500).json({ error: "Internal server error" });
  }
};
