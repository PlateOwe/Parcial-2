const readline = require('readline');

function contarCaracteres(texto) {
  return texto.length;
}

const rl2 = readline.createInterface({ input: process.stdin, output: process.stdout });

rl2.question('Ingrese una palabra o frase: ', (entrada) => {
  const cantidad = contarCaracteres(entrada);
  console.log(`Cantidad de caracteres: ${cantidad}`);
  rl2.close();
});
