//const readline = require('readline');
import { createInterface} from 'readline';
import { divisao, exponenciacao, multiplicacao, raiz, soma, subtracao} from './operacoesMatematicas.js'

//const leitor = readline.createInterface({
const leitor = createInterface({
    input: process.stdin,
    output: process.stdout
})

leitor.question('Digite o primeiro número:\n> ', (numero1) => {    
    leitor.question('--------------------\nDigite a operação:\n+: Soma\n-: Subtração\n*: Multiplicação\n/: Divisão\n**: Exponenciação\n//: Raiz\n> ', (operacao) => {        
        leitor.question('--------------------\nDigite o segundo número:\n> ', (numero2) => {

            const num1 = Number(numero1);
            const num2 = Number(numero2);

            let resultado = null

            if(operacao == '+'){
                resultado = soma(num1, num2);
            } else if(operacao == '-') {
                resultado = subtracao(num1, num2);
            } else if(operacao == '*') {
                resultado = multiplicacao(num1, num2);
            } else if(operacao == '/') {
                resultado = divisao(num1, num2);
            } else if(operacao == '**') {
                resultado = exponenciacao(num1, num2);
            } else if(operacao == '//') {
                resultado = raiz(num1, num2);
            } else {
                console.log('Operação inválida!');
            }

            if(resultado != null) {
                console.log('O resultado é:', resultado);
            }

            leitor.close();
        });
    });
});