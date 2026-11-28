import { Link, Outlet } from "react-router-dom";

function Login() {
    return (
        <div className="min-h-screen bg-gray-100 p-4">

            <h1 className="text-3xl font-bold text-center mb-6">Login Page</h1>

            <nav className="grid grid-cols-2 md:grid-cols-4 gap-3">

                <Link to="/admin" className="bg-orange-500 text-white p-3 rounded-lg text-center">Admin Login</Link>
                <Link to="/employee" className="bg-orange-500 text-white p-3 rounded-lg text-center">Employee Login</Link>
                <Link to="/projectmanager" className="bg-orange-500 text-white p-3 rounded-lg text-center">Project Manager Login</Link>
                <Link to="/resourcemanager" className="bg-orange-500 text-white p-3 rounded-lg text-center">Resource Manager Login</Link>

            </nav>

            <div className="flex justify-center mt-4">
                <Outlet />
            </div>

            <div className="mt-10 text-center p-4">
                <h1 className="text-2xl font-bold text-orange-500">Welcome to ResourceX</h1>
                <h3 className="font-semibold mt-2">Manage Smarter. Work Better.</h3>
                <p className="text-gray-600 mt-2">A unified platform to manage employees,projects and organizational resources efficiently.</p>
                <div className="flex flex-col gap-3 mt-4">
                    <div className="bg-white p-4 rounded-lg shadow-md shadow-orange-400">
                        <h3 className="font-bold text-orange-500">Resource Management</h3>
                        <p>Efficient resource allocation.</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg shadow-md shadow-orange-400">
                        <h3 className="font-bold text-orange-500">Project Management</h3>
                        <p>Organize and manage your projects.</p>
                    </div>

                </div>
                <p className="text-gray-500 text-sm mt-2">Select your login role to get started.</p>

                <footer className="text-gray-400 text-sm mt-4">
                     © 2026 ResourceX
                </footer>
            </div>
        </div>
    )
}

export default Login;