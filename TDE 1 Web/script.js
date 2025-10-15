function somar(a, b) {
  return a + b;
}

function subtrair(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  return b !== 0 ? a / b : 'Erro: divisão por zero';
}

function mostrarResultado(operacao) {
  const num1 = Number(document.getElementById('num1').value);
  const num2 = Number(document.getElementById('num2').value);
  const resultado = operacao(num1, num2);
  document.getElementById('resultado').textContent = `Resultado: ${resultado}`;
}

const filtrarPares = function (array) {
  return array.filter(num => num % 2 === 0);
};

const calcularMedia = (array) => {
  const soma = array.reduce((acc, num) => acc + num, 0);
  return (array.length > 0) ? (soma / array.length) : 0;
};

document.getElementById('btnPares').addEventListener('click', () => {
  const array = pegarArray();
  const pares = filtrarPares(array);
  document.getElementById('resultadoArray').textContent = 
    pares.length > 0 ? `Números Pares: ${pares.join(', ')}` : 'Nenhum número par encontrado';
});

document.getElementById('btnMedia').addEventListener('click', () => {
  const array = pegarArray();
  const media = calcularMedia(array);
  document.getElementById('resultadoArray').textContent = 
    `Média: ${media.toFixed(2)}`;
});

function pegarArray() {
  const texto = document.getElementById('arrayInput').value;
  return texto.split(',').map(num => Number(num.trim())).filter(num => !isNaN(num));
}
