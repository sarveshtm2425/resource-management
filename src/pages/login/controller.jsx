import { Link, Outlet } from "react-router-dom";

function Login(){
    return (
        <div>
            <h1>Login Page</h1>
            <nav>
                <Link to={"/admin"} > Admin Login </Link>
                <br />
                <Link to={"/employee"} > Employee Login</Link>
                <br />
                <Link to={"/projectmanager"} > Project Manager Login</Link>
                <br />
                <Link to={"/resourcemanager"} > Resource Manager Login</Link>
                <br />
                <br />
            </nav>
            <Outlet/>
        </div>
    )
}
export default Login;