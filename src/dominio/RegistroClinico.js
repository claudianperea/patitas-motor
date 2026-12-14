const { ListaEnlazada } = require("../estructuras/ListaEnlazada"); // Importa ListaEnlazada para usarlo en este archivo.
class RegistroClinico { // Define el comportamiento de RegistroClinico.
    constructor() { // Prepara el estado inicial de cada instancia.
        this.historiales = new Map(); // Asocia cada nombre con una lista independiente.
    } // Termina la función constructor.
    registrarAtencion(mascota, atencion) { // Guarda una visita en orden de registro.
        if (!this.historiales.has(mascota)) { // Detecta la primera visita.
            this.historiales.set(mascota, new ListaEnlazada()); // Abre un historial vacío.
        } // Termina la condición.
        this.historiales.get(mascota).agregarAlFinal(atencion); // Añade la visita a su mascota.
    } // Termina la función registrarAtencion.
} // Termina la clase RegistroClinico.
module.exports = { RegistroClinico }; // Expone la interfaz pública del módulo.
