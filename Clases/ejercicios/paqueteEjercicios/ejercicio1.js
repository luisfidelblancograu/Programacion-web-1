const arr = [7, "paco", 4, 6, true, 14];

const result = arr.filter(value => (value % 2) == 0).map(value => value * 2).reduce((previo, current) => previo + current);

console.log(result);