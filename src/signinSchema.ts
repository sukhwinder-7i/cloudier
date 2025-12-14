import * as z from "zod"

export const signinSchema = z.object({
  identifier: z
    .string()
    .min(1, {message: "Email is required"})
    .email( {message: "Enter a valid email"} ),

    password: z
    .string()
    .min(1, {message: "password required"})
    .min(8, {message: "minimum 8 characters required"})
})