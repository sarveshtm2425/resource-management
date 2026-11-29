import { useState } from "react";
import { useLocation } from "react-router-dom";

function E_Dashboard() {
    const location = useLocation();
    const[userdata, setUserdata] = useState("");
    function displaydata(){
        setUserdata(location.state);
        console.log(userdata)
    }    

    return ( 
        <>
            <h1>Employee Dashboard</h1>
            <button onClick={displaydata}>button</button>
        </>
     );
}

export default E_Dashboard;