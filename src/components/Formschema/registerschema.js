import z, { email } from "zod";

export const adminregisterschema =  z.object({
    username: z.string().min(3,"userName must contain minimum 3 letters"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8,"password must contain minimum 8 char")
})

export const employeeregisterschema=z.object({
    username: z.string().min(3,"Username must contain minimum 3 letters"),
    empid: z.string().max(6,"employee id must be maximum of 6 char"),
    email: z.string().email("Enter a valid email"),
    password:z.string().min(8,"Password must contain minimum 8 char")
})

export const projectmanagerregisterschema=z.object({
    username: z.string().min(3,"username must contail minimum 3 letter"),
    pm_id: z.string().max(6,"Project Manager id must be maximum of 6 char"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8,"Password must comtain minimum 8 char")  
})

export const resourcemanagerregisterschema=z.object({
    username:z.string().min(3,"Username must contain minimum 3 letter"),
    rm_id: z.string().max(6,"Resource Manager id must contain maximum of 6 char"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8,"password must contain minimum 8 char")
})