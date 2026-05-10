import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axiosInstance from "../config/axiosInstance"
import Layout from "../components/Layout"

export default function DashboardAdmin() {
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
            if (role !== "Admin") {
                navigate("/")
                return
            }

            try {
                const response = await axiosInstance.get("/user", {
                    headers: { Authorization: `Bearer ${token}` }
                })
                setData(response.data)
            }
            catch (err) {
                setError("Gagal mengambil data admin")
                console.error(err)
            }

        }
        fetchData()
    }, [navigate]);

    const handleDelete = async (id) => {
        if (!window.confirm("Apakah Anda yakin ingin menghapus user ini?")) {
            return
        }

        try {
            const token = localStorage.getItem("token")
            await axiosInstance.patch(
                `/user/${id}`,
                { isActive: false },
                {
                    headers: { Authorization: `Bearer ${token}` }
                })

            setData(prev => prev.filter(u => u.id !== id))
        }
        catch (err) {
            console.error(err)
            setError("Gagal menghapus user")
        }
    }

    return (
        <Layout>
            {error && <p className="text-red-500 mb-4">{error}</p>}

            <button onClick={() => navigate("/create")} className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded mr-2">
                + Create
            </button>

            <table className="min-w-full border border-gray-200 divide-y divide-gray-200 table-auto mt-10 text-center">
                <thead className="bg-sky-200">
                    <tr>
                        <th className="px-4 py-2 text-center text-sm font-medium text-gray-700">Username</th>
                        <th className="px-4 py-2 text-center text-sm font-medium text-gray-700">Email</th>
                        <th className="px-4 py-2 text-center text-sm font-medium text-gray-700">Nama Lengkap</th>
                        <th className="px-4 py-2 text-center text-sm font-medium text-gray-700">Nomor Telpon</th>
                        <th className="px-4 py-2 text-center text-sm font-medium text-gray-700">Aksi</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {data === null ? (
                        // kondisi loading
                        <tr>
                            <td colSpan="4" className="text-center px-4 py-2 text-gray-500">
                                Loading...
                            </td>
                        </tr>
                    ) : data.length === 0 ? (
                        // kondisi data kosong
                        <tr>
                            <td colSpan="4" className="text-center px-4 py-2 text-gray-500">
                                Data user kosong
                            </td>
                        </tr>
                    ) : (
                        // kondisi ada data
                        data.map((user) => (
                            <tr key={user.id} className="hover:bg-gray-50">
                                <td className="px-4 py-2 text-sm text-gray-600">{user.username}</td>
                                <td className="px-4 py-2 text-sm text-gray-600">{user.email}</td>
                                <td className="px-4 py-2 text-sm text-gray-600">{user.fullName}</td>
                                <td className="px-4 py-2 text-sm text-gray-600">{user.noTlp}</td>
                                <td className="px-4 py-2 text-sm text-gray-600">
                                    <button
                                        onClick={() => navigate(`/edit/${user.id}`)}
                                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded mr-2"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(user.id)}
                                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </Layout>
    )
}