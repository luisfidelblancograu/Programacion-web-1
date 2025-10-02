// Ejercicio 1

const arr1 = [1,2,3,4,5,6,7,8,9];

const arr2 = [...arr1];

arr1[3] = 69;

arr2[4] = 78;

console.log(arr1);

console.log(arr2);

// Ejercicio 2

const arrO1 = [
  {
    name: "Luis",
    color: "rojo"
  },
  {
    name: "Ana",
    color: "azul"
  },
  {
    name: "Maria",
    color: "rosa"
  },
  {
    name: "Juan",
    color: "verde"
  }
];

const arrO2 = [...arrO1, {name: "F", color: "negro"}];

arrO2[0].name = "Fidel";

console.log(arrO1);
console.log(arrO2);
