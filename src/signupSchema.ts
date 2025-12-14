import * as z from "zod"

export const signupSchema = z.object({
  email: z
    .string()
    .min(1, {message: "Email is  required"})
    .email({message: "Not an valid email"}),

  password: z
    .string()
    .min(1, {message: "Password is required"})
    .min(8, {message: "minimum 8 length"}),

  passwordConfirmation: z
    .string()
    .min(1, {message: "confirm your password"})

})
.refine((data) => data.password === data.passwordConfirmation, {
  message: "password does not match",
  path: ["passwordConfirmation"]
})


