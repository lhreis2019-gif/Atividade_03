const valorPrestacao = 100;
const taxaJuros = 10;
const tempoAtraso = 5;

const valorAtual = valorPrestacao + (valorPrestacao*(taxaJuros/100)*tempoAtraso);

console.log("O total da prestação em atraso e: " + valorAtual);