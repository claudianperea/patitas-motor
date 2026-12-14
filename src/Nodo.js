class Nodo { // Define el comportamiento de Nodo.
    constructor(dato) { // Prepara el estado inicial de cada instancia.
        this.dato = dato; // Guarda la atención o el turno recibido.
        this.siguiente = null; // Deja el nodo sin sucesor hasta enlazarlo.
    } // Termina este bloque.
} // Termina este bloque.
module.exports = { Nodo }; // Expone la interfaz pública del módulo.
