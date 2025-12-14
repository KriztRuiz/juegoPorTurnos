import { getItemBaseById } from "../data/items.js";

// Helpers internos del taller
function contarItem(inventario, id) {
    return inventario.filter((x) => x === id).length;
}

function consumirItems(inventario, ids) {
    for (const id of ids) {
        const idx = inventario.indexOf(id);
        if (idx !== -1) {
            inventario.splice(idx, 1);
        }
    }
}

// opcion 1: fabricar flechas simples
function fabricarFlechasSimples(jugador) {
    const costoOro = 2;
    const req = {
        palo: "palo_mediano",
        hueso: "hueso_chico",
    };

    if (jugador.oro < costoOro) {
        alert("No tienes suficiente oro para pagar el trabajo del artesano.");
        return;
    }

    const tienePalo = contarItem(jugador.inventario, req.palo) >= 1;
    const tieneHueso = contarItem(jugador.inventario, req.hueso) >= 1;

    if (!tienePalo || !tieneHueso) {
        alert("Te faltan materiales: necesitas 1 palo mediano y 1 hueso chico.");
        return;
    }

    // Consumimos materiales y oro
    consumirItems(jugador.inventario, [req.palo, req.hueso]);
    jugador.oro -= costoOro;

    // Damos 5 flechas simples
    for (let i = 0; i < 5; i++) {
        jugador.inventario.push("flecha_simple");
    }

    alert("El artesano fabrica 5 flechas para ti.");
}

// Opcion 2: fabricar arco simple
function fabricarArcoSimple(jugador) {
    const costoOro = 5;
    const req = {
        palo: "palo_largo",
        cuerda: "cuerda_simple",
    };

    if (jugador.oro < costoOro) {
        alert("No tienes suficiente oro para pagar el trabajo del artesano.");
        return;
    }

    const tienePalo = contarItem(jugador.inventario, req.palo) >= 1;
    const tieneCuerda = contarItem(jugador.inventario, req.cuerda) >= 1;

    if(!tienePalo || !tieneCuerda) {
        alert("Faltan materiales: necesitas 1 palo largo y 1 cuerda simple.");
        return;
    }

    consumirItems(jugador.inventario, [req.palo, req.cuerda]);
    jugador.oro -= costoOro;

    jugador.inventario.push("arco_simple");

    const base = getItemBaseById("arco_simple");
    const nombre = base ? base.nombre : "arco_simple";

    alert(`El artesano fabrica para ti un ${nombre}.`);
}

// Menu principal del taller
export function menuTaller(jugador) {
    let salir = false;
    
    alert("Entras al taller del pueblo. Aqui puedes transformar materiales en equipo util.");

    while (!salir) {
        const opcion = prompt(
            "Taller de crafteo\n\n" +
            "1. Fabricar flechas simples (1 palo mediano + 1 hueso chico + 2 oro = 5 flechas simples)\n" +
            "2. Fabricar arco simple (1 palo largo + 1 cuerda simple + 5 oro = 1 arco)\n" +
            "3. Volver al pueblo\n"
        );

        if (opcion === null) return; // Salir si cierra el prompt

        switch (opcion) {
            case "1":
                fabricarFlechasSimples(jugador);
                break;

            case "2":
                fabricarArcoSimple(jugador);
                break;

            case "3":
                salir = true;
                break;
            
            default:
                alert("Opcion no valida.");
        }
    }
}