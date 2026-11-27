import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { resourcemanagerregisterschema } from "../components/Formschema/registerschema";
import { zodResolver } from "@hookform/resolvers/zod";

function ResourceManagerregister(){
    const navigate=useNavigate();
    const {register, handleSubmit, formState:{errors}}=useForm({
                resolver: zodResolver(resourcemanagerregisterschema)
    })
    function onSubmit(data){
        console.log(data)
        alert("register sucess")
        navigate("/resourcemanager",{state:data})
    }
    

    return(
        <form onSubmit={handleSubmit(onSubmit)}>
        <input type="text" required placeholder="Enter your username" {...register("username")}/>
        <p>{errors.username?.message}</p>
        <input type="text" required placeholder="Enter your Manager id" {...register("rm_id")}/>
        <p>{errors.rm_id?.message}</p>
        <input type="email" required placeholder="Enter your email" {...register("email")}/>
        <p>{errors.email?.message}</p>
        <input type="password" required placeholder="Enter your password" {...register("password")}/>
        <p>{errors.password?.message}</p>
        <button type="submit">Submit</button>
        </form>
    )
}
export default ResourceManagerregister;