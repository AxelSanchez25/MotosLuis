import Link from "next/link"

export default function Navbar() {
    return (
        <nav className="flex flex-col gap-2  min-h-screen bg-white text-2xl w-64 font-bold text-center justify-center">
            <Link href="/motos" className="text-blue-500">
                Motos
            </Link>
            <Link href="/motosAlquiladas" className="text-red-500">
                Motos Alquiladas
            </Link>
        </nav>
    )
}