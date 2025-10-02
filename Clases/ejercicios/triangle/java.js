
function calcularArea() {
    let base = document.getElementById("base").value;
    let altura = document.getElementById("altura").value;

    if (base > 0 && altura > 0) {
      let area = (base * altura) / 2;
      document.getElementById("resultado").value = area;

      document.getElementsByTagName("html")[0].style.backgroundColor = "white";
    }
    else {
      document.getElementsByTagName("html")[0].style.backgroundColor = "lightcoral";
      // alert("Por favor, ingrese valores positivos para base y altura.");
    }
  }


  function borrar() {
    document.getElementsByTagName("html")[0].style.backgroundColor = "white";

    document.getElementById("base").value = "";
    document.getElementById("altura").value = "";
    document.getElementById("resultado").value = "";
  }
