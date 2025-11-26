import Card from "./Card";

function Caracteristicas(){

    return (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 sm:gap-2 gap-4 lg:gap-6 mb-4">
            <Card></Card>
            <Card></Card>
            <Card></Card>
            <Card></Card>
            <Card></Card>
            
        </section>
    );

}

export default Caracteristicas;