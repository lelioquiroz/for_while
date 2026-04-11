/*for(let contador = 0; contador <= 10; contador++) {
    console.log(contador)
}*/

//const frutas = ["banana", "melão", "abacaxi", "pera", "uva"];
//console.log(frutas.length);

//const cache = frutas.length ;

/*for(let contador = 0; contador < cache; contador++) {
    console.log(frutas[contador])
}*/

//for (const fruta of frutas) {
  //  console.log(fruta)
//}

// for (let contador = 0; contador < cache; contador++) {
//     if (contador %2 == 0) {
//         console.log(frutas[contador]);
//     }
// }
// const cliente= {
//     nome: "João",
//     idade: 30,
//     cidade: "Osasco",
// };
// for (const dados in cliente) { 
//     console.log(dados);
//     console.log('${dados}:${cliente[dados]}');

// }
// console.log("Ok");
// prompt("ola mundo: ");
// let entrada = prompt("Digite um número: ");
// let contador = 10;
// while ( contador <= 10) {
   // console.log(contador);
   
// }
// let entradaUsuario = +prompt("Digite um número: ");


//  while (valorDigitado !=== 2 || entradaUsuario !== Number) {
//     console.log((entradaUsuario = +prompt("Digite outro número: ")));
//  }

let saldo = 10000;
let saque = +prompt("Digite o valor do saque: ");

saldo-= saque;

while (saldo >= saque) {
    console.log(`Saque de ${saque} realizado com sucesso!`);
    console.log('Saldo restante ${saldo}' );

}   

console.log("Saldo insuficiente para realizar o saque.");