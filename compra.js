const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('Ingrese el precio unitario del producto: ', (precioInput) => {
  readline.question('Ingrese la cantidad de productos: ', (cantidadInput) => {
    const precio = parseFloat(precioInput);
    const cantidad = parseInt(cantidadInput);
    const total = precio * cantidad;
    console.log(`El costo total de la compra es: $${total.toFixed(2)}`);
    readline.close();
  });
});
