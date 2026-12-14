const { Nodo } = require("./Nodo"); // Importa Nodo para usarlo en este archivo.
class Cola { // Define el comportamiento de Cola.
    constructor() { // Prepara el estado inicial de cada instancia.
        this.frente = null; // Inicializa el punto de salida.
        this.final = null; // Inicializa el extremo de entrada.
        this.cantidad = 0; // Cuenta los nodos presentes.
    } // Termina la función constructor.
    encolar(dato) { // Introduce un dato en la estructura.
        const nuevo = new Nodo(dato); // Reserva un nodo independiente.
        if (this.final) this.final.siguiente = nuevo; // Conecta el turno tras el último en espera.
        else this.frente = nuevo; // El primer turno también queda al frente.
        this.final = nuevo; // Conserva acceso directo al final.
        this.cantidad++; // Cuenta la entrada.
    } // Termina la función encolar.
    desencolar() { // Extrae el dato disponible.
        if (this.estaVacia()) return null; // Evita leer un nodo inexistente.
        const dato = this.frente.dato; // Guarda el valor que se entregará.
        this.frente = this.frente.siguiente; // Destapa el nodo siguiente.
        if (!this.frente) this.final = null; // Limpia ambos extremos al salir el último.
        this.cantidad--; // Descuenta la salida.
        return dato; // Entrega el valor separado.
    } // Termina la función desencolar.
    verFrente() { // Consulta sin extraer.
        return this.frente?.dato ?? null; // Devuelve null cuando falta un nodo.
    } // Termina la función verFrente.
    estaVacia() { // Consulta si quedan elementos.
        return this.cantidad === 0; // Comprueba el contador.
    } // Termina la función estaVacia.
    tamanio() { // Consulta la longitud actual.
        return this.cantidad; // Usa la cantidad guardada.
    } // Termina la función tamanio.
} // Termina la clase Cola.
module.exports = { Cola }; // Expone la interfaz pública del módulo.
