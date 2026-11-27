import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { employeeregisterschema } from "../components/Formschema/registerschema";
import { zodResolver } from "@hookform/resolvers/zod";

function Employeeregister(){
    const navigate=useNavigate();
    const {register, handleSubmit, formState:{errors}}=useForm({
                resolver: zodResolver(employeeregisterschema)
    })
    function onSubmit2(data){
        console.log(data)
        alert("register sucess")
        navigate("/employee",{state:data})
    }
    function Location(data){
        console.log(data)
    }

    return(
        <form onSubmit={handleSubmit(onSubmit2)}>
        <input type="text" required placeholder="Enter your username" {...register("username")}/>
        <p>{errors.username?.message}</p>
        <input type="text" required placeholder="Enter your Employee id" {...register("empid")}/>
        <p>{errors.empid?.message}</p>
        <input type="email" required placeholder="Enter your email" {...register("email")}/>
        <p>{errors.email?.message}</p>
        <input type="password" required placeholder="Enter your password" {...register("password")}/>
        <p>{errors.password?.message}</p>
        <button type="submit">Submit</button>
        </form>
    )
}
export default Employeeregister;