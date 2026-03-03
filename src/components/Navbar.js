'use client'
import { clearToken, getToken } from "@/lib/auth";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

function NavLink({ href, children }) {
    const pathname = usePathname();
    const isActive = pathname === href;
    return (
        <Link 
            href={href}
            className={`px-3 py-2 rounded-md text-sm font-medium ${isActive ? "bg-slate-200 text-slate-900" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`}
        >
            {children}
        </Link>
    );
}

export default function Navbar() {
    const router = useRouter();
    const token = getToken();
    const handleLogout = () => {
        clearToken();
        router.push("/login");
        router.refresh();
    }
    return (
        <header className="border-b bg-white">
            <div className="container mx-auto flex items-center justify-between py-4 px-4">
                <Link href="/" className="text-xl font-bold text-slate-900">DFS</Link>
            <nav className="flex items-center gap-2">
                <NavLink href="/">Inicio</NavLink>
                <NavLink href="/productos">Productos</NavLink>
                {token ? (
                    <>
                        <NavLink href="/producto/nuevo">Crear producto</NavLink>
                        <button onClick={handleLogout} className="px-3 py-2 rounded-md text-sm font-medium text-red-600 hover:bg-red-100 hover:text-red-900">
                            Cerrar sesión
                        </button>
                    </>
                ) : (
                    <NavLink href="/login">Iniciar sesión</NavLink>
                )}
            </nav>
        </div>   
        </header>
        // <nav className="mt-3">
        //   <ul className="flex space-x-4">
        //     <li><Link href="/">Inicio</Link></li>
        //     <li><Link href="/login">Ir al Login</Link></li>
        //     <li><Link href="/productos">Ir a Productos</Link></li>
        //     <li><Link href="/about">Ir al About</Link></li>
        //   </ul>
        // </nav>
    );
}