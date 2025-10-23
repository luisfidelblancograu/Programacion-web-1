import GenerateToDo from './generateToDo';

function ListaTareas({tareas, eliminarTarea, completarTarea}) {

  tareas.map(tarea => (
          console.log(tarea.uid + " - " + tarea.texto + " - " + tarea.completada)
        ))

  return (

    <ul>

      {
        tareas.map(tarea => (
          <GenerateToDo uid={tarea.uid} tarea={tarea.texto} completada={tarea.completada}
          eliminarTarea={eliminarTarea} completarTarea={completarTarea}></GenerateToDo>
        ))
      }
      
    </ul>

  );

}

export default ListaTareas;