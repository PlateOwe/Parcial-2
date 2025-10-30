const readline = require('readline');

function calcularSalario(salarioBase, horasExtras, valorHora) {
  return salarioBase + horasExtras * valorHora * 1.5;
}

const rl5 = readline.createInterface({ input: process.stdin, output: process.stdout });

rl5.question('Salario base: ', (salBaseStr) => {
  const salarioBase = parseFloat(salBaseStr);
  rl5.question('Número de horas extras: ', (horasStr) => {
    const horasExtras = parseFloat(horasStr);
    rl5.question('Valor de una hora normal: ', (valorStr) => {
      const valorHora = parseFloat(valorStr);
      const salarioTotal = calcularSalario(salarioBase, horasExtras, valorHora);
      console.log(`Salario total: $${salarioTotal.toFixed(2)}`);
      rl5.close();
    });
  });
});
