var action = 0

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
      const etiquetaUl = document.getElementById("lista");
      for (let i = 0; i < 10; i++) {
        const etiquetaLi = document.createElement("li");
        etiquetaLi.textContent = data[i].title;
        
        etiquetaUl.appendChild(etiquetaLi);

      }
    })
  }
  
}