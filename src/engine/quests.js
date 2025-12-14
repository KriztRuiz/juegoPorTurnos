// src/engine/quests.js

import { questsBase } from "../data/quests.js";
import { getItemBaseById } from "../data/items.js";

// ----------------- Helpers internos -----------------

function ensureQuestState(jugador) {
    if (!jugador.misionesActivas) jugador.misionesActivas = [];
    if (!jugador.misionesCompletadas) jugador.misionesCompletadas = [];
}

function getQuestBaseById(id) {
    return questsBase.find((q) => q.id === id) || null;
}

// subir nivel (mismo estilo que en combate, pero local a misiones)
function intentarSubirNivelPorMision(jugador) {
    let subio = false;

    while (jugador.xp >= jugador.xpSiguienteNivel) {
        jugador.xp -= jugador.xpSiguienteNivel;
        jugador.nivel += 1;
        jugador.hpMaxBase += 5;
        jugador.hpMax = jugador.hpMaxBase;
        jugador.hp = jugador.hpMax;
        jugador.xpSiguienteNivel = Math.floor(jugador.xpSiguienteNivel * 1.5);
        subio = true;

        console.log(
            `✨ Subiste al nivel ${jugador.nivel}! HP maximo ahora: ${jugador.hpMax}. ` +
            `XP siguiente nivel: ${jugador.xpSiguienteNivel}`
        );
    }

    if (subio) {
        alert(`Has subido al nivel ${jugador.nivel}!`);
    }
}

// aplica recompensas de una mision concreta
function aplicarRecompensasMision(jugador, quest) {
    const recompensas = quest.recompensas || {};
    const xp = recompensas.xp ?? 0;
    const oro = recompensas.oro ?? 0;
    const items = recompensas.items ?? [];

    if (xp > 0) {
        jugador.xp += xp;
        console.log(`🏅 Ganas ${xp} XP por la mision "${quest.titulo}".`);
    }

    if (oro > 0) {
        jugador.oro += oro;
        console.log(`💰 Obtienes ${oro} de oro por la mision "${quest.titulo}".`);
    }

    if (items.length > 0) {
        items.forEach((itemId) => {
            const base = getItemBaseById(itemId);
            if (!base) {
                console.log(`(Aviso) El item de recompensa "${itemId}" no existe en itemsBase.`);
                return;
            }
            jugador.inventario.push(base.id);
            console.log(`🎁 Recibes el objeto: ${base.nombre} (id: ${base.id}).`);
        });
    }

    // posible subida de nivel
    intentarSubirNivelPorMision(jugador);
}

// ----------------- API publica de quests -----------------

// para inicializar al cargar partida si quieres
export function inicializarMisionesJugador(jugador) {
    ensureQuestState(jugador);
}

// devuelve la lista de misiones que el jugador puede aceptar en una zona
export function listarMisionesDisponibles(jugador, zonaFiltrada = null) {
    ensureQuestState(jugador);

    return questsBase.filter((q) => {
        // filtro por zona si se pide
        if (zonaFiltrada && q.zona && q.zona !== zonaFiltrada) return false;

        // nivel
        if (q.requisitoNivel && jugador.nivel < q.requisitoNivel) return false;

        // ya completada
        if (jugador.misionesCompletadas.includes(q.id)) return false;

        // ya activa
        if (jugador.misionesActivas.some((m) => m.id === q.id)) return false;

        // prerequisitos
        if (Array.isArray(q.prerequisitosIds) && q.prerequisitosIds.length > 0) {
            const faltan = q.prerequisitosIds.filter(
                (idReq) => !jugador.misionesCompletadas.includes(idReq)
            );
            if (faltan.length > 0) return false;
        }

        return true;
    });
}

// acepta una mision por id
export function aceptarMision(jugador, questId) {
    ensureQuestState(jugador);

    const quest = getQuestBaseById(questId);
    if (!quest) {
        console.log(`❌ La mision con id "${questId}" no existe.`);
        return false;
    }

    // ya completada
    if (jugador.misionesCompletadas.includes(quest.id)) {
        console.log(`No puedes aceptar "${quest.titulo}": ya la completaste.`);
        return false;
    }

    // ya activa
    if (jugador.misionesActivas.some((m) => m.id === quest.id)) {
        console.log(`Ya tienes activa la mision "${quest.titulo}".`);
        return false;
    }

    // nivel
    if (quest.requisitoNivel && jugador.nivel < quest.requisitoNivel) {
        console.log(`No cumples el nivel requerido para "${quest.titulo}".`);
        return false;
    }

    // prerequisitos
    if (Array.isArray(quest.prerequisitosIds) && quest.prerequisitosIds.length > 0) {
        const faltan = quest.prerequisitosIds.filter(
            (idReq) => !jugador.misionesCompletadas.includes(idReq)
        );
        if (faltan.length > 0) {
            console.log(
                `Aun te faltan misiones previas para "${quest.titulo}": ${faltan.join(", ")}`
            );
            return false;
        }
    }

    jugador.misionesActivas.push({
        id: quest.id,
        progresoActual: 0,
        completada: false,
        entregada: false
    });

    console.log(`📜 Has aceptado la mision: "${quest.titulo}".`);
    return true;
}

// imprime un pequeño log de misiones
export function mostrarRegistroMisiones(jugador) {
    ensureQuestState(jugador);

    console.log("=== Misiones activas ===");
    if (jugador.misionesActivas.length === 0) {
        console.log("No tienes misiones activas.");
    } else {
        jugador.misionesActivas.forEach((m) => {
            const base = getQuestBaseById(m.id);
            const titulo = base ? base.titulo : m.id;
            const cantidadObjetivo = base?.cantidad ?? 1;
            console.log(
                `- ${titulo} [${m.completada ? "COMPLETADA" : "EN PROGRESO"}] ` +
                `( ${m.progresoActual}/${cantidadObjetivo} )`
            );
        });
    }

    console.log("=== Misiones completadas ===");
    if (jugador.misionesCompletadas.length === 0) {
        console.log("Aun no has completado misiones.");
    } else {
        jugador.misionesCompletadas.forEach((id) => {
            const base = getQuestBaseById(id);
            console.log(`- ${base ? base.titulo : id}`);
        });
    }
}

export function actualizarProgresoMisiones(jugador, tipoEvento, payload = {}) {
    ensureQuestState(jugador);

    jugador.misionesActivas.forEach((mision) => {
        if (mision.completada) return;

        const base = getQuestBaseById(mision.id);
        if (!base) return;

        const cantidadObjetivo = base.cantidad ?? 1;

        switch (base.tipo) {
            case "matar_enemigos":
                if (tipoEvento !== "matar_enemigo") break;
                if (payload.nombreEnemigo && payload.nombreEnemigo === base.objetivoId) {
                    mision.progresoActual += 1;
                }
                break;

            case "hablar_npc":
                if (tipoEvento !== "hablar_npc") break;
                if (payload.npcId && payload.npcId === base.objetivoId) {
                    // hablar con el NPC suele completar de golpe
                    mision.progresoActual = cantidadObjetivo;
                }
                break;

            case "recolectar_items":
                if (tipoEvento !== "obtener_item") break;
                if (payload.itemId && payload.itemId === base.objetivoId) {
                    const cant = payload.cantidad ?? 1;
                    mision.progresoActual += cant;
                }
                break;

            case "explorar_zona":
                if (tipoEvento !== "explorar_zona") break;
                if (payload.zonaId && payload.zonaId === base.objetivoId) {
                    mision.progresoActual = cantidadObjetivo;
                }
                break;

            default:
                // otros tipos en el futuro
                break;
        }

        if (mision.progresoActual >= cantidadObjetivo) {
            mision.completada = true;
            console.log(`✅ Mision completada: "${base.titulo}". Ve a entregarla.`);
        }
    });
}

// entregar misiones completadas a un NPC concreto
export function entregarMisionesCompletadas(jugador, npcId = null) {
    ensureQuestState(jugador);

    let entregoAlgo = false;

    jugador.misionesActivas.forEach((mision) => {
        if (!mision.completada || mision.entregada) return;

        const base = getQuestBaseById(mision.id);
        if (!base) return;

        // si la mision especifica npcEntregaId y no coincide, no se entrega aqui
        if (npcId && base.npcEntregaId && base.npcEntregaId !== npcId) return;

        // aplicar recompensas
        aplicarRecompensasMision(jugador, base);

        mision.entregada = true;
        jugador.misionesCompletadas.push(base.id);
        entregoAlgo = true;

        console.log(`📨 Entregas la mision "${base.titulo}".`);
    });

    // limpiar las que ya fueron entregadas
    jugador.misionesActivas = jugador.misionesActivas.filter(
        (m) => !m.entregada
    );

    if (!entregoAlgo) {
        console.log("No tienes misiones listas para entregar aqui.");
    }
}
