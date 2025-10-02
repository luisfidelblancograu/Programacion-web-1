
const arr = [1,2,3,4,5,6]

console.log(arr[10]); // undefined

arr[10] = 100;

console.log(arr); // [ 1, 2, 3, 4, 5, 6, <4 empty items>, 100 ]