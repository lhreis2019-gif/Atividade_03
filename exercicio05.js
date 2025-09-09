const distribuidor = 0.12;
const imposto = 0.30;
const fabrica = 10000;

const custoD = fabrica * distribuidor;
const custoI = fabrica * imposto;
const soma = fabrica + custoI + custoD;

console.log("O custo do para o consumidor e : " + soma)