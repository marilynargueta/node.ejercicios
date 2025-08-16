// promedioNotas.js
const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

let notas = [];

const pedirNota = (numero) => {
  readline.question(`Ingrese la nota ${numero}: `, (input) => {
    notas.push(parseFloat(input));

    if (notas.length === 3) {
      const promedio = (notas[0] + notas[1] + notas[2]) / 3;
      console.log(`El promedio es: ${promedio}`);
      readline.close();
    } else {
      pedirNota(numero + 1);
    }
  });
};

pedirNota(1);
