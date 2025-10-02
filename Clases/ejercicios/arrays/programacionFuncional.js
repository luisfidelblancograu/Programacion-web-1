const students = ["Juan", "Ana", "Luis", "María"];


// CASO 1 DE PROGRAMACION FUNCIONAL

const studentsINSO = students.map(student => {
    return {
        name: student,
        group: "INSO B"
    }
  });

  console.log(studentsINSO);


// CASO 2 DE PROGRAMACION FUNCIONAL

const studentsINSOC = students.map(student => function(student) {
    return {
      name: student,
      group: "INSO C"
    }
});

console.log(studentsINSOC);


// CASO 3 DE PROGRAMACION FUNCIONAL

function jsonDeclare(student) {
  return {
      name: student,
      group: "INSO A"
  }
}

const studentsINSOA = students.map(student => jsonDeclare(student));

console.log(studentsINSOA);