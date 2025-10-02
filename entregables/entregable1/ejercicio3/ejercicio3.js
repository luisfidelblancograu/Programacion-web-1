var action = 0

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

function generateToDo(element = "") {

  let tarea;

    if (element != "") {
     tarea = element;
  }
  else {
    tarea = document.getElementById("nuevaTarea").value;
  }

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

function downloadAPI() {
  if (action == 0) {
    action++;
    const url = "https://jsonplaceholder.typicode.com/todos"
    fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error("Error");
      }
      return response.json();
    })
    .then(data => {
      for (let i = 0; i < 10; i++) {
        generateToDo(data[i].title);
      }
    })
  }
  
}