
function createDelete() {
  const elementoBorrar = document.createElement("button");
  elementoBorrar.className = "eliminar"
  elementoBorrar.textContent = "Eliminar"
  elementoBorrar.addEventListener("click", event => deleteToDo(event));

  return elementoBorrar;
}

function createComplete() {
  const elementoCompletar = document.createElement("button");
  elementoCompletar.className = "completar"
  elementoCompletar.textContent = "Completar"
  elementoCompletar.addEventListener("click", event => completeToDo(event));

  return elementoCompletar;
}

function generateToDo() {

  const tarea = document.getElementById("nuevaTarea").value;

  if (tarea != "") {
    const elementoBorrar = createDelete();
    const elementoCompletar = createComplete();
    const elementoLista = document.getElementById("listaTareas");
    const elementoSpan = document.createElement("span");
    const elementoLi = document.createElement("li");


    elementoSpan.textContent = tarea;

    elementoLi.appendChild(elementoSpan);
    elementoLi.appendChild(elementoBorrar);
    elementoLi.appendChild(elementoCompletar);

    elementoLista.appendChild(elementoLi);
  }
  else {
    alert("Pon una tarea");
  }
}

function deleteToDo(event) {

  const elementoLi = event.target.parentElement;

  elementoLi.remove();

}

function completeToDo(event) {
  const elementoLi = event.target.parentElement;
  const elementoSpan = elementoLi.querySelector("span")
  elementoSpan.style.textDecoration = "line-through";
}