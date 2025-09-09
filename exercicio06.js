const numero = 123;
const soma1 = Math.floor(numero/100);
const soma2 = Math.floor((numero%100)/10);

const soma3 = numero%10;

const somaTotal = soma3*100 + soma2 * 10 + soma1;

console.log("invertido : "+ somaTotal);