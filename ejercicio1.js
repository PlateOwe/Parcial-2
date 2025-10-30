const readline = require('readline');

function ordenarAlfabeticamente(cadena) {
  return cadena.split('').sort((a, b) => a.localeCompare(b)).join('');
}

const rl1 = readline.createInterface({ input: process.stdin, output: process.stdout });

rl1.question('Ingrese una palabra o frase: ', (entrada) => {
  const resultado = ordenarAlfabeticamente(entrada);
  console.log(`Cadena ordenada: ${resultado}`);
  rl1.close();
});
