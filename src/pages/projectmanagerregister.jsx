import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { projectmanagerregisterschema } from "../components/Formschema/registerschema";
import { zodResolver } from "@hookform/resolvers/zod";

function ProjectManagerregister(){
    const navigate=useNavigate();
    const {register, handleSubmit, formState:{errors}}=useForm({
                resolver: zodResolver(projectmanagerregisterschema)
    })
    function onSubmit(data){
        console.log(data)
        alert("register sucess")
        navigate("/projectmanager",{state:data})
    }
    

    return(
        <form onSubmit={handleSubmit(onSubmit)}>
        <input type="text" required placeholder="Enter your username" {...register("username")}/>
        <p>{errors.username?.message}</p>
        <input type="text" required placeholder="Enter your Manager id" {...register("pm_id")}/>
        <p>{errors.pm_id?.message}</p>
        <input type="email" required placeholder="Enter your email" {...register("email")}/>
        <p>{errors.email?.message}</p>
        <input type="password" required placeholder="Enter your password" {...register("password")}/>
        <p>{errors.password?.message}</p>
        <button type="submit">Submit</button>
        </form>
    )
}
export default ProjectManagerregister;