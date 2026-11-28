import { Link, Outlet } from "react-router-dom";

function Login() {
    return (
        <div className="min-h-screen bg-gray-100 p-4">

            <h1 className="text-3xl font-bold text-center mb-6">
                Login Page
            </h1>

            <nav className="grid grid-cols-2 md:grid-cols-4 gap-3">

                <Link to="/admin"
                    className="bg-orange-500 text-white p-3 rounded-lg text-center">
                    Admin Login
                </Link>

                <Link to="/employee"
                    className="bg-orange-500 text-white p-3 rounded-lg text-center">
                    Employee Login
                </Link>

                <Link to="/projectmanager"
                    className="bg-orange-500 text-white p-3 rounded-lg text-center">
                    Project Manager Login
                </Link>

                <Link to="/resourcemanager"
                    className="bg-orange-500 text-white p-3 rounded-lg text-center">
                    Resource Manager Login
                </Link>

            </nav>

            <div className="flex justify-center mt-10">
                <Outlet />
            </div>

        </div>
    )
}

export default Login;