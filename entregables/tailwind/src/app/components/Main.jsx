import Hero from "@/app/components/main/Hero";
import Caracteristicas from "@/app/components/main/Caracteristicas";
import ProductsGallery from "@/app/components/main/ProductsGallery";
import Dashboard from "@/app/components/main/Dashboard";
import Testimonios from "@/app/components/main/Testimonios";

function Main() {

    return (
        <main className="bg-yellow-50">
            <Hero></Hero>
            <Caracteristicas></Caracteristicas>
            <ProductsGallery></ProductsGallery>
            <Dashboard></Dashboard>
            <Testimonios></Testimonios>
        </main>
    );

}

export default Main;