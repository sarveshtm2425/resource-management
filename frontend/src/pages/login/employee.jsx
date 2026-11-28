import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Employeeregister from "../employeeregister";

function Employee(){
    
        const navigate = useNavigate();
        const location = useLocation();
        const[logindata, setLogindata]=useState({
            username:"",
            empid:"",
            email:"",
            password:""
        })


        const registerdata1=location.state

        function handlechange(e){
        e.preventDefault();
        setLogindata({
             ...logindata,
            [e.target.name]:e.target.value
            })
        }
        const handlesubmit = (event)=>{
        event.preventDefault();
        console.log("register data",registerdata1)
        console.log("login data",logindata)
        if (registerdata1.username===logindata.username && registerdata1.empid === logindata.empid && registerdata1.email === logindata.email && registerdata1.password===logindata.password ){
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
        <div><h3>Employee Login</h3></div>
        <form onSubmit ={ handlesubmit} >
            <input type="text" required placeholder="Enter your Username" name="username"  onChange={handlechange}/>
            <input type="text" required placeholder="Enter your Employeee id" name="empid"  onChange={handlechange}/>
            <input type="email" required placeholder="Enter your Email" name="email"  onChange={handlechange}/>
            <input type="password" required placeholder="Enter your password" name="password"  onChange={handlechange}/>
            <button type="submit" >Login</button>
        </form>
            <button type="submit" onClick={()=>navigate("/Employeeregister")}>Register</button>
        </div>

    )
}
export default Employee;