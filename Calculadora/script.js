const calcularQuadrado = (n) => n * n;
const calcularCubo = (n) => n * n * n;
const calcularRaizQuadrada = (n) => Math.sqrt(n);

const inputNumero = document.getElementById('numero');
const selectOperacao = document.getElementById('operacao');
const btnCalcular = document.getElementById('calcular');
const divResultado = document.getElementById('resultado');
const listaHistorico = document.getElementById('lista-historico');
const btnLimpar = document.getElementById('limpar');

let historico = [];

function executarCalculo() {
    const numero = parseFloat(inputNumero.value);

    if (isNaN(numero)) {
        alert('Digite um número válido');
        return;
    }

    let resultado;
    let operacao = selectOperacao.value;
    let nomeOperacao;

    if (operacao === 'quadrado') {
        resultado = calcularQuadrado(numero);
        nomeOperacao = 'Quadrado';
    } else if (operacao === 'cubo') {
        resultado = calcularCubo(numero);
        nomeOperacao = 'Cubo';
    } else if (operacao === 'raiz') {
        resultado = calcularRaizQuadrada(numero);
        nomeOperacao = 'Raiz Quadrada';
    }

    divResultado.innerHTML = `<p>${numero} ${nomeOperacao} = ${resultado.toFixed(4)}</p>`;
    divResultado.classList.add('ativo');

    historico.unshift({
        numero: numero,
        operacao: nomeOperacao,
        resultado: resultado.toFixed(4)
    });

    atualizarHistorico();
    inputNumero.value = '';
}

function atualizarHistorico() {
    listaHistorico.innerHTML = '';
    historico.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.numero} ${item.operacao} = ${item.resultado}`;
        listaHistorico.appendChild(li);
    });
}

function limparHistorico() {
    historico = [];
    atualizarHistorico();
    divResultado.classList.remove('ativo');
}

btnCalcular.addEventListener('click', executarCalculo);
inputNumero.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        executarCalculo();
    }
});
btnLimpar.addEventListener('click', limparHistorico);
