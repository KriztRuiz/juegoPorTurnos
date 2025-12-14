export const itemsBase = [
    // --- Materias primas ---
    {
        id: "palo_mediano",
        nombre: "Palo mediano",
        tipo: "material",
        descripcion: "Un palo de madera medianamente resistente.",
    },
    {
        id: "palo_largo",
        nombre: "Palo largo",
        tipo: "material",
        descripcion: "Ideal para fabricar lanzas o arcos simples.",
    },
    {
        id: "hueso_chico",
        nombre: "Hueso chico",
        tipo: "material",
        descripcion: "Restos de alguna criatura pequeña",
    },
    {
        id: "cuerda_simple",
        nombre: "Cuerda simple",
        tipo: "material",
        descripcion: "Puede usarse para fabricar arcos u otras herramientas.",
    },
    // --- Municion y armas simples ---
    {
        id: "flecha_simple",
        nombre: "Flecha simple",
        tipo: "material",
        descripcion: "Flecha comun, se usa junto con un arco."
    },
    {
        id: "arco_simple",
        nombre: "Arco simple",
        tipo: "arma",
        slot: "mano",
        ataqueBonus: 3,
        defensaBonus: 0,
        durabilidadMax: 25,
        durabilidadInicial: 25,
        requiereIdentificar: false,
        habilidadOcultaId: null,
        descripcion: "Un arco rudimentario hecho de madera y cuerda.",
    },
    // --- Consumibles de vida / buff ---
    {
        id: "pocion_pequeña",
        nombre: "Pocion pequeña",
        tipo: "consumible",
        efecto: { 
            tipo: "curacion",
            objetivo: "jugador",
            curacion: 15,
            turnos: 1
         },
        descripcion: "Restaura una pequeña cantidad de HP.",
    },
    {
        id: "pocion_mediana",
        nombre: "Pocion mediana",
        tipo: "consumible",
        efecto: { 
            tipo: "curacion",
            objetivo: "jugador",
            curacion: 30,
            turnos: 1
         },
        descripcion: "Restaura una cantidad moderada de HP.",
    },
    {
        id: "veneno_debil",
        nombre: "Veneno debil",
        tipo: "consumible",
        efecto: { 
            tipo: "veneno",
            objetivo: "enemigo",
            dañoPorTurno: 3,
            turnos: 5
         },
        descripcion: "Aplica un veneno ligero al enemigo.",
    },
    {
        id: "veneno_moderado",
        nombre: "Veneno moderado",
        tipo: "consumible",
        efecto: { 
            tipo: "veneno",
            objetivo: "enemigo",
            dañoPorTurno: 6,
            turnos: 5
         },
        descripcion: "Aplica un veneno moderado al enemigo",
    },
    {
        id: "pocima_ataque",
        nombre: "Pocima de ataque",
        tipo: "consumible",
        efecto: { 
            tipo: "buffAtaque",
            objetivo: "jugador",
            bonus: 2,
            turnos: 5
        },
        descripcion: "Aumenta el ataque en 2 por los siguientes 5 turnos.",
    },
    {
        id: "pocima_defensa",
        nombre: "Pocima de defensa",
        tipo: "consumible",
        efecto: {
            tipo: "buffDefensa",
            objetivo: "jugador",
            bonus: 5,
            turnos: 2
        },
        descripcion: "Aumenta la defensa en 5 por los siguientes 2 turnos.",
    },
    // --- Equipo defensivo ---
    {
        id: "tunica_ligera",
        nombre: "Tunica ligera",
        tipo: "armadura",
        slot: "torso",
        defensaBonus: 2,
        durabilidadMax: 20,
        durabilidadInicial: 20,
        requiereIdentificar: false,
        habilidadOcultaId: null,
        descripcion: "Ropa sencilla que ofrece una proteccion minima",
    },
    {
        id: "casco_cuero",
        nombre: "Casco cuero",
        tipo: "armadura",
        slot: "cabeza",
        defensaBonus: 1,
        durabilidadMax: 15,
        durabilidadInicial: 15,
        requiereIdentificar: false,
        habilidadOcultaId: null,
        descripcion: "Un casco basico de cuero",
    },
    {
        id: "anillo_simple",
        nombre: "Anillo simple",
        tipo: "accesorio",
        slot: "anillo",
        defensaBonus: 0,
        ataqueBonus: 0,
        durabilidadMax: 999,
        durabilidadInicial: 999,
        requiereIdentificar: true,
        habilidadOcultaId: "anillo_suerte",
        descripcion: "Un anillo sin valor aparente...",
    },
    // --- Armas cuerpo a cuerpo / magicas --- 
    {
        id: "espada_oxidada",
        nombre: "Espada oxidada",
        tipo: "arma",
        slot: "mano",
        ataqueBonus: 4,
        defensaBonus: 0,
        durabilidadMax: 20,
        durabilidadInicial: 20,
        requiereIdentificar: false,
        habilidadOcultaId: null,
        descripcion: "Una espada vieja, pero mejor que los puños.",
    },
    {
        id: "baculo_aprendiz",
        nombre: "Baculo de aprendiz",
        tipo: "arma",
        slot: "mano",
        ataqueBonus: 2,
        defensaBonus: 2,
        durabilidadMax: 30,
        durabilidadInicial: 30,
        requiereIdentificar: false,
        habilidadOcultaId: null,
        descripcion: "Un baculo simple usado por magos novatos.",
    }
];

// Helper para buscar la definicion base por id:
export function getItemBaseById(id) {
    return itemsBase.find((item) => item.id === id) || null;
}