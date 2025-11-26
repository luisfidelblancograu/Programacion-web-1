import Metrica from "./Metrica";
function Dashboard() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 py-8">
      <Metrica
        title="Usuarios Activos"
        numero="245.8K"
        indicador="12.5%"
        signo="+"
        className="col-span-2"
        color="blue"
      ></Metrica>
      <Metrica
        title="Ingresos"
        numero="$89.4K"
        indicador="8.2%"
        signo="+"
        className=""
        color="green"
      ></Metrica>
      <Metrica
        title="Ventas"
        numero="1,284"
        indicador="3.7%"
        signo="-"
        className=""
        color="red"
      ></Metrica>
      <Metrica
        title="Conversión"
        numero="4.2%"
        indicador="0.9%"
        signo="+"
        className=""
        color="purple"
      ></Metrica>
      <Metrica
        title="Sesiones"
        numero="18.7K"
        indicador="15.3%"
        signo="+"
        className=""
        color="amber"
      ></Metrica>
      <Metrica
        title="Rebote"
        numero="42%"
        indicador="5.1%"
        signo="-"
        className=""
        color="red"
      ></Metrica>
    </section>
  );
}

export default Dashboard;
