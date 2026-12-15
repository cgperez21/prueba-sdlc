function sumar(a, b) { 
    return a + b; 
}

function restar(a, b) { 
    return a - b; 
}

function multiplicar(a, b) {
    // Esta línea quedará sin cobertura porque no crearemos una prueba para ella
    if (a === 0 || b === 0) return 0; 
    return a * b;
}

function dividir(a, b) { 
    return a / b; 
}

module.exports = { sumar, restar, multiplicar, dividir };
