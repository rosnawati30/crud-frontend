import { useEffect, useState } from "react"
import Layout from "../components/Layout"
import { useNavigate } from "react-router-dom"
import axiosInstance from "../config/axiosInstance"

export default function CreateUser() {
    const [form, setForm] = useState({
        username: "",
        password: "",
        email: "",
        fullName: "",
        role: "User",
        noTlp: ""
    })

    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const navigate = useNavigate()

    useEffect(() => {
        const token = localStorage.getItem("token")
        if (!token) {
            navigate("/")
            return
        }

        const decoded = JSON.parse(atob(token.split(".")[1]))
        const role = decoded.role || "User"

        if (role !== "Admin") {
            navigate("/")
            return
        }
    }, [navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        setError("")
        setSuccess("")

        try {
            const token = localStorage.getItem("token")

            if (!form.username || !form.email || !form.fullName || !form.role) {
                setError("Semua field wajib diisi")
                return
            }

            const response = await axiosInstance.post("/user", {
                username: form.username,
                password: form.password,
                email: form.email,
                fullName: form.fullName,
                role: form.role,
                noTlp: form.noTlp
            },
                { headers: { Authorization: `Bearer ${token}` } }
            )
            setSuccess(`User "${response.data.username}" berhasil dibuat`)
            setForm({ username: "", password: "", email: "", fullName: "", role: "User", noTlp: "" })
            setTimeout(() => navigate("/dashboard-admin"), 1000)
        }
        catch (err) {
            console.error(err)
            setError("Gagal membuat user")
        }
    }

    return (
        <Layout>
            <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl text-center font-semibold mb-6 text-gray-700">Tambah User</h2>

                {error && <p className="text-red-500 mb-4">{error}</p>}
                {success && <p className="text-green-500 mb-4">{success}</p>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                        <input
                            type="text"
                            name="username"
                            value={form.username}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                            placeholder="Masukkan username"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            required
                            placeholder="Masukkan password"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                            placeholder="Masukkan email"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                        <input
                            type="text"
                            name="fullName"
                            value={form.fullName}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                            placeholder="Masukkan nama lengkap"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nomor Telpon</label>
                        <input
                            type="number"
                            name="noTlp"
                            value={form.noTlp}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                            placeholder="Masukkan nama lengkap"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                        <select
                            name="role"
                            value={form.role}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                        >
                            <option value="User">User</option>
                            <option value="Admin">Admin</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-sky-500 hover:bg-sky-600 text-white py-2 rounded-md font-medium transition-colors"
                    >
                        Simpan
                    </button>
                </form>
            </div>
        </Layout>
    )
}