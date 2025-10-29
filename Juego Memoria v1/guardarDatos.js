let NombreJugador = d.querySelector(".Jugador");
let listaJugadores = "jugadores";

function obtenerDatos() {
    let datosJugador = {
        "nombre": NombreJugador.textContent,
        "iententos" : totalIntentos,
        "tiempoSobrante": tiempoSobrante,
        "tiempoTotal": totalTiempo
    }

    console.log(datosJugador);
}

function guardardatos(datos){
    
}