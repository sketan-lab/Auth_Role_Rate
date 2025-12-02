import * as z from "zod";

export const registerSchema = z.object({
  Name: z.string().min(2, "Name must be at least 2 characters long"),

  Age: z.string().regex(/^[1-9][0-9]*$/, "Age must be a positive number"),

  Username: z.string().min(4, "Username must be at least 4 characters long"),

  Password: z.string().min(6, "Password must be at least 6 characters long"),

  Role: z.enum(["user", "admin"]).default("user"),
});

export const loginSchema = z.object({
  Username: z.string().min(4, "Username must be at least 4 characters long"),
  Password: z.string().min(6, "Password must be at least 6 characters long"),
});
