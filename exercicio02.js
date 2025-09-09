const totalJogo = 15000;
const popular = totalJogo * 0.1;
const geral = totalJogo * 0.5;
const arquibancadas = totalJogo * 0.3;
const cadeiras = popular;

const result = (popular*5)+(geral*10)+(arquibancadas*20)+(cadeiras*40);

console.log("a Renda total do jogo e : "+ result);