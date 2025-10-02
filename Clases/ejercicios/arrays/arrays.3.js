const arr = [
  {
    name: "Luis",
    group: "INSOA"
  },
  {
    name: "Ana",
    group: "INSG"
  },
  {
    name: "Maria",
    group: "INSOB"
  },
  {
    name: "Juan",
    group: "INSG"
  }
];

const arr2 = arr.filter(student => student.group == "INSG");
const juan = arr.find(student => student.name == "Juan");

console.log(arr2);
console.log(juan);

