import {useState} from 'react'


function NewTarea({agregarTarea}) {

  const [nameTarea, setInputValue] = useState(""); // Estado para almacenar el texto del input

  const doAddTarea = () => {

    agregarTarea(nameTarea);
    setInputValue(""); // Limpiar el input
  }

  return (
    <div className='inputTarea'>
      <input type='text' 
      id='nuevaTarea' placeholder='Nueva tarea' 
      value={nameTarea} onChange={character => setInputValue(character.target.value)}/>
      <button onClick={doAddTarea}>Agregar Tarea</button>
    </div>
  )
}

export default NewTarea;