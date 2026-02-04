//input
function calcularRank (vitorias, derrotas) {
     let saldoDeVitorias = vitorias - derrotas;
    let nivel = "";
//process
if (vitorias <=10) {
     nivel = "Ferro";
} else if (vitorias >= 11 && vitorias <= 20) {
    nivel = "Bronze";
} else if (vitorias >= 21 && vitorias <= 50) {
    nivel = "Prata";
} else if ( vitorias >= 51 && vitorias <= 80) {
    nivel = "Ouro";
} else if (vitorias >= 81 && vitorias <= 90) {
    nivel = "Diamante";
} else if (vitorias >= 91 && vitorias <= 100) {
    nivel = "Lendário";
} else if (vitorias >= 101) {
    nivel = "Imortal"; 
}
//output
return `O herói tem um saldo de ${saldoDeVitorias} está no nivel ${nivel}`;
}

console.log (calcularRank(150, 25));
