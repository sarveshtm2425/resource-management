import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ProjectManagerregister from "../projectmanagerregister";
import { toast } from "react-toastify";

function ProjectManager(){
    
        const navigate = useNavigate();
        const location = useLocation();
        const[logindata, setLogindata]=useState({
            username:"",
            pm_id:"",
            email:"",
            password:""
        })


        const registerdata=location.state

        function handlechange(e){
        e.preventDefault();
        setLogindata({
             ...logindata,
            [e.target.name]:e.target.value
            })
        }
        const handlesubmit = (event)=>{
        event.preventDefault();
        console.log("register data",registerdata)
        console.log("login data",logindata)
        if (registerdata.username===logindata.username && registerdata.pm_id === logindata.pm_id && registerdata.email === logindata.email && registerdata.password===logindata.password ){
            console.log("login success")
            toast.success("Login success")
            navigate("/pm_dashboard",{state:{username:logindata.username}})

        }else{
            console.log("Invalid Credentials")
            toast.error("Invaid Credentials")
        }
    }
    return(
        <div className="w-full max-w-sm bg-white p-6 rounded-xl shadow-[0px_0px_25px_5px_rgba(255,165,0,0.5)]">
        <div><h3 className="text-2xl font-bold text-center mb-6">Project Manager Login</h3></div>
        <form onSubmit ={ handlesubmit} className="flex flex-col gap-4" >
            <input type="text" required placeholder="Enter your Username" name="username"  onChange={handlechange}className="w-full border border-gray-300 p-3 rounded-lg"/>
            <input type="text" required placeholder="Enter your Manager id" name="pm_id"  onChange={handlechange}className="w-full border border-gray-300 p-3 rounded-lg"/>
            <input type="email" required placeholder="Enter your Email" name="email"  onChange={handlechange}className="w-full border border-gray-300 p-3 rounded-lg"/>
            <input type="password" required placeholder="Enter your password" name="password"  onChange={handlechange}className="w-full border border-gray-300 p-3 rounded-lg"/>
            <button type="submit" className="bg-orange-600 text-white p-3 rounded-lg hover:bg-orange-700 cursor-pointer" >Login</button>
        </form>
            <button type="submit" onClick={()=>navigate("/ProjectManagerregister")} className="w-full mt-4 text-blue-600 hover:underline cursor-pointer" >Register</button>
        </div>

    )
}
export default ProjectManager;