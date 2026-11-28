import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ResourceManagerregister from "../resourcemanagerregister";

function ResouceManager(){
    
        const navigate = useNavigate();
        const location = useLocation();
        const[logindata, setLogindata]=useState({
            username:"",
            rm_id:"",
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
        if (registerdata.username===logindata.username && registerdata.rm_id === logindata.rm_id && registerdata.email === logindata.email && registerdata.password===logindata.password ){
            console.log("login success")
            alert("Login success")
            navigate("/dashboard",{state:{username:logindata.username}})

        }else{
            console.log("Invalid Credentials")
            alert("Invaid Credentials")
        }
    }
    return(
        <div>
        <div><h3>Resource Manager Login</h3></div>
        <form onSubmit ={ handlesubmit} >
            <input type="text" required placeholder="Enter your Username" name="username"  onChange={handlechange}/>
            <input type="text" required placeholder="Enter your Manager id" name="rm_id"  onChange={handlechange}/>
            <input type="email" required placeholder="Enter your Email" name="email"  onChange={handlechange}/>
            <input type="password" required placeholder="Enter your password" name="password"  onChange={handlechange}/>
            <button type="submit" >Login</button>
        </form>
            <button type="submit" onClick={( )=> navigate("/ResourceManagerregister")}>Register</button>
        </div>

    )
}
export default ResouceManager;