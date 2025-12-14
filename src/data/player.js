export const jugador = {
    nombre: "Tu",
    nivel: 1,
    xp: 0,
    xpSiguienteNivel: 75,
    oro: 0,
    hp: 30,
    hpMax: 30,
    hpMaxBase: 30,
    ataques: [
        {nombre: "Patada", dañoMin: 1, dañoMax: 10, curacion: 0, ataqueTipo: "cuerpo a cuerpo"},
        {nombre: "Puñetazo", dañoMin: 3, dañoMax: 6, curacion: 0, ataqueTipo: "cuerpo a cuerpo"}
    ],
    inventario: [],
    equipo: {
        mano: null,
        cabeza: null,
        torso: null,
        anillo: null,
    },
    ataqueBase: 0,
    defensaBase: 0,
    misionesActivas: [],
    misionesCompletadas: []
};