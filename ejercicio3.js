const readline = require('readline');

function sumarPrecios(precios) {
  return precios.reduce((total, precio) => total + precio, 0);
}

const rl3 = readline.createInterface({ input: process.stdin, output: process.stdout });

let precios = [];
rl3.question('Precio del producto 1: ', (p1) => {
  precios.push(parseFloat(p1));
  rl3.question('Precio del producto 2: ', (p2) => {
    precios.push(parseFloat(p2));
    rl3.question('Precio del producto 3: ', (p3) => {
      precios.push(parseFloat(p3));
      const suma = sumarPrecios(precios);
      console.log(`Suma total: $${suma.toFixed(2)}`);
      rl3.close();
    });
  });
});
