export function soma(num1, num2) {
    return num1 + num2;
}

export function subtracao(num1, num2) {
    return num1 - num2;
}

export function multiplicacao(num1, num2) {
    return num1 * num2;
}

export function divisao(num1, num2) {
    return num1 / num2;
}

export function exponenciacao(num1, num2) {
    return num1 ** num2;
}

export function raiz(num1, num2) {
    //num1 = radicando e num2 = indice
    return Math.pow(num1, 1 / num2).toFixed(0);
} 




