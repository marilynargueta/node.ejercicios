const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('Ingrese una cantidad en kilómetros: ', (input) => {
  const km = parseFloat(input);
  const millas = km * 0.621371;
  console.log(`Resultado: ${millas.toFixed(2)} millas`);
  readline.close();
});
