const { Nodo } = require("./Nodo");

class ListaEnlazada {

    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }
    
    // Agregar un nodo al final.

    agregarAlFinal(dato) {
        const nuevo = new Nodo(dato);

        if (this.cabeza === null) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            this.cola.siguiente = nuevo;
            this.cola = nuevo;
        }

        this.tamanio++;
    }

    // Agregar un nodo al inicio.

    agregarAlInicio(dato) {
        const nuevo = new Nodo(dato);

        if (this.cabeza === null) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            nuevo.siguiente = this.cabeza;
            this.cabeza = nuevo;
        }

        this.tamanio++;
    }

    // Recorrer todos los nodos.

    recorrer(callback) {
        let actual = this.cabeza;

        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    // Convertir la lista en un arreglo.

    aArreglo() {
        const resultado = [];

        this.recorrer(dato => {
            resultado.push(dato);
        });

        return resultado;
    }

    // Comprobar si la lista está vacía.

    estaVacia() {
        return this.tamanio === 0;
    }

    // Obtener la cantidad de nodos.

    obtenerTamanio() {
        return this.tamanio;
    }

    // Buscar el primer dato que cumple una condición.

    buscar(condicion) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }

            actual = actual.siguiente;
        }

        return null;
    }

    // Insertar después de un nodo determinado.

    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;

        while (actual !== null) {

            if (condicion(actual.dato)) {
                const nuevo = new Nodo(dato);

                nuevo.siguiente = actual.siguiente;
                actual.siguiente = nuevo;

                if (actual === this.cola) {
                    this.cola = nuevo;
                }

                this.tamanio++;

                return true;
            }

            actual = actual.siguiente;
        }

        return false;
    }

    // Eliminar el primer dato que cumple una condición.

    eliminar(condicion) {
        let actual = this.cabeza;
        let anterior = null;

        while (actual !== null) {

            if (condicion(actual.dato)) {

                if (anterior === null) {
                    this.cabeza = actual.siguiente;
                } else {
                    anterior.siguiente = actual.siguiente;
                }

                if (actual === this.cola) {
                    this.cola = anterior;
                }

                this.tamanio--;

                return actual.dato;
            }

            anterior = actual;
            actual = actual.siguiente;
        }

        return null;
    }
}

module.exports = { ListaEnlazada };