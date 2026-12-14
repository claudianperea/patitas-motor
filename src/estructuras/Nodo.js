class Nodo { // Define el comportamiento de Nodo.
    constructor(dato) { // Prepara el estado inicial de cada instancia.
        this.dato = dato; // Guarda la atención o el turno recibido.
        this.siguiente = null; // Deja el nodo sin sucesor hasta enlazarlo.
    } // Termina la función constructor.
} // Termina la clase Nodo.
module.exports = { Nodo }; // Expone la interfaz pública del módulo.
