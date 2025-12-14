export function calcularDaño(ataque) {
    const min = ataque.dañoMin;
    const max = ataque.dañoMax;
    const rango = max - min;
    return Math.floor(Math.random() * (rango + 1)) + min;
}

export function calcularCuracion(config) {
    const min = config.min;
    const max = config.max;
    const rango = max - min;
    return Math.floor(Math.random() * (rango + 1)) + min;
}