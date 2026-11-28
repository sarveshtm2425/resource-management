import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import Adminregister from '../adminregister';

function Admin(){

    const navigate = useNavigate();
    const location = useLocation();
    const[logindata, setLogindata] = useState({
        username:"",
        email:"",
        password:""
    })

    function Location(data){
        console.log(data)
    }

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
        if (registerdata.username===logindata.username && registerdata.email === logindata.email && registerdata.password===logindata.password ){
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
        <div><h3>Admin Login</h3></div>
        <form onSubmit ={ handlesubmit} >
            <input type="text" required placeholder="Enter your Username" name="username"  onChange={handlechange}/>
            <input type="email" required placeholder="Enter your Email" name="email"  onChange={handlechange}/>
            <input type="password" required placeholder="Enter your password" name="password"  onChange={handlechange}/>
            <button type="submit" >Login</button>
        </form>
            <button type='submit' onClick={()=> navigate("/Adminregister")}>Register</button>
        </div>

    )
}
export default Admin;