export default function Footer() {
    return (
        <footer className="bg-sky-700 text-white py-4 mt-auto">
            <div className="max-w-6xl mx-auto px-4 flex justify-center">
                <p className="text-sm text-center">
                    ©{new Date().getFullYear()}
                </p>
            </div>
        </footer>
    );
}