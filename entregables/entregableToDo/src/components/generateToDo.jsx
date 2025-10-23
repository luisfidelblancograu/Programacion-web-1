function GenerateToDo({uid, tarea, completada ,completarTarea, eliminarTarea}) {

  const accionCompletarTarea = () => {
    completarTarea(uid);
  }

  const accionEliminarTarea = () => {
    eliminarTarea(uid);
  }

  console.log("Renderizando tarea: " + uid + " - " + tarea + " - " + completada);

  return (
    <li className={`todo-element ${completada ? "completed" : ""}`} >
      <span className="text-tarea" onClick={accionCompletarTarea}>{tarea}</span>
      <button className="eliminar" onClick={accionEliminarTarea}>Eliminar</button>
    </li>);
}

export default GenerateToDo;