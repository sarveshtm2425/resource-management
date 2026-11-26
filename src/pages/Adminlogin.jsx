import { useState } from 'react'

function Login(){
    const [UserName, setUserName] = useState(" ")
    const [Email, setEmail] = useState(" ")
    const [Pass, setPass] = useState(" ")
    const formsubmit = (e)=>{
      e.preventDefault()
      console.log("UserName: "+UserName+"\n"+"Email: "+ Email+"\n"+"Password: "+Pass)
    }
    return(
        <div>
        <div className='text-blue-500'><h3>Admin Login</h3></div>
        <form onSubmit ={ (e)=>formsubmit(e)} >
            <input type="text" required placeholder="Enter your Username" value={UserName} onChange={(e) => setUserName(e.target.value)}></input>
            <input type="email" required placeholder="Enter your email" value={Email} onChange={(e) => setEmail(e.target.value)}></input>
            <input type="password" required placeholder="Enter your password" value={Pass} onChange={(e) => setPass(e.target.value)}></input>
            <button type="submit" >Submit</button>
        </form>

        </div>
    )

}
export default Login