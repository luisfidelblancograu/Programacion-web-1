import { useState } from "react";
import NewTareaInput from "./newTareaInput";
import ListaTareas from "./listaTareas";

function Main({title}) {

  const [tareas, setTareas] = useState([]); // Estado para almacenar la lista de tareas

  const [contador, setContador] = useState(0); // Estado para asignar IDs únicos a las tareas


  const agregarTarea = (nuevaTarea) => {
    if (nuevaTarea != "") {

      const objetoTarea = {
        uid: "tarea-" + contador,
        texto: nuevaTarea,
        completada: false
      };

      setContador(contador + 1); // Incrementar el contador para la próxima tarea

      setTareas([...tareas, objetoTarea]);

      // console.log(tareas);
    }
  };

  const eliminarTarea = (uidTarea) => {
    console.log(uidTarea);
    const tareasActualizadas = tareas.filter((tarea) => tarea.uid != uidTarea);
    setTareas(tareasActualizadas);
  };

  const completarTarea = (uidTarea) => {
    console.log(uidTarea);
    const tareasActualizadas = tareas.map((tarea) => (tarea.uid == uidTarea) ? {...tarea, completada: !tarea.completada} : tarea); // Se realiza el cambio al elemento deseado
    setTareas(tareasActualizadas); // Se guarda la tarea actualizada en la lista
  };

  return (
    <main>
      <div>
        <h1>{title}</h1>
        <NewTareaInput agregarTarea={agregarTarea}></NewTareaInput>

        <ListaTareas tareas = {tareas} eliminarTarea={eliminarTarea} completarTarea={completarTarea}></ListaTareas>
      </div>
    </main>
  );
}

export default Main;