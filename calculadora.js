const _ = require('lodash');

function sumar(a, b) {
    return a + b;
}

function restar(a, b) {
    return a - b;
}

function multiplicar(a, b) {
    if (a === 0 || b === 0) return 0;
    return a * b;
}

function dividir(a, b) {
    return a / b;
}

function obtenerPrimero(lista) {
    return _.first(lista);
}

module.exports = { sumar, restar, multiplicar, dividir, obtenerPrimero };
