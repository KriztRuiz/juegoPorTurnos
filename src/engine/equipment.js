import { getItemBaseById } from "../data/items.js";

// --- Calculo de stats totales del jugador ---
export function calcularStatsJugador(jugador) {
    let ataqueBonus = 0;
    let defensaBonus = 0;

    if (!jugador.equipo) {
        return {
            ataqueTotal: jugador.ataqueBase ?? 0,
            defensaTotal: jugador.defensaBase ?? 0,
        };
    }

    const slots = ["mano", "cabeza", "torso", "anillo"];

    for (const slot of slots) {
        const eq = jugador.equipo[slot];
        if (!eq) continue;

        const base = getItemBaseById(eq.id);
        if (!base) continue;

        if (typeof base.ataqueBonus === "number") {
            ataqueBonus += base.ataqueBonus;
        }
        if (typeof base.defensaBonus === "number") {
            defensaBonus += base.defensaBonus;
        }
    }

    const ataqueBase = jugador.ataqueBase ?? 0;
    const defensaBase = jugador.defensaBase ?? 0;

    return {
        ataqueTotal: ataqueBase + ataqueBonus,
        defensaTotal: defensaBase + defensaBonus,
    };
}

// --- Reducir durabilidad por atacar (arma en mano) --- 
export function gastarDurabilidadPorAtaque(jugador) {
    if (!jugador.equipo || !jugador.equipo.mano) return;

    const arma = jugador.equipo.mano;
    const base = getItemBaseById(arma.id);
    if (!base || !base.durabilidadMax) return;

    arma.durabilidadActual -= 1;
    if (arma.durabilidadActual <= 0) {
        console.log(`⚔️ Tu ${base.nombre} se rompio!`);
        alert(`Tu ${base.nombre} se rompio!`);
        jugador.equipo.mano = null;
    }
}

// --- Reducir durabilidad por recibir daño(armadura + accesorio) ---
export function gastarDurabilidadPorDefensa(jugador) {
    if(!jugador.equipo) return;

    const slots = ["cabeza", "torso", "anillo"];

    for (const slot of slots) {
        const pieza = jugador.equipo[slot];
        if (!pieza) continue;

        const base = getItemBaseById(pieza.id);
        if (!base || !base.durabilidadMax) continue;

        // Cada golpe reduce 1 punto de durablidad
        pieza.durabilidadActual -= 1;

        if (pieza.durabilidadActual <= 0) {
            console.log(`🛡️ Tu ${base.nombre} en slot ${slot} se rompio!`);
            alert(`Tu ${base.nombre} en slot ${slot} se rompio!`);
            jugador.equipo[slot] = null;
        }
    }
}

// --- Equipar items desde inventario ---
export function equiparItem(jugador) {
    if (!jugador.inventario || jugador.inventario.length ===0) {
        alert("No tienes objetos en el inventario para equipar.");
        return;
    }

    // Filtrar items equipables
    const equipables = jugador.inventario
        .map((itemId) => getItemBaseById(itemId))
        .filter((base) => base && ["arma", "armadura", "accesorio"].includes(base.tipo));

    if (equipables.length === 0) {
        alert("No tienes equipo que puedas usar.");
        return;
    }

    let mensaje = "Elige un objeto para equipar:\n";
    equipables.forEach((base, index) => {
        mensaje += `${index + 1}. ${base.nombre} (${base.tipo})\n`;
    });
    mensaje += `${equipables.length + 1}. Cancelar\n`;

    const opcion = prompt(mensaje);
    const indiceElegido = parseInt(opcion, 10) -1;

    if (Number.isNaN(indiceElegido) || indiceElegido < 0 || indiceElegido >= equipables.length) {
        console.log("No equipaste nada.");
        return;
    }

    const baseElegida = equipables[indiceElegido];

    // Aqui usamos el slot real del item (mano, cabeza, torso, anillo)
    const slot = baseElegida.slot;
    if (!slot || !jugador.equipo.hasOwnProperty(slot)) {
        alert("Este objeto no se puede equipar en ningun slot conocido.");
        return;
    }

    //Buscar el itemId concreto en el inventario (pudo haber duplicados).
    const indexEnInventario = jugador.inventario.findIndex((id) => id === baseElegida.id);
    if (indexEnInventario === -1) {
        console.log("No se encontro el item en el inventario (raro).");
        return;
    }

    // Si ya hay algo equipado en ese slot, lo devolvemos al inventario
    if (jugador.equipo[slot]) {
        jugador.inventario.push(jugador.equipo[slot].id);
    }

    // Equipar: sacamos del inventario y lo ponemos en equipo con durabilidad
    jugador.inventario.splice(indexEnInventario, 1);

    jugador.equipo[slot] = {
        id: baseElegida.id,
        durabilidadActual: baseElegida.durabilidadInicial ?? baseElegida.durabilidadMax ?? null,
    };

    alert(`Equipaste ${baseElegida.nombre} en el slot ${slot}.`);
}

// --- Desequipar item ---
export function desequiparItem(jugador) {
    if(!jugador.equipo) return;

    const opciones = [];
    if (jugador.equipo.mano) opciones.push("mano");
    if (jugador.equipo.cabeza) opciones.push("cabeza");
    if (jugador.equipo.torso) opciones.push("torso");
    if (jugador.equipo.anillo) opciones.push("anillo");

    if (opciones.length === 0) {
        alert("No tienes nada equipado.");
        return;
    }

    let mensaje = "¿Que slot quieres desequipar?\n";
    opciones.forEach((slot, index) => {
        const pieza = jugador.equipo[slot];
        const base = getItemBaseById(pieza.id);
        const nombreItem = base ? base.nombre : pieza.id;
        mensaje += `${index + 1}. ${slot} (${nombreItem}) \n`;
    });
    mensaje += `${opciones.length + 1}. Cancelar\n`;

    const opcion = prompt(mensaje);
    const indiceElegido = parseInt(opcion, 10) -1;

    if (Number.isNaN(indiceElegido) || indiceElegido < 0 || indiceElegido >= opciones.length) {
        console.log("No desequipaste nada.");
        return;
    }

    const slotElegido = opciones[indiceElegido];
    const pieza = jugador.equipo[slotElegido];
    if (!pieza) return;

    jugador.inventario.push(pieza.id);
    jugador.equipo[slotElegido] = null;

    const base = getItemBaseById(pieza.id);
    alert(`Desequipaste ${base ? base.nombre : pieza.id} del slot ${slotElegido}.`);
};

// -- Mostrar equipo actual (por consola) --
export function mostrarEquipo(jugador) {
    console.log('===== Equipo actual =====');
    const slots = ["mano", "cabeza", "torso", "anillo"];

    for (const slot of slots) {
        const pieza = jugador.equipo[slot];
        if (!pieza) {
            console.log(`${slot}: (vacio)`);
        } else {
            const base = getItemBaseById(pieza.id);
            const nombre = base ? base.nombre : pieza.id;
            const dur = pieza.durabilidadActual ?? "N/A";
            console.log(`${slot}: ${nombre} (dur: ${dur})`);
        }
    }

    console.log("=======================");
}