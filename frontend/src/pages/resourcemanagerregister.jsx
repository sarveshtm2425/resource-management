import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { resourcemanagerregisterschema } from "../components/Formschema/registerschema";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";

function ResourceManagerregister(){
    const navigate=useNavigate();
    const {register, handleSubmit, formState:{errors}}=useForm({
                resolver: zodResolver(resourcemanagerregisterschema)
    })
    function onSubmit(data){
        console.log(data)
        toast.success("register sucess")
        navigate("/resourcemanager",{state:data})
    }
    

    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4" >
        <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm bg-white p-6 rounded-xl shadow-[0px_0px_25px_5px_rgba(255,165,0,0.5)] flex flex-col gap-3" >
        <h1 className="text-2xl font-bold text-center mb-4">Resource Manager Registration</h1>
        <input type="text" required placeholder="Enter your username" {...register("username")}className="w-full border border-gray-300 p-3 rounded-lg"/>
        <p>{errors.username?.message}</p>
        <input type="text" required placeholder="Enter your Manager id" {...register("rm_id")}className="w-full border border-gray-300 p-3 rounded-lg"/>
        <p>{errors.rm_id?.message}</p>
        <input type="email" required placeholder="Enter your email" {...register("email")}className="w-full border border-gray-300 p-3 rounded-lg"/>
        <p>{errors.email?.message}</p>
        <input type="password" required placeholder="Enter your password" {...register("password")}className="w-full border border-gray-300 p-3 rounded-lg"/>
        <p>{errors.password?.message}</p>
        <button type="submit" className="w-full bg-orange-600 text-white p-3 rounded-lg hover:bg-orange-700 cursor-pointer" >Submit</button>
        </form>
        </div>
    )
}
export default ResourceManagerregister;