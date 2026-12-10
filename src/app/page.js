import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Proyectos from "@/components/sections/Proyectos";
import Servicios from "@/components/sections/Servicios";
import Clientes from "@/components/sections/Clientes";
import Contacto from "@/components/sections/Contacto";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Proyectos />
        <Servicios />
        <Clientes />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}
