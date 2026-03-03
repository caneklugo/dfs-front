import Link from "next/link";
import Navbar from "@/components/Navbar";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";

export default function HomePage() {
  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-3xl font-bold mb-4">Bienvenido a DFS</h1>
        <p className="text-lg text-slate-700">Demo Full Stack: porductos login y mas.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card title="Productos">
          <p>Getion productos de manera sencilla.</p>
          <Link href="/productos"><Button>Ver productos</Button></Link>
        </Card>

        <Card title="Administración">
          <p>Accede a funciones administrativas.</p>
          <Link href="/admin"><Button variant="secondary">Acceder al panel de administración</Button></Link>
        </Card>

      </div>
    </div>
  )
}