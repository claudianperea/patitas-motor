const { ListaEnlazada } = require("./ListaEnlazada");

class RegistroClinico {

    constructor() {
        this.historiales = new Map();
    }

    registrarAtencion(mascota, atencion) {

        // Crear un historial si la mascota no existe.

        if (!this.historiales.has(mascota)) {

            this.historiales.set(
                mascota,
                new ListaEnlazada()
            );
        }

        // Obtener el historial de la mascota.

        const historial = this.historiales.get(mascota);

        // Registrar la atención al final del historial.

        historial.agregarAlFinal(atencion);
    }
}

module.exports = { RegistroClinico };