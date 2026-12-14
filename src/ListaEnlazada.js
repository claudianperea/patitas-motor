const { Nodo } = require("./Nodo"); // Importa Nodo para usarlo en este archivo.
class ListaEnlazada { // Define el comportamiento de ListaEnlazada.
    constructor() { // Prepara el estado inicial de cada instancia.
        this.cabeza = null; // Aún no existe un primer nodo.
        this.cola = null; // Aún no existe un último nodo.
        this.tamanio = 0; // Inicia el contador de datos.
    } // Termina este bloque.
    agregarAlFinal(dato) { // Inserta sin recorrer la cadena.
        const nuevo = new Nodo(dato); // Reserva el futuro último nodo.
        if (this.cola) this.cola.siguiente = nuevo; // Conecta la cola anterior con el nuevo dato.
        else this.cabeza = nuevo; // El primer nodo también es la cabeza.
        this.cola = nuevo; // Actualiza el extremo final.
        this.tamanio++; // Cuenta el nuevo dato.
    } // Termina este bloque.
    agregarAlInicio(dato) { // Inserta por la cabeza.
        const nuevo = new Nodo(dato); // Crea la nueva entrada.
        nuevo.siguiente = this.cabeza; // Preserva el acceso al resto.
        this.cabeza = nuevo; // Cambia el punto de entrada.
        if (!this.cola) this.cola = nuevo; // En la primera inserción coinciden los extremos.
        this.tamanio++; // Actualiza el contador.
    } // Termina este bloque.
    recorrer(callback) { // Ejecuta una operación por dato.
        let actual = this.cabeza; // Empieza por el primer nodo.
        while (actual) { // Termina al alcanzar null.
            callback(actual.dato); // Entrega el dato a la función recibida.
            actual = actual.siguiente; // Avanza sin alterar la cabeza.
        } // Termina este bloque.
    } // Termina este bloque.
    aArreglo() { // Copia los datos en orden.
        const resultado = []; // Reserva la salida.
        this.recorrer(dato => resultado.push(dato)); // Añade cada dato al final del arreglo.
        return resultado; // Entrega la copia.
    } // Termina este bloque.
    estaVacia() { // Consulta si faltan nodos.
        return this.tamanio === 0; // Compara el contador con cero.
    } // Termina este bloque.
    obtenerTamanio() { // Consulta la cantidad almacenada.
        return this.tamanio; // Evita recorrer los enlaces.
    } // Termina este bloque.
} // Termina este bloque.
module.exports = { ListaEnlazada }; // Expone la interfaz pública del módulo.
