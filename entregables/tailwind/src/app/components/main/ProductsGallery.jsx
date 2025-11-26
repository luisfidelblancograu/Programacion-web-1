import Product from "./Product";

function ProductsGallery() {

    return (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <Product name="a" imgSrc="https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png" imgAlt="pajaro" price="0.69" className="md:col-span-2"></Product>
            <Product name="b" imgSrc="https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png" imgAlt="pajaro" price="0.69"></Product>
            <Product name="c" imgSrc="https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png" imgAlt="pajaro" price="0.69"></Product>
            <Product name="d" imgSrc="https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png" imgAlt="pajaro" price="0.69"></Product>
            <Product name="e" imgSrc="https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png" imgAlt="pajaro" price="0.69"></Product>
            <Product name="f" imgSrc="https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png" imgAlt="pajaro" price="0.69"></Product>
        </section>
    );

}

export default ProductsGallery;