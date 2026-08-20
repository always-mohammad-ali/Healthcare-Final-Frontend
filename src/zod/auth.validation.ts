import {z} from "zod";

export const loginZodSchema = z.object({
    email : z.email("valid email is required"),
    password : z.string()
            .min(1, "password is required")
            .min(8, "at least 8 char long")
            .regex(/[A-Z]/, "password must contain at least one upper case letter")
            .regex(/[a-z]/, "password must be at least 1 lowercase char")
            .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
            .regex(/[0-9]/, "Password must contain at least one number")
            .regex(/[@$!%*?&]/, "Password must contain at least one special character (@, $, !, %, *, ?, &)")

})


export type ILoginPayload = z.infer<typeof loginZodSchema>    //it is the way of creating and copying interface without writing interface...