const prompt = require("prompt-sync")();
console.clear();

// 1
// let tabuada = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let numero = Number(prompt("Digite um número: "));

// for (let i of tabuada) {
//   console.log(`${numero} X ${i} = ${numero * i}`);
// }

// 2
// let numeros = [5, 19, 20, 25, 10];
// console.log("Números pares: ");

// for (numero of numeros) {
//   if (numero % 2 === 0) {
//     console.log(numero);
//   }
// }

// 3
// let nomes = ["Gabriel", "Victor", "Lucas", "Vilson"];

// for (let nomeV of nomes) {
//   if (nomeV[0] === "V") {
//     console.log(nomeV);
//   }
// }

// 4
// let numerosPares = [];

// for (let i = 10; i <= 50; i++) {
//   if (i % 2 === 0) {
//     numerosPares.push(i);
//   }
// }

// console.log(numerosPares);

// 5
// let medias = [2, 7, 3, 8, 10, 4];

// console.log("Recuperação: ");

// for (media of medias) {
//   if (media < 5) {
//     console.log(media);
//   }
// }

// 6
// let notas = [2, 7, 3, 8, 10, 4];
// let maior = notas[0];

// for (let nota of notas) {
//   if (nota > maior) {
//     maior = nota;
//   }
// }
// console.log(maior);



let num = Math.random() * 6;

console.log(num.toFixed(0))