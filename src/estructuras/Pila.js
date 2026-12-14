const { Nodo } = require("./Nodo"); // Importa Nodo para usarlo en este archivo.
class Pila { // Define el comportamiento de Pila.
    constructor() { // Prepara el estado inicial de cada instancia.
        this.tope = null; // Inicializa el punto de salida.
        this.cantidad = 0; // Cuenta los nodos presentes.
    } // Termina la función constructor.
    apilar(dato) { // Introduce un dato en la estructura.
        const nuevo = new Nodo(dato); // Reserva un nodo independiente.
        nuevo.siguiente = this.tope; // Conserva debajo el antiguo tope.
        this.tope = nuevo; // El último en entrar saldrá primero.
        this.cantidad++; // Cuenta la entrada.
    } // Termina la función apilar.
    desapilar() { // Extrae el dato disponible.
        if (this.estaVacia()) return null; // Evita leer un nodo inexistente.
        const dato = this.tope.dato; // Guarda el valor que se entregará.
        this.tope = this.tope.siguiente; // Destapa el nodo siguiente.
        this.cantidad--; // Descuenta la salida.
        return dato; // Entrega el valor separado.
    } // Termina la función desapilar.
    verTope() { // Consulta sin extraer.
        return this.tope?.dato ?? null; // Devuelve null cuando falta un nodo.
    } // Termina la función verTope.
    estaVacia() { // Consulta si quedan elementos.
        return this.cantidad === 0; // Comprueba el contador.
    } // Termina la función estaVacia.
    tamanio() { // Consulta la longitud actual.
        return this.cantidad; // Usa la cantidad guardada.
    } // Termina la función tamanio.
} // Termina la clase Pila.
module.exports = { Pila }; // Expone la interfaz pública del módulo.
