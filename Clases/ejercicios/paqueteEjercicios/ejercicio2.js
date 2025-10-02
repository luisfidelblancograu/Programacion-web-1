const arr1 = [5,6,7,1,2,3,10];
const arr2 = [5,6,7,5,4,9,8,11];

const comb = [...arr1, ...arr2];
// const comb = arr1.concat(...arr2);

const set = new Set(comb);

console.log(Array.from(set).reduce((before, value) => before += value) / set.size);



