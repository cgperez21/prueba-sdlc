const { sumar, restar, dividir, obtenerPrimero } = require('./calculadora');

test('Suma 1 + 2 para que de 3', () => {
    expect(sumar(1, 2)).toBe(3);
});

// Prueba disenada para fallar a proposito (requerimiento Parte 1)
test('Resta 5 - 2 para que de 10 (FALLA A PROPOSITO)', () => {
    expect(restar(5, 2)).toBe(10);
});

test('Divide 10 / 2 para que de 5', () => {
    expect(dividir(10, 2)).toBe(5);
});

test('Obtiene primer elemento de lista', () => {
    expect(obtenerPrimero([10, 20, 30])).toBe(10);
});
