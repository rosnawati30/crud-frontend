import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axiosInstance from "../config/axiosInstance"

export default function DashboardUser() {
    const [data, setData] = useState(null)
    const [error, setError] = useState("")
    const navigate = useNavigate()

    useEffect(() => {
        const fetchData = async () => {
            const token = localStorage.getItem("token")

            if (!token) {
                navigate("/")
                return
            }

            //decode token untuk cek role
            const decoded = JSON.parse(atob(token.split(".")[1]))
            const role = decoded.role || "User"

            if (role !== "User") {
                navigate("/")
                return
            }

            try {
                const userId = decoded.id
                const response = await axiosInstance.get(`/user/${userId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                setData(response.data)
            }
            catch (err) {
                setError("Gagal mengambil data")
                console.error(err)
            }
        }
        fetchData()
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("token")
        navigate("/")
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
                <h1 className="text-2xl font-bold mb-6 text-center">Dashboard User</h1>

                {error && <p className="text-red-600 mb-4 text-center">{error}</p>}

                {data ? (
                    <div className="space-y-3">
                        <div className="p-4">
                            <p className="font-semibold">Username:</p>
                            <p>{data.username}</p>
                        </div>
                        <div className="p-4">
                            <p className="font-semibold">Email:</p>
                            <p>{data.email}</p>
                        </div>
                        <div className="p-4">
                            <p className="font-semibold">Nama Lengkap:</p>
                            <p>{data.fullName}</p>
                        </div>
                    </div>
                ) : (
                    <p className="text-center">Loading...</p>
                )}

                <div className="flex justify-center mt-6">
                    <button
                        onClick={handleLogout}
                        className="rounded-md bg-red-600 px-3.5 py-2.5 text-sm font-semibold text-white transition duration-300 hover:scale-105 hover:bg-red-700"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    )
}