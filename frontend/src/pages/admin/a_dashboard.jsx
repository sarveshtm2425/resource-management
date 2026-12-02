import { useEffect, useState } from "react";
import API from "../../components/api";


function A_Dashboard() {
   
    const[userdata, setUserdata] = useState([]);
    useEffect(()=>{
        const getUser = async ()=>{
            try{
                const token = localStorage.getItem("token");
                const response = await API.get("/api/users/getusers",{
                    headers:{
                        Authorization: `Bearer ${token}`
                    }
                })
                if(response.data.success===true){
                    setUserdata(response.data.data);
                }else{
                    console.log("No Data Fetched")
                }
            }catch(error){
                cosnole.log(error.response.data.message)
            }
        }
        getUser()
    },[])   

    return ( 
        <div>
            <h1>Admin Dashboard</h1>
            <table>
                <thead>
                    <tr>
                        <th>S.No</th>
                        <th>id</th>
                        <th>username</th>
                        <th>email</th>
                    </tr>
                </thead>
                <tbody>
                    {userdata.map((user,index)=>(
                        <tr key={user._id}>
                            <td>{index+1}</td>
                            <td>{user._id}</td>
                            <td>{user.username}</td>
                            <td>{user.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>    
     );
}

export default A_Dashboard;