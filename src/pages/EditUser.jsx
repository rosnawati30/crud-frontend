import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import axiosInstance from "../config/axiosInstance";

export default function EditUser() {

    const [form, setForm] = useState({
        username: "",
        newPassword: "",
        email: "",
        fullName: "",
        role: "User",
        noTlp: ""
    })

    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const navigate = useNavigate()
    const { id } = useParams()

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

        //fetch user 
        const fetchData = async () => {
            try {
                const response = await axiosInstance.get(`/user/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                })

                setForm({
                    username: response.data.username,
                    newPassword: "",
                    email: response.data.email,
                    fullName: response.data.fullName,
                    role: response.data.role,
                    noTlp: response.data.noTlp
                })
            }
            catch (err) {
                console.error(err)
                setError("Gagal mengambil data user")
            }
        }
        fetchData()
    }, [id, navigate]);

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
                setError("Semua field wajib diisi kecuali password")
                return
            }

            const body = {
                username: form.username,
                email: form.email,
                fullName: form.fullName,
                role: form.role,
                noTlp: form.noTlp
            }

            if (form.newPassword) {
                body.newPassword = form.newPassword
            }

            await axiosInstance.put(`/user/${id}`, body, {
                headers: { Authorization: `Bearer ${token}` }
            })

            setSuccess("User berhasil diperbarui")
            setTimeout(() => navigate("/dashboard-admin"), 1000)
        }
        catch (err) {
            console.error(err)
            setError("Gagal memperbarui data")
        }
    }

    return (
        <Layout>
            <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl text-center font-semibold mb-6 text-gray-700">Edit User</h2>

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
                            name="newPassword"
                            value={form.newPassword}
                            onChange={handleChange}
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
                            required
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