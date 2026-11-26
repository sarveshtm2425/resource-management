import z from "zod";

export const registerschema =  z.object({
    username: z.string().min(3,"userName must contain minimum 3 letter"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8,"password must contain minimum 8 char"),
    
    
})