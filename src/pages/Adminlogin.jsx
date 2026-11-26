import { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Login(){
    //const [UserName, setUserName] = useState(" ")
    //const [Email, setEmail] = useState(" ")
    //const [Pass, setPass] = useState(" ")
    //const formsubmit = (e)=>{
      //e.preventDefault()
      //console.log("UserName: "+UserName+"\n"+"Email: "+ Email+"\n"+"Password: "+Pass)
    //}
    const navigate = useNavigate();
    const[formdata, setFormdata] = useState({
        username:"",
        password:""
    })

    function handlechange(e){
        e.preventDefault();
        setFormdata({
             ...formdata,
            [e.target.name]:e.target.value
        })
    }

    const handlesubmit = (event)=>{
        event.preventDefault();
        console.log("login page",formdata)
        alert("Login sucessfull")
        navigate("/dashboard",{
            state:formdata
        })
    }

    return(
        <div>
        <div className='text-blue-500'><h3>Admin Login</h3></div>
        <form onSubmit ={ handlesubmit} >
            <input type="text" required placeholder="Enter your Username" name="username" value={formdata.username} onChange={handlechange}></input>
            <input type="password" required placeholder="Enter your password" name="password"  onChange={handlechange}></input>
            <button type="submit" >Submit</button>
        </form>

        </div>
    )

}
export default Login