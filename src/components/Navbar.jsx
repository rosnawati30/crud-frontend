import { useLocation, useNavigate } from "react-router-dom";

const navigation = [
    { name: 'Manage User', path: '/dashboard-admin' }
];

export default function Navbar() {
    const navigate = useNavigate()
    const location = useLocation()

    const handleLogout = () => {
        localStorage.removeItem("token")

        navigate("/")
    }

    return (
        <nav className="min-h-screen flex flex-col justify-between p-4 bg-gray-100 w-48">
            <div className="flex flex-col space-y-2 mt-10">
                {navigation.map((item) => (
                    <button
                        key={item.name}
                        onClick={() => navigate(item.path)}
                        className={`px-4 py-2 text-left rounded-md transition-colors duration-200 ${
                            location.pathname === item.path
                                ? "bg-sky-400 text-black"
                                : "text-black hover:bg-sky-400"
                        }`}
                    >
                        {item.name}
                    </button>
                ))}
            </div>

            <button
                onClick={handleLogout}
                className="rounded-md bg-red-600 px-3.5 py-2.5 text-sm font-semibold text-white transition duration-300 hover:scale-105 hover:bg-red-700"
            >
                Logout
            </button>
        </nav>
    );
}