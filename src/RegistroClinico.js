const { ListaEnlazada } = require("./ListaEnlazada"); // Importa ListaEnlazada para usarlo en este archivo.
class RegistroClinico { // Define el comportamiento de RegistroClinico.
    constructor() { // Prepara el estado inicial de cada instancia.
        this.historiales = new Map(); // Asocia cada nombre con una lista independiente.
    } // Termina este bloque.
    registrarAtencion(mascota, atencion) { // Guarda una visita en orden de registro.
        if (!this.historiales.has(mascota)) { // Detecta la primera visita.
            this.historiales.set(mascota, new ListaEnlazada()); // Abre un historial vacío.
        } // Termina este bloque.
        this.historiales.get(mascota).agregarAlFinal(atencion); // Añade la visita a su mascota.
    } // Termina este bloque.
} // Termina este bloque.
module.exports = { RegistroClinico }; // Expone la interfaz pública del módulo.
