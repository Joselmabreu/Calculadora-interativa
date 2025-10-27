// Variáveis de estado da calculadora
let primeiroOperando = null; // Armazena o primeiro número
let operador = null;        // Armazena a operação (+, -, *, /)
let aguardandoSegundoOperando = false; // Flag para saber se estamos digitando o segundo número
let displayValue = '0';     // Valor atual exibido

// Elemento do Display
const display = document.getElementById('display');

// Atualiza o display no HTML
function atualizarDisplay() {
    display.textContent = displayValue;
}

// **Função 1: Capturar cliques dos botões e Concatenar números**
function inputNumero(num) {
    if (aguardandoSegundoOperando) {
        // Se estiver aguardando o segundo número, substitui o display
        displayValue = num;
        aguardandoSegundoOperando = false;
    } else {
        // Caso contrário, concatena.
        // Evita múltiplos zeros no início e múltiplos pontos.
        if (num === '.' && displayValue.includes('.')) {
            return; // Ignora se já tem ponto
        }
        
        if (displayValue === '0' && num !== '.') {
            displayValue = num; // Substitui o '0' inicial
        } else {
            displayValue += num;
        }
    }
    atualizarDisplay();
}

// **Função 2: Armazenar o primeiro operando e a operação**
function inputOperador(proximoOperador) {
    // Converte o valor atual do display para número
    const valorInput = parseFloat(displayValue);

    // Se o primeiro operando for nulo, armazena o valor atual
    if (primeiroOperando === null) {
        primeiroOperando = valorInput;
    } 
    // Se o segundo operando está sendo digitado, não faz nada
    else if (aguardandoSegundoOperando) {
        operador = proximoOperador;
        return;
    }
    // Se já temos um operador e um primeiro operando, calcula o resultado intermediário
    else if (operador) {
        const resultado = realizarCalculo(primeiroOperando, valorInput, operador);
        
        // Atualiza o display com o resultado
        displayValue = String(resultado);
        atualizarDisplay();
        
        // O resultado se torna o novo primeiro operando
        primeiroOperando = resultado;
    }

    // Define o novo operador e a flag
    aguardandoSegundoOperando = true;
    operador = proximoOperador;
}


// **Função 3: Realizar o cálculo**
function realizarCalculo(num1, num2, op) {
    switch (op) {
        case '+':
            return num1 + num2;
        case '-':
            return num1 - num2;
        case '*':
            return num1 * num2;
        case '/':
            // **Tratar casos de divisão por zero**
            if (num2 === 0) {
                return 'Erro/0';
            }
            return num1 / num2;
        default:
            return num2; // Deve retornar o segundo número se a operação for inválida/nula
    }
}

// Função para o botão de igual (=)
function acaoIgual() {
    if (operador === null || aguardandoSegundoOperando) {
        return; // Nada para calcular
    }

    const segundoOperando = parseFloat(displayValue);
    
    let resultado = realizarCalculo(primeiroOperando, segundoOperando, operador);
    
    // Formatação especial para erro
    if (resultado === 'Erro/0') {
        displayValue = resultado;
        primeiroOperando = null;
    } else {
        // Arredonda para evitar problemas de ponto flutuante, se necessário
        // Usei toFixed(8) para manter boa precisão
        displayValue = String(parseFloat(resultado.toFixed(8)));
        primeiroOperando = parseFloat(resultado.toFixed(8)); // O resultado se torna o primeiro operando
    }
    
    operador = null; // Limpa o operador
    aguardandoSegundoOperando = true; // Prepara para a próxima entrada (substituirá o display)

    atualizarDisplay();
}

// Ações especiais (AC, +/-, %)
function acaoEspecial(acao) {
    switch (acao) {
        case 'limpar':
            displayValue = '0';
            primeiroOperando = null;
            operador = null;
            aguardandoSegundoOperando = false;
            break;
        case 'mudarSinal':
            displayValue = String(parseFloat(displayValue) * -1);
            if (!aguardandoSegundoOperando && primeiroOperando !== null) {
                 primeiroOperando = parseFloat(displayValue);
            }
            break;
        case '%':
            displayValue = String(parseFloat(displayValue) / 100);
            if (!aguardandoSegundoOperando && primeiroOperando !== null) {
                 primeiroOperando = parseFloat(displayValue);
            }
            break;
    }
    atualizarDisplay();
}


// Event Listener: Captura todos os cliques
const botoes = document.querySelector('.botoes');

botoes.addEventListener('click', (event) => {
    const target = event.target;
    
    if (!target.matches('button')) {
        return; // Garante que só reagimos a cliques em botões
    }

    // Botões de Número e Ponto
    if (target.classList.contains('numero')) {
        inputNumero(target.dataset.numero);
        return;
    }

    // Botões de Operação (+, -, *, /)
    if (target.dataset.operacao) {
        inputOperador(target.dataset.operacao);
        return;
    }
    
    // Botão de Igual (=)
    if (target.dataset.acao === 'igual') {
        acaoIgual();
        return;
    }

    // Botões de Ação Especial (AC, +/-, %)
    if (target.dataset.acao) {
        acaoEspecial(target.dataset.acao);
        return;
    }
});

// Inicialização
atualizarDisplay();