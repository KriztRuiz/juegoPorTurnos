import { calcularDaño, calcularCuracion } from "./utils.js";
import { getItemBaseById } from "../data/items.js";
import { calcularStatsJugador, gastarDurabilidadPorAtaque, gastarDurabilidadPorDefensa } from "./equipment.js";
import { actualizarProgresoMisiones } from "./quests.js";

// Estados alterados para jugador / enemigo
export function crearEstadoAlteradoVacio() {
    return {
        veneno: null,
        buffAtaque: null,
        buffDefensa: null,
    }
}

// Aplica veneno y reduce turnos de buffs al inicio de cada ronda
export function aplicarEfectosDeEstado(jugador, enemigo, estadoCombate, estadoJugador, estadoEnemigo) {
    // Helper interno para aplicar un estado sobre una entidad
    function aplicarEstadosEntidad(entidad, estadoEntidad, etiqueta) {
        // Veneno
        if (estadoEntidad.veneno && estadoEntidad.veneno.turnosRestantes > 0) {
            const daño = estadoEntidad.veneno.dañoPorTurno;
            entidad.hp -= daño;
            if (entidad.hp < 0) entidad.hp = 0;

            console.log(`☠️ ${etiqueta} sufre ${daño} de daño por veneno.`);

             estadoEntidad.veneno.turnosRestantes -= 1;
             if (estadoEntidad.veneno.turnosRestantes <= 0) {
                console.log(`💨 El veneno sobre ${etiqueta} se ha disipado.`);
                estadoEntidad.veneno = null;
             }
        }

        // Buff ataque
        if (estadoEntidad.buffAtaque && estadoEntidad.buffAtaque.turnosRestantes > 0) {
            estadoEntidad.buffAtaque.turnosRestantes -= 1;
            if (estadoEntidad.buffAtaque.turnosRestantes <= 0) {
                console.log(`⚔️ El aumento de ataque de ${etiqueta} se desvanece.`);
                estadoEntidad.buffAtaque = null;
            }
        }

        // Buff defensa
        if (estadoEntidad.buffDefensa && estadoEntidad.buffDefensa.turnosRestantes > 0) {
            estadoEntidad.buffDefensa.turnosRestantes -= 1 ;
            if (estadoEntidad.buffDefensa.turnosRestantes <= 0) {
                console.log(`🛡️ El aumento de defensa de ${etiqueta} se desvanece.`);
                estadoEntidad.buffDefensa = null;
            }
        }
    }

    if (estadoCombate.combateTerminado) return;

    aplicarEstadosEntidad(jugador, estadoJugador, "el jugador");
    aplicarEstadosEntidad(enemigo, estadoEnemigo, `el ${enemigo.nombre}`);

    // AHORA sí revisas si alguien murio por veneno
    if (revisarMuerteDespuesDeAccion(jugador, enemigo, estadoCombate)) {
        // Si devuelve true, alguien murio y el combate ya se marco como terminado,
        // asi que no se deberia seguir con los turnos.
        return;
    }
} 

export function crearEnemigoAleatorio(enemigosBase) {
    const indice = Math.floor(Math.random() * enemigosBase.length);
    const plantilla = enemigosBase[indice];

    return {
        nombre: plantilla.nombre,
        nivel: plantilla.nivel,
        hpMax: plantilla.hpMax,
        hp: plantilla.hpMax,
        ataques: plantilla.ataques,
        curacion: plantilla.curacion,
        tasaHuida: plantilla.tasaHuida,
        xpRecompensa: plantilla.xpRecompensa ?? 0,
        oroRecompensa: plantilla.oroRecompensa ?? 0,
        loot: plantilla.loot ?? []
    };
}

// --- Mostrar estado ---
export function mostrarEstado(jugador, enemigo) {
    console.log("===================");
    console.log(`🙍‍♂️ ${jugador.nombre} | HP: ${jugador.hp}/${jugador.hpMax} | Niv: ${jugador.nivel}`);
    console.log(`👾 ${enemigo.nombre} (NIV: ${enemigo.nivel}) | HP: ${enemigo.hp}/${enemigo.hpMax}`);
    console.log("===================");
}

// --- Subir de nivel ---
function intentarSubirNivel(jugador) {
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
            `✨ Subiste de nivel ${jugador.nivel}! ` + 
            `HP maximo ahora: ${jugador.hpMax}. XP proxima: ${jugador.xpSiguienteNivel}`
        );
    }

    if (subio) {
        alert(`Has subido al nivel ${jugador.nivel}!`);
    }
}

// --- Recompensas al ganar ---
function otorgarRecompensas(jugador, enemigo) {
    const xp = enemigo.xpRecompensa ?? 0;
    const oro = enemigo.oroRecompensa ?? 0;

    jugador.xp += xp;
    jugador.oro += oro;

    console.log(`🏅 Ganaste ${xp} XP y ${oro} de oro.`);

    // Loot aleatorio
    if (enemigo.loot && enemigo.loot.length > 0) {
        const indice = Math.floor(Math.random() * enemigo.loot.length);
        const itemId = enemigo.loot[indice];

        if (itemId && itemId !== "Nada") {
            jugador.inventario.push(itemId);

            const itemBase = getItemBaseById(itemId);
            const nombreItem = itemBase ? itemBase.nombre : itemId;

            console.log(`🎁 Obtuviste: ${nombreItem}`);
        }
    }

    intentarSubirNivel(jugador);
}

// Logica de los objetos en combate
function usarObjeto(jugador, enemigo, estadoCombate, estadoJugador, estadoEnemigo) {
    if (!jugador.inventario || jugador.inventario.length === 0) {
        console.log("No tienes objetos que usar.");
        alert("No tienes objetos que usar.");
        return;
    }

    let mensaje = "Elige un objeto para usar:\n";
    jugador.inventario.forEach((itemId, index) => {
        const base = getItemBaseById(itemId);
        const nombre = base ? base.nombre : itemId;
        mensaje += `${index + 1}. ${nombre}\n`;
    });
    mensaje += `${jugador.inventario.length + 1}. Cancelar\n`;

    const opcion = prompt(mensaje);
    const indiceElegido = parseInt(opcion, 10) - 1;

    // Si eligio cancelar o algo invalido
    if (
        Number.isNaN(indiceElegido) ||
        indiceElegido < 0 ||
        indiceElegido >= jugador.inventario.length
    ) {
        console.log("No usaste ningun objeto.");
        return;
    }

    const itemId = jugador.inventario[indiceElegido];
    const itemBase = getItemBaseById(itemId);

    if (!itemBase) {
        console.log(`No reconoces el objeto (${itemId}). No pasa nada.`);
        jugador.inventario.splice(indiceElegido, 1);
        return;
    }

    const efecto = itemBase.efecto || {};

    // Curacion simple
    if (typeof efecto.curacion === "number" && efecto.curacion > 0) {
        jugador.hp += efecto.curacion;
        if (jugador.hp > jugador.hpMax) jugador.hp = jugador.hpMax;

        console.log(`📦 Usas ${itemBase.nombre} y recuperas ${efecto.curacion} HP.`);
        alert(`Usaste ${itemBase.nombre} y recuperas ${efecto.curacion} HP.`);
        
        // Quitar objeto del inventario
        jugador.inventario.splice(indiceElegido, 1);
        return;
    }

    // Veneno
    if (efecto.tipo === "veneno") {
        const objetivo = efecto.objetivo === "jugador" ? jugador : enemigo;
        const estadoObjetivo = efecto.objetivo === "jugador" ? estadoJugador : estadoEnemigo;

        estadoObjetivo.veneno = {
            dañoPorTurno: efecto.dañoPorTurno ?? 1,
            turnosRestantes: efecto.turnos ?? 3
        };

        console.log(`☠️ Usas ${itemBase.nombre} y aplicas veneno sobre ${efecto.objetivo}.`);
        alert(`Aplicaste veneno sobre el ${efecto.objetivo}.`);

        jugador.inventario.splice(indiceElegido, 1);
        return;
    }

    // Buff de ataque
    if (efecto.tipo === "buffAtaque") {
        estadoJugador.buffAtaque = {
            bonus: efecto.bonus ?? 1,
            turnosRestantes: efecto.turnos ?? 3
        };

        console.log(`⚔️ Usas ${itemBase.nombre} y tu ataque aumenta temporalmente.`);
        alert("Tu ataque aumenta por algunos turnos.");

        jugador.inventario.splice(indiceElegido, 1);
        return;
    }

    // Buff de defensa
    if (efecto.tipo === "buffDefensa") {
        estadoJugador.buffDefensa = {
            bonus: efecto.bonus ?? 1,
            turnosRestantes: efecto.turnos ?? 3
        };

        console.log(`🛡️ Usas ${itemBase.nombre} y tu defensa aumenta temporalmente.`);
        alert(`Tu defensa aumenta por algunos turnos.`);

        jugador.inventario.splice(indiceElegido, 1);
        return;
    }

    // Si llega aqui, el objeto no tiene efecto programado
    console.log(`Usaste ${itemBase.nombre}, pero aun no has programado su efecto.`);
    alert(`Usaste ${itemBase.nombre}, pero aun no has programado su efecto...`);


    // Puedes decidir si lo consumes o no en este caso
    jugador.inventario.splice(indiceElegido, 1);
}

// --- Logica de muerte / fin del combate ---
function revisarMuerteDespuesDeAccion(jugador, enemigo, estado) {
    // origen es solo texto para posibles mensajes futuros, ahora no lo usaremos
    if (jugador.hp <= 0 && enemigo.hp <= 0) {
        console.log("🫂 Ambos caen al mismo tiempo. Empate dramatico.");
        estado.combateTerminado = true;
        mostrarEstado(jugador, enemigo);
        return true;
    } else if (enemigo.hp <= 0) {
        console.log(`🏆 Has derrotado al ${enemigo.nombre}`);
        actualizarProgresoMisiones(jugador, "matar_enemigo", {
            nombreEnemigo: enemigo.nombre
        });
        otorgarRecompensas(jugador, enemigo);
        estado.combateTerminado = true;
        mostrarEstado(jugador, enemigo);
        return true;
    } else if (jugador.hp <= 0) {
        console.log("Has caido en combate. GAME OVER.");
        estado.combateTerminado = true;
        mostrarEstado(jugador, enemigo);
        return true;
    }
    return false;
}

// --- Acciones del jugador ---
function ataqueJugador(jugador, enemigo, estado, estadoJugador) {
    const optionAtaque = prompt(
        "Elige un ataque: \n" +
        "1. Patada \n" +
        "2. Puñetazo \n"
    );

    let indiceAtaque = -1;

    if (optionAtaque === "1") {
        indiceAtaque = 0;
    } else if (optionAtaque === "2") {
        indiceAtaque = 1;
    } else {
        console.log("La opcion de ataque es invalida. \nPerdiste tu oportunidad de atacar.");
        return;
    }

    const ataque = jugador.ataques[indiceAtaque];
    let daño = calcularDaño(ataque);

    // Si hay buff de ataque activo, sumamos
    if (estadoJugador.buffAtaque) {
        daño += estadoJugador.buffAtaque.bonus ?? 0;
    }

    // Dañar al enemigo
    enemigo.hp -= daño;
    if (enemigo.hp <= 0) enemigo.hp = 0;

    // Gastar durabilidad del arma equipada
    gastarDurabilidadPorAtaque(jugador);

    // Efecto de curacion / daño colateral sobre el jugador
    if (ataque.curacion !== 0) {
        jugador.hp += ataque.curacion;

        if (jugador.hp > jugador.hpMax) jugador.hp = jugador.hpMax;
        if (jugador.hp < 0) jugador.hp = 0;
    }

    // Mensaje segun curacion
    let extraMsg = "";
    if (ataque.curacion > 0) {
        extraMsg = ` Recuperaste ${ataque.curacion} HP.`;
    } else if ( ataque.curacion < 0) {
        extraMsg = ` Te hiciste ${Math.abs(ataque.curacion)} HP de daño a ti mismo.`;
    }

    console.log(
        `💥 Usaste ${ataque.nombre} contra ${enemigo.nombre} e hiciste ${daño} de daño.` +
        extraMsg
    );

    // Revisar muertes
    revisarMuerteDespuesDeAccion(jugador, enemigo, estado);
}

function curarJugador(jugador) {
    const cura = Math.floor(Math.random() * 6) + 5;
    jugador.hp += cura;
    if (jugador.hp > jugador.hpMax) jugador.hp = jugador.hpMax;
    console.log(`Recuperaste ${cura} puntos de vida.`);
}

function intentarHuidaJugador(enemigo, estado) {
    const probHuida = enemigo.tasaHuida ?? 0.5;
    const escapeExitoso = Math.random() < probHuida;
    
    if (escapeExitoso) {
        console.log(`🏃 Intentaste huir... y lo lograste! Escapaste del ${enemigo.nombre}.`)
        estado.huyendo = true;
        estado.combateTerminado = true;
    } else {
        console.log(`😩 Intentaste huir... pero el ${enemigo.nombre} te alcanzo, el combate continua.`);
        // No termina el combate, continuamos con el ataque del enemigo.
    }
}

export function turnoJugador(jugador, enemigo, estado, estadoJugador, estadoEnemigo) {
    if (estado.combateTerminado) return;

    const option = prompt(
        "Elige una opcion: \n" +
        "1. Atacar \n" +
        "2. Curarte \n" +
        "3. Objetos \n" +
        "4. Huir"
    );

    // Si pulsa Cancel o deja vacio pierde el turno
    if (option === null || option.trim() === "") {
        console.log("No elegiste nada. Pierdes el turno por menso.");
        return;
    }

    if (option === "1") {
        // Logica del ataque del jugador
        ataqueJugador(jugador, enemigo, estado,estadoJugador);
    } else if (option === "2") {
        // curacion basica
        curarJugador(jugador);
    } else if (option === "3") {
        // usar itemId del inventario
        usarObjeto(jugador, enemigo, estado, estadoJugador, estadoEnemigo);
    } else if (option === "4") {
        // logica de huida
        intentarHuidaJugador(enemigo, estado);
    } else {
        console.log("Opcion no valida. Pierdes el turno por menso.");
    }
}

// --- Turno del enemigo ---
export function turnoEnemigo( jugador, enemigo, estado, estadoJugador, estadoEnemigo ) {
    // Si el combate termino, no hara nada...
    if (estado.combateTerminado || estado.huyendo) return;

    //Decidamos si se cura o si ataca
    let enemigoSeCuraEsteTurno = false;

    if (enemigo.curacion && enemigo.hp > 0 && enemigo.hp < enemigo.hpMax) {
        const porDebajoDeMitad = enemigo.hp<= enemigo.hpMax / 2;
        const probCura = porDebajoDeMitad ? 0.6 : 0.2;

        if(Math.random() < probCura) {
            enemigoSeCuraEsteTurno = true;
        }
    }

    if (enemigoSeCuraEsteTurno) {
        const cantidadCurada = calcularCuracion(enemigo.curacion);
        enemigo.hp += cantidadCurada;
        if (enemigo.hp > enemigo.hpMax) enemigo.hp = enemigo.hpMax;

        console.log(`❤️‍🩹 ${enemigo.nombre} decide curarse y recupera ${cantidadCurada} de HP.`);
    } else {
        const indiceAtaqueEnemigo = Math.floor(Math.random() * enemigo.ataques.length);
        const ataqueEnemigo = enemigo.ataques[indiceAtaqueEnemigo];
        const dañoBase = calcularDaño(ataqueEnemigo);

        const { defensaTotal } = calcularStatsJugador(jugador);
        let defensaExtra = 0;

        if (estadoJugador.buffDefensa) {
            defensaExtra += estadoJugador.buffDefensa.bonus ?? 0;
        }

        let dañoEnemigo = dañoBase - (defensaTotal + defensaExtra);
        if (dañoEnemigo < 1) dañoEnemigo = 1;

        //Daño al jugador
        jugador.hp -= dañoEnemigo;
        if (jugador.hp < 0) jugador.hp = 0;

        // Gastar durabilidad de armadura/accesorio
        gastarDurabilidadPorDefensa(jugador);

        // Efecto curacion / retroceso sobre el enemigo
        if (ataqueEnemigo.curacion !== 0) {
            enemigo.hp += ataqueEnemigo.curacion;

            if (enemigo.hp > enemigo.hpMax) enemigo.hp = enemigo.hpMax;
            if (enemigo.hp < 0) enemigo.hp = 0;
        }

        // Mensaje segun si se cura o se hace daño a si mismo
        let extraMsgEnemigo = "";
        if (ataqueEnemigo.curacion > 0) {
            extraMsgEnemigo = ` Se cura ${ataqueEnemigo.curacion} HP.`;
        } else if (ataqueEnemigo.curacion < 0) {
            extraMsgEnemigo = ` Se hizo ${Math.abs(ataqueEnemigo.curacion)} de daño.`;
        }

        console.log(
            `💣 ${enemigo.nombre} usa ${ataqueEnemigo.nombre} y te hace ${dañoEnemigo} de daño.` + 
            extraMsgEnemigo
        );

        // Revisar muertes
        revisarMuerteDespuesDeAccion(jugador, enemigo, estado);
    }
}