const readline = require('readline');

function aplicarDescuento(precio, porcentaje) {
  return precio - (precio * porcentaje / 100);
}

const rl4 = readline.createInterface({ input: process.stdin, output: process.stdout });

rl4.question('Precio del producto: ', (precioStr) => {
  const precio = parseFloat(precioStr);
  rl4.question('Porcentaje de descuento: ', (descStr) => {
    const descuento = parseFloat(descStr);
    const precioFinal = aplicarDescuento(precio, descuento);
    console.log(`Precio final con descuento: $${precioFinal.toFixed(2)}`);
    rl4.close();
  });
});
