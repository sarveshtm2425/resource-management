import { useState } from 'react'
import {  useNavigate } from 'react-router-dom';
import Adminregister from '../adminregister';
import { toast } from "react-toastify";
import API from '../../components/api';
import {jwtDecode} from "jwt-decode"

function Admin(){

    const navigate = useNavigate();
    const[logindata, setLogindata] = useState({
        username:"",
        email:"",
        password:""
    })

    function handlechange(e){
        e.preventDefault();
        setLogindata({
             ...logindata,
            [e.target.name]:e.target.value
        })
    }

    const handlesubmit = async (event)=>{
        event.preventDefault();
        try{
            const response = await API.post("/api/auth/login",logindata)
            if(response.data.success===true){

                const decode = jwtDecode(response.data.token)

                localStorage.setItem("token", response.data.token);

                if(decode.role === "admin"){
                toast.success("login success");
                navigate("/a_dashboard", {state:response.data.user})
                }else{
                    toast.success("login success");
                    navigate("/e_dashboard", {state: response.data.user})
                }
            }
        }catch(error){
            console.log(error.response.data);
        }
    }
    return(
        <div className="w-full max-w-sm bg-white p-6 rounded-xl shadow-[0px_0px_25px_5px_rgba(255,165,0,0.5)]">
        <div><h3 className="text-2xl font-bold text-center mb-6">Admin Login</h3></div>
        <form onSubmit ={ handlesubmit} className="flex flex-col gap-4" >
            <input type="text" required placeholder="Enter your Username" name="username"  onChange={handlechange} className="w-full border border-gray-300 p-3 rounded-lg"/>
            <input type="email" required placeholder="Enter your Email" name="email"  onChange={handlechange} className="w-full border border-gray-300 p-3 rounded-lg"/>
            <input type="password" required placeholder="Enter your password" name="password"  onChange={handlechange}className="w-full border border-gray-300 p-3 rounded-lg"/>
            <button type="submit" className="bg-orange-600 text-white p-3 rounded-lg hover:bg-orange-700 cursor-pointer" >Login</button>
        </form>
            <button type='submit' onClick={()=> navigate("/Adminregister") }className="w-full mt-4 text-blue-600 hover:underline cursor-pointer">Register</button>
        </div>

    )
}
export default Admin;