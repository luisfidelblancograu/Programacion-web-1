import Testimonio from './Testimonio';

function Testimonios() {
    return (
        <section className="grid gris-cols-1 lg:grid-cols-3 gap-4 py-6">
            <Testimonio
                photo="https://media.forgecdn.net/avatars/thumbnails/589/366/256/256/637960226136611727.png"
                name="Carlos García"
                comment="Excelente servicio y atención al cliente. ¡Muy recomendable!"
                stars={5}
            />
            <Testimonio
                photo="https://i.pinimg.com/736x/fa/d5/e7/fad5e79954583ad50ccb3f16ee64f66d.jpg"
                name="Luis Fernández"
                comment="La calidad del producto superó mis expectativas. ¡Volveré a comprar!"
                stars={4}
            />
            <Testimonio
                photo="https://cdn.pfps.gg/pfps/7368-egirl-pfp.png"
                name="María López"
                comment="Entrega rápida y el producto llegó en perfectas condiciones."
                stars={5}
            />
        </section>
    );
}

export default Testimonios;