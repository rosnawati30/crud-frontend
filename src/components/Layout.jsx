import Navbar from "./Navbar"
import Footer from "./Footer"

export default function Layout({ children }) {
    return (
        <div className="flex min-h-screen">
            <Navbar />

            <div className="flex-1 flex flex-col">
                <main className="flex-1 p-6 bg-gray-50">
                    {children}
                </main>

                <Footer />
            </div>
        </div>
    )
}