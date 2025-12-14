import {jugador} from "../data/player.js";
import { bucleExterior } from "./world.js";
import { mostrarEquipo, equiparItem, desequiparItem } from "../engine/equipment.js";
import { menuTaller } from "./workshop.js";
import {
    listarMisionesDisponibles,
    aceptarMision,
    mostrarRegistroMisiones,
    entregarMisionesCompletadas,
    actualizarProgresoMisiones
} from "../engine/quests.js";

// --- Pueblo: acciones seguras ---
function descansarEnPueblo() {
    jugador.hp = jugador.hpMax;
    console.log("🏠 Descansas en la posada. Tus HP se restauran.");
    alert("Te has curado por completo en el pueblo.");
}

function menuEquipoJugador() {
    let salir = false;

    while (!salir) {
        const opcion = prompt(
            "Menu de equipo:\n" +
            "1. Ver equipo actual\n" +
            "2. Equipar objeto\n" +
            "3. Desequipar objeto\n" +
            "4. Volver al pueblo\n"
        );

        if (opcion === null) return;

        switch(opcion) {
            case "1":
                mostrarEquipo(jugador);
                break;

            case "2":
                equiparItem(jugador);
                break;

            case "3":
                desequiparItem(jugador);
                break;

            case "4":
                salir = true;
                break;
            default:
                alert("Opcion no valida.");
        }
    }
};

function mostrarEstadoJugador() {
    console.log("📊 ESTADO DEL JUGADOR");
    console.log(`Nombre: ${jugador.nombre}`);
    console.log(`Nivel: ${jugador.nivel}`);
    console.log(`XP: ${jugador.xp}/${jugador.xpSiguienteNivel}`);
    console.log(`HP: ${jugador.hp}/${jugador.hpMax}`);
    console.log(`Oro: ${jugador.oro}`);
    console.log(
        `Inventario: ${
            jugador.inventario.length
            ? jugador.inventario.join(", ")
            : "Vacio"
        }`
    )

    alert("Revisa la consola para ver tu estado detallado.");
}

function hablarConJefePueblo() {
    if (!jugador.recibioIntroGobierno) {
        alert(
            "Jefe del pueblo:\n\n" +
            "Bienvenido, aventurero. Este pueblo es tu punto seguro.\n" +
            "Fuera de estas murallas hay monstruos, recursos y oportunidades,\n" +
            "pero tambien peligros.\n\n" +
            "Desde ahora cuentas con tu licencia de aventurero. " +
            "Habla con la Jefa de misiones para recibir tu primer encargo oficial."
        );

        console.log("📜 Recibes tu licencia de aventurero.");
        jugador.recibioIntroGobierno = true;

        aceptarMision(jugador, "q_intro_habla_jefe_pueblo");

        actualizarProgresoMisiones(jugador, "hablar_npc", { npcId: "jefe_pueblo" });
    } else {
        alert(
            "Jefe del pueblo:\n\n" +
            "Ya tienes tu licencia. Habla con la Jefa de misiones " +
            "para aceptar mas encargos."
        );
    }
}


function menuJefaMisiones() {
    let salir = false;

    actualizarProgresoMisiones(jugador, "hablar_npc", {npcId: "jefa_misiones" });

    while(!salir) {
        const opcion = prompt(
            "Te encuentras frente a la Jefa de misiones.\n\n" +
            "1. Ver misiones disponibles\n" +
            "2. Aceptar una mision\n" +
            "3. Entregar misiones completadas\n" +
            "4. Ver tu registro de misiones\n" +
            "5. Volver a la oficina de gobierno\n"
        );

        if (opcion === null) return;

        switch (opcion) {
            case "1": {
                const disponibles = listarMisionesDisponibles(jugador);
                if (disponibles.length === 0) {
                    alert("No hay misiones nuevas para ti por ahora.");
                } else {
                    let mensaje = "Misiones disponibles:\n\n";
                    disponibles.forEach((q, index) => {
                        const nivelReq = q.requisitoNivel ?? 1;
                        mensaje += `${index + 1}. ${q.titulo} (Nivel recomendado: ${nivelReq})\n`;
                        mensaje += `   ${q.descripcion}\n\n`;
                    });
                    alert(mensaje);
                }
                break;
            }

            case "2": {
                const disponibles = listarMisionesDisponibles(jugador);
                if (disponibles.length === 0) {
                    alert("No hay misiones que puedas aceptar ahora.");
                    break;
                }

                let mensaje = "¿Que mision quieres aceptar?\n\n";
                disponibles.forEach((q, index) => {
                    mensaje += `${index + 1}. ${q.titulo}\n`;
                });
                mensaje += `${disponibles.length + 1}. Cancelar\n`;

                const entrada = prompt(mensaje);
                if (entrada === null) break;

                const indice = parseInt(entrada, 10) - 1;
                if (Number.isNaN(indice) || indice < 0 || indice > disponibles.length) {
                    alert("Opcion invalida.");
                    break;
                }

                if (indice === disponibles.length) {
                    // Cancelar
                    break;
                }

                const elegida = disponibles[indice];
                const ok = aceptarMision(jugador, elegida.id);
                if (ok) {
                    alert(`Has aceptado la mision: "${elegida.titulo}".`);
                } else {
                    alert("No se pudo aceptar la mision (revisa consola).");
                }
                break;
            }

            case "3":
                entregarMisionesCompletadas(jugador, "jefa_misiones");
                alert("Revisa la consola para ver si se entrego alguna mision.");
                break;

            case "4":
                mostrarRegistroMisiones(jugador);
                alert("Revisa la consola para ver el detalle de tus misiones.");
                break;

            case "5":
                salir = true;
                break;

            default:
                alert("Opcion invalida.");
        }
    }
}

function oficinaGobierno() {
    let salir = false;

    while (!salir) {
        const opcion = prompt(
            "Estas en la Oficina de gobierno.\n\n" +
            "1. Hablar con el Jefe del pueblo\n" +
            "2. Hablar con la Jefa de misiones\n" +
            "3. Volver a la plaza del pueblo\n"
        );

        if (opcion === null) return;

        switch (opcion) {
            case "1":
                hablarConJefePueblo();
                break;

            case "2":
                menuJefaMisiones();
                break;

            case "3":
                salir = true;
                break;

            default:
                alert("Opcion invalida.");
        }
    }
}

export function buclePueblo() {
    let salirDelJuego = false;

    alert("Bienvenido al Pueblo Inicial. Aqui estas a salvo.");

    while (!salirDelJuego) {
        const opcion = prompt(
            "Te encuentras en el pueblo.\n\n" +
            "1. Descansar en la posada\n" +
            "2. Gestionar equipo\n" +
            "3. Oficina de gobierno\n" +
            "4. Taller de crafteo\n" +
            "5. Salir del pueblo\n" +
            "6. Ver tu estado\n" +
            "7. Salir del Juego\n"
        );

        if (opcion === null) return;

        switch (opcion) {
            case "1":
                descansarEnPueblo();
                break;

            case "2":
                menuEquipoJugador();
                break;

            case "3":
                oficinaGobierno();
                break;

            case "4":
                menuTaller(jugador);
                break;

            case "5":
                bucleExterior();
                break;
            
            case "6":
                mostrarEstadoJugador();
                break;
            
            case "7":
                salirDelJuego = true;
                alert("Gracias por jugar.");
                break;

            default:
                alert("Opcion invalida.");
        }
    }
}