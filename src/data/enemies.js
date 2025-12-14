export const enemigosBase= [
    {
        nombre: "Rata Salvaje",
        nivel: 1,
        hpMax: 15,
        ataques: [
            { nombre: "Mordisco", dañoMin: 2, dañoMax: 4, curacion: 0, ataqueTipo: "cuerpo a cuerpo" },
            { nombre: "Arañazo", dañoMin: 3, dañoMax: 4, curacion: 0, ataqueTipo: "cuerpo a cuerpo" }
        ],
        curacion: { min: 2, max: 8 },
        tasaHuida: 0.6,
        xpRecompensa: 8,
        oroRecompensa: 3,
        loot: ["Nada", "hueso_chico"]
    },
    {
        nombre: "Slime",
        nivel: 1,
        hpMax: 30,
        ataques: [
            { nombre: "Golpe Viscoso", dañoMin: 2, dañoMax: 4, curacion: 3, ataqueTipo: "sustancia"},
            { nombre: "Salpicadura Acida", dañoMin: 1, dañoMax: 10, curacion: -3, ataqueTipo: "sustancia" }
        ],
        curacion: { min: 4, max: 8 },
        tasaHuida: 0.05,
        xpRecompensa: 15,
        oroRecompensa: 5,
        loot: ["Nada", "pocion_pequeña", "Nada", "pocion_pequeña", "pocion_mediana"]
    },
    {
        nombre: "Murcielago",
        nivel: 1,
        hpMax: 20,
        ataques: [
            { nombre: "Mordizco", dañoMin: 2, dañoMax: 6, curacion: 0, ataqueTipo: "cuerpo a cuerpo" },
            { nombre: "Salpicadura acida", dañoMin: 1, dañoMax: 10, curacion: -3, ataqueTipo: "sustancia" }
        ],
        curacion: { min: 1, max: 3 },
        tasaHuida: 0.5,
        xpRecompensa: 12, 
        oroRecompensa: 4,
        loot: ["Nada", "pocion_pequeña", "hueso_chico"]
    },
    {
        nombre: "Goblin",
        nivel: 1,
        hpMax: 30,
        ataques: [
            { nombre: "Placaje", dañoMin: 4, dañoMax: 8, curacion: -2, ataqueTipo: "cuerpo a cuerpo" },
            { nombre: "Puñetazo", dañoMin: 3, dañoMax:6, curacion: 0, ataqueTipo: "cuerpo a cuerpo" }
        ],
        curacion: { min: 0, max: 3},
        tasaHuida: 0.4,
        xpRecompensa: 20,
        oroRecompensa: 8,
        loot: ["Nada", "hueso_chico", "cuerda_simple"]
    },
];