const { sumar, restar, dividir } = require('./calculadora');

test('Suma 1 + 2 para que dé 3', () => {
    expect(sumar(1, 2)).toBe(3);
});

// Prueba diseñada para fallar a propósito según el requerimiento de la evaluación
test('Resta 5 - 2 para que dé 10 (ESTA PRUEBA FALLARÁ)', () => {
    expect(restar(5, 2)).toBe(10);
});

test('Divide 10 / 2 para que dé 5', () => {
    expect(dividir(10, 2)).toBe(5);
});
// No testeamos la función 'multiplicar' para dejar código sin cobertura
