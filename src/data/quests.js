// data/quests.js

export const questsBase = [
    // 1) INTRO DEL PUEBLO
    {
        id: "q_intro_habla_jefe_pueblo",
        titulo: "Bienvenido al pueblo",
        descripcion:
            "El jefe del pueblo quiere hablar contigo sobre los peligros en las cercanias y las oportunidades para un aventurero novato.",
        tipo: "hablar_npc",
        npcId: "jefe_pueblo",
        zona: "pueblo",
        requisitoNivel: 1,
        prerequisitosIds: [],
        objetivoId: "jefe_pueblo", // por ahora simbolico
        cantidad: 1,
        recompensas: {
            xp: 5,
            oro: 0,
            items: [],
        },
    },

    // 2) SAGA DE LAS RATAS
    {
        id: "q_ratas_en_los_almacenes",
        titulo: "Ratas en los almacenes",
        descripcion:
            "Las ratas salvajes estan destrozando los sacos de grano cerca del pueblo. El jefe te pide que elimines algunas para dar el ejemplo.",
        tipo: "matar_enemigos",
        npcId: "jefe_pueblo",
        zona: "afueras_pueblo",
        requisitoNivel: 1,
        prerequisitosIds: ["q_intro_habla_jefe_pueblo"],
        objetivoId: "Rata Salvaje", // coincide con enemigo.nombre
        cantidad: 3,
        recompensas: {
            xp: 12,
            oro: 6,
            items: ["pocion_pequeña"],
        },
    },
    {
        id: "q_ratas_problema_mayor",
        titulo: "Un problema mayor de ratas",
        descripcion:
            "Las ratas siguen apareciendo incluso despues de tu primera limpieza. El jefe sospecha que hay un nido cercano.",
        tipo: "matar_enemigos",
        npcId: "jefe_pueblo",
        zona: "afueras_pueblo",
        requisitoNivel: 2,
        prerequisitosIds: ["q_ratas_en_los_almacenes"],
        objetivoId: "Rata Salvaje",
        cantidad: 6,
        recompensas: {
            xp: 25,
            oro: 12,
            items: ["pocion_mediana"],
        },
    },

    // 3) SAGA ARTESANO / FLECHAS / ARCOS
    {
        id: "q_materiales_para_flechas",
        titulo: "Materiales para flechas",
        descripcion:
            "El artesano del pueblo quiere hacer flechas simples, pero necesita huesos chicos de las criaturas cercanas.",
        tipo: "recolectar_items",
        npcId: "artesano",
        zona: "afueras_pueblo",
        requisitoNivel: 1,
        prerequisitosIds: ["q_intro_habla_jefe_pueblo"],
        objetivoId: "hueso_chico", // item.id
        cantidad: 5,
        recompensas: {
            xp: 18,
            oro: 10,
            items: ["flecha_simple", "flecha_simple", "flecha_simple"],
        },
    },
    {
        id: "q_madera_para_arcos",
        titulo: "Madera para arcos",
        descripcion:
            "El artesano necesita palos largos para fabricar arcos simples. A cambio promete mejorar tu equipo inicial.",
        tipo: "recolectar_items",
        npcId: "artesano",
        zona: "bosque_cercano",
        requisitoNivel: 2,
        prerequisitosIds: ["q_materiales_para_flechas"],
        objetivoId: "palo_largo",
        cantidad: 3,
        recompensas: {
            xp: 22,
            oro: 15,
            items: ["arco_simple"],
        },
    },
    {
        id: "q_cuerdas_para_el_artesano",
        titulo: "Cuerdas para el artesano",
        descripcion:
            "Para terminar sus arcos, el artesano necesita cuerdas simples. Te pide que consigas algunas en tus viajes.",
        tipo: "recolectar_items",
        npcId: "artesano",
        zona: "afueras_pueblo",
        requisitoNivel: 2,
        prerequisitosIds: ["q_madera_para_arcos"],
        objetivoId: "cuerda_simple",
        cantidad: 2,
        recompensas: {
            xp: 20,
            oro: 18,
            items: ["flecha_simple", "flecha_simple"],
        },
    },

    // 4) SAGA SLIMES / ALQUIMISTA
    {
        id: "q_slimes_cerca_del_pueblo",
        titulo: "Slimes cerca del pueblo",
        descripcion:
            "Unos slimes viscosos se han acercado demasiado a los huertos. El granjero teme por sus cultivos.",
        tipo: "matar_enemigos",
        npcId: "granjero",
        zona: "afueras_pueblo",
        requisitoNivel: 1,
        prerequisitosIds: ["q_intro_habla_jefe_pueblo"],
        objetivoId: "Slime",
        cantidad: 2,
        recompensas: {
            xp: 15,
            oro: 8,
            items: ["pocion_pequeña"],
        },
    },
    {
        id: "q_barro_para_el_alquimista",
        titulo: "Barro viscoso para el alquimista",
        descripcion:
            "El alquimista quiere estudiar a los slimes para crear mejores pocimas. Necesita que derrotes varias criaturas gelatinosas.",
        tipo: "matar_enemigos",
        npcId: "alquimista",
        zona: "afueras_pueblo",
        requisitoNivel: 2,
        prerequisitosIds: ["q_slimes_cerca_del_pueblo"],
        objetivoId: "Slime",
        cantidad: 4,
        recompensas: {
            xp: 28,
            oro: 20,
            items: ["pocion_mediana", "pocima_ataque"],
        },
    },

    // 5) SAGA CUEVA / MURCIELAGOS
    {
        id: "q_murcielagos_en_la_cueva",
        titulo: "Murcielagos en la cueva",
        descripcion:
            "Se escuchan chillidos desde una cueva cercana. El tabernero teme que espanten a los viajeros y afecten el negocio.",
        tipo: "matar_enemigos",
        npcId: "tabernero",
        zona: "cueva_murcielagos",
        requisitoNivel: 2,
        prerequisitosIds: ["q_ratas_problema_mayor"],
        objetivoId: "Murcielago",
        cantidad: 4,
        recompensas: {
            xp: 30,
            oro: 22,
            items: ["veneno_debil"],
        },
    },
    {
        id: "q_restos_de_murcielago",
        titulo: "Restos de murcielago",
        descripcion:
            "El alquimista asegura que puede crear una pocima especial usando restos oseos de murcielagos u otros huesos chicos similares.",
        tipo: "recolectar_items",
        npcId: "alquimista",
        zona: "cueva_murcielagos",
        requisitoNivel: 3,
        prerequisitosIds: ["q_murcielagos_en_la_cueva"],
        objetivoId: "hueso_chico",
        cantidad: 3,
        recompensas: {
            xp: 35,
            oro: 25,
            items: ["pocima_defensa"],
        },
    },

    // 6) SAGA GOBLINS / CAMINO / MONTAÑA
    {
        id: "q_goblins_en_el_camino",
        titulo: "Goblins en el camino",
        descripcion:
            "Los mercaderes se quejan de ataques de goblins en el camino principal. El guardia del pueblo necesita ayuda para mantener la ruta segura.",
        tipo: "matar_enemigos",
        npcId: "guardia",
        zona: "camino_montana",
        requisitoNivel: 3,
        prerequisitosIds: ["q_slimes_cerca_del_pueblo"],
        objetivoId: "Goblin",
        cantidad: 3,
        recompensas: {
            xp: 40,
            oro: 30,
            items: ["pocion_mediana"],
        },
    },
    {
        id: "q_campamento_goblin",
        titulo: "El campamento de los goblins",
        descripcion:
            "El guardia ha localizado un pequeno campamento goblin en las montanas cercanas. Quiere que reduzcas su numero antes de que se organicen.",
        tipo: "matar_enemigos",
        npcId: "guardia",
        zona: "montana_goblins",
        requisitoNivel: 4,
        prerequisitosIds: ["q_goblins_en_el_camino"],
        objetivoId: "Goblin",
        cantidad: 6,
        recompensas: {
            xp: 60,
            oro: 50,
            items: ["espada_oxidada"],
        },
    },

    // 7) SAGA EQUIPO MAGO / GUERRERO / ARMADURA
    {
        id: "q_un_baculo_para_un_aprendiz",
        titulo: "Un baculo para un aprendiz",
        descripcion:
            "Un joven aprendiz de mago en el pueblo suena con tener su propio baculo, pero no tiene medios. Si encuentras uno sencillo, podrias ayudarlo.",
        tipo: "recolectar_items",
        npcId: "aprendiz_mago",
        zona: "afueras_pueblo",
        requisitoNivel: 2,
        prerequisitosIds: ["q_intro_habla_jefe_pueblo"],
        objetivoId: "baculo_aprendiz",
        cantidad: 1,
        recompensas: {
            xp: 25,
            oro: 15,
            items: ["pocion_mediana"],
        },
    },
    {
        id: "q_reforzar_tu_armadura",
        titulo: "Reforzar tu proteccion",
        descripcion:
            "El herrero cree que no sobreviviras mucho tiempo con ropa comun. Si llevas cierta cantidad de materiales, puede prepararte una proteccion ligera.",
        tipo: "recolectar_items",
        npcId: "herrero",
        zona: "afueras_pueblo",
        requisitoNivel: 2,
        prerequisitosIds: ["q_materiales_para_flechas"],
        objetivoId: "palo_mediano",
        cantidad: 4,
        recompensas: {
            xp: 22,
            oro: 10,
            items: ["tunica_ligera"],
        },
    },
    {
        id: "q_casco_para_un_novato",
        titulo: "Casco para un novato",
        descripcion:
            "El herrero esta dispuesto a fabricar un casco de cuero sencillo si le ayudas con algunos encargos previos.",
        tipo: "recolectar_items",
        npcId: "herrero",
        zona: "afueras_pueblo",
        requisitoNivel: 3,
        prerequisitosIds: ["q_reforzar_tu_armadura"],
        objetivoId: "hueso_chico",
        cantidad: 6,
        recompensas: {
            xp: 28,
            oro: 18,
            items: ["casco_cuero"],
        },
    },

    // 8) EXPLORACION
    {
        id: "q_primeros_pasos_en_el_bosque",
        titulo: "Primeros pasos en el bosque",
        descripcion:
            "Un cazador local quiere acompanarte en tu primera incursion al bosque cercano. Solo necesita que explores la zona y regreses con vida.",
        tipo: "explorar_zona",
        npcId: "cazador",
        zona: "bosque_cercano",
        requisitoNivel: 1,
        prerequisitosIds: ["q_intro_habla_jefe_pueblo"],
        objetivoId: "bosque_cercano",
        cantidad: 1,
        recompensas: {
            xp: 10,
            oro: 5,
            items: [],
        },
    },
    {
        id: "q_explora_la_cueva_profunda",
        titulo: "Explora la cueva profunda",
        descripcion:
            "Despues de limpiar la entrada, el tabernero te pide que explores la parte mas profunda de la cueva para asegurarte de que no haya algo peor.",
        tipo: "explorar_zona",
        npcId: "tabernero",
        zona: "cueva_murcielagos",
        requisitoNivel: 3,
        prerequisitosIds: ["q_murcielagos_en_la_cueva"],
        objetivoId: "cueva_murcielagos_profunda",
        cantidad: 1,
        recompensas: {
            xp: 45,
            oro: 35,
            items: ["pocima_defensa"],
        },
    },

    // 9) COSAS RARAS / ANILLOS
    {
        id: "q_un_anillo_sospechoso",
        titulo: "Un anillo sospechoso",
        descripcion:
            "Has oido rumores sobre un anillo que trae buena o mala suerte segun quien lo use. El identificador del pueblo quiere examinar uno si lo consigues.",
        tipo: "recolectar_items",
        npcId: "identificador",
        zona: "cualquier",
        requisitoNivel: 3,
        prerequisitosIds: [],
        objetivoId: "anillo_simple",
        cantidad: 1,
        recompensas: {
            xp: 40,
            oro: 25,
            items: ["pocion_mediana"],
        },
    },
];

// Helper simple, igual que getItemBaseById
export function getQuestBaseById(id) {
    return questsBase.find((q) => q.id === id) || null;
}
