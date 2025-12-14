// src/menus/world.js

import { jugador } from "../data/player.js";
import { enemigosBase } from "../data/enemies.js";
import { turnoJugador, turnoEnemigo, mostrarEstado, crearEnemigoAleatorio, crearEstadoAlteradoVacio, aplicarEfectosDeEstado } from "../engine/combat.js";
import { actualizarProgresoMisiones } from "../engine/quests.js";

function combatirContraEnemigoAleatorio(opciones = {}) {
    const { enemigoAtacaPrimero = false} = opciones;

    const estado = {
        combateTerminado: false,
        huyendo: false
    };

    const estadoJugador = crearEstadoAlteradoVacio();
    const estadoEnemigo = crearEstadoAlteradoVacio();
    
    const enemigo = crearEnemigoAleatorio(enemigosBase);

    alert(`Un ${enemigo.nombre} salvaje aparecio!`);

    // Encuentro sorpresa: el enemigo ataca primero
    if (enemigoAtacaPrimero) {
        // Mostramos estado antes de que te pegue
        mostrarEstado(jugador, enemigo);
        turnoEnemigo(jugador, enemigo, estado, estadoJugador, estadoEnemigo);

        // Si aqui ya moriste  o paso algo raro, salimos
        if (estado.combateTerminado || estado.huyendo) {
            if (estado.huyendo) {
                alert("Saliste del combate con vida, pero sin gloria.");
                return "huida";
            }else if (jugador.hp > 0 && enemigo.hp <= 0) {
                alert("Victoria!");
                actualizarProgresoMisiones(jugador, "matar_enemigo", {
                    nombreEnemigo: enemigo.nombre,
                });

                return "victoria";
            } else if (jugador.hp <= 0) {
                alert("Perdiste, intentalo de nuevo.");
                return "derrota";
            }
            return "indefinido";
        }
    }

    while (!estado.combateTerminado && !estado.huyendo) {
        // Primero efectos de estados (veneno, bajada de turnos de buffs)
        aplicarEfectosDeEstado(jugador, enemigo, estado, estadoJugador, estadoEnemigo);
        if (estado.combateTerminado || estado.huyendo) break;

        mostrarEstado(jugador, enemigo);

        turnoJugador(jugador, enemigo, estado, estadoJugador, estadoEnemigo);
        if (estado.combateTerminado || estado.huyendo) break;

        turnoEnemigo(jugador, enemigo, estado, estadoJugador, estadoEnemigo);
    }

    if (estado.huyendo) {
        alert("Saliste del combate con vida, pero sin gloria.");
        return "huida";
    } else if (jugador.hp > 0 && enemigo.hp <= 0) {
        alert("Victoria!");
        actualizarProgresoMisiones(jugador, "matar_enemigo", {
            nombreEnemigo: enemigo.nombre,
        });
        return "victoria";
    } else if (jugador.hp <= 0 ) {
        alert("Perdiste, intentalo de nuevo.");
        return "derrota";
    }
    return "indefinido";
}

// Intentar un encuentro aleatorio en Las afueras.
// 1/3 de probabilidad. En estos encuentros el enemigo ataca primero.
function intentarEncuentroAleatorio() {
    // Si ya estas con 0 HP, no tiene sentido lanzar encuentros
    if (jugador.hp <= 0) {
        return "sin_hp";
    }

    const prob = Math.random();
    if(prob < 1 / 3) {
        console.log(" Sientes algo peligroso en el ambiente... ");
        const resultado = combatirContraEnemigoAleatorio({ enemigoAtacaPrimero: true });
        return resultado;
    }

    return "no_encuentro";
}

export function bucleExterior() {
    let volverAlPueblo = false;

    alert("Sales del pueblo y te encuentras en las afueras.");

    while (!volverAlPueblo) {
        const opcion = prompt(
            "Te encuentras fuera del pueblo.\n\n" +
            "1. Cazar monstruos en las cercanias\n" +
            "2. Ir a laberintos (no disponible aun)\n" +
            "3. Ir a montanas (no disponible aun)\n" +
            "4. Volver al pueblo\n"
        );

        switch (opcion) {
            case "1":
                if (jugador.hp <= 0) {
                    alert("Estas hecho polvo. Regresa al pueblo a descansar antes de luchar.");
                    break;
                }
                
                const resultado = combatirContraEnemigoAleatorio();
                if (resultado === "derrota") {
                    console.log("Vuelves al pueblo despues de ser derrotado.");
                    volverAlPueblo = true;
                } else if (resultado === "huida") {
                    console.log("Escapas del combate, pero sigues en las afueras.");
                } else if (resultado === "victoria") {
                    console.log("Venciste al monstruo y sigues explorando las afueras.");
                }

                // Despues de cazar, puede haber encuentro sorpresa
                if (!volverAlPueblo && jugador.hp > 0) {
                    const evento = intentarEncuentroAleatorio();
                    if (evento === "derrota") {
                        console.log("Fuiste derrotado en un encuentro sorpresa. Regresas al pueblo hecho pedazos.");
                        volverAlPueblo = true;
                    }
                }
                
                break;

            case "2": { // Laberintos (placeholder, pero el movimiento tambien es peligroso)
                alert("Los laberintos aun no estan disponibles.");
                if (jugador.hp > 0 && !volverAlPueblo) {
                    const evento2 = intentarEncuentroAleatorio();
                    if (evento2 === "derrota") {
                        console.log("Fuiste derrotado en un encuentro sorpresa. Regresas al pueblo hecho pedazos.");
                        volverAlPueblo = true;
                    }
                }
                break;
            }   
            
            case "3": { // Montañas (Placeholder)
                alert("Las montañas aun no estan disponibles.");
                if (jugador.hp > 0 && !volverAlPueblo) {
                    const evento3 = intentarEncuentroAleatorio();
                    if (evento3 === "derrota") {
                        console.log("Fuiste derrotado en un encuentro sorpresa. Regresas al pueblo hecho pedazos.");
                        volverAlPueblo = true;
                    }
                }
                break;
            }

            case "4": { // Volver al pueblo, pero con riesgo en el camino
                if (jugador.hp > 0) {
                    const eventoSalida = intentarEncuentroAleatorio();
                    if (eventoSalida === "derrota") {
                        console.log("Intentabas regresar al pueblo, pero caes en un encuentro sorpresa.");
                        volverAlPueblo = true;
                        alert("Regresas al pueblo... o al menos, tu cuerpo lo hace.");
                        break;
                    }
                }

                volverAlPueblo = true;
                alert("Regresas al pueblo.");
                break;
            }

            default:
                alert("Opcion invalida.");
        }
    }
}
