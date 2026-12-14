const { Nodo } = require("./Nodo"); // Importa Nodo para usarlo en este archivo.
class ListaEnlazada { // Define el comportamiento de ListaEnlazada.
    constructor() { // Prepara el estado inicial de cada instancia.
        this.cabeza = null; // Aún no existe un primer nodo.
        this.cola = null; // Aún no existe un último nodo.
        this.tamanio = 0; // Inicia el contador de datos.
    } // Termina la función constructor.
    agregarAlFinal(dato) { // Inserta sin recorrer la cadena.
        const nuevo = new Nodo(dato); // Reserva el futuro último nodo.
        if (this.cola) this.cola.siguiente = nuevo; // Conecta la cola anterior con el nuevo dato.
        else this.cabeza = nuevo; // El primer nodo también es la cabeza.
        this.cola = nuevo; // Actualiza el extremo final.
        this.tamanio++; // Cuenta el nuevo dato.
    } // Termina la función agregarAlFinal.
    agregarAlInicio(dato) { // Inserta por la cabeza.
        const nuevo = new Nodo(dato); // Crea la nueva entrada.
        nuevo.siguiente = this.cabeza; // Preserva el acceso al resto.
        this.cabeza = nuevo; // Cambia el punto de entrada.
        if (!this.cola) this.cola = nuevo; // En la primera inserción coinciden los extremos.
        this.tamanio++; // Actualiza el contador.
    } // Termina la función agregarAlInicio.
    recorrer(callback) { // Ejecuta una operación por dato.
        let actual = this.cabeza; // Empieza por el primer nodo.
        while (actual) { // Termina al alcanzar null.
            callback(actual.dato); // Entrega el dato a la función recibida.
            actual = actual.siguiente; // Avanza sin alterar la cabeza.
        } // Termina el ciclo.
    } // Termina la función recorrer.
    aArreglo() { // Copia los datos en orden.
        const resultado = []; // Reserva la salida.
        this.recorrer(dato => resultado.push(dato)); // Añade cada dato al final del arreglo.
        return resultado; // Entrega la copia.
    } // Termina la función aArreglo.
    estaVacia() { // Consulta si faltan nodos.
        return this.tamanio === 0; // Compara el contador con cero.
    } // Termina la función estaVacia.
    obtenerTamanio() { // Consulta la cantidad almacenada.
        return this.tamanio; // Evita recorrer los enlaces.
    } // Termina la función obtenerTamanio.
    buscar(condicion) { // Localiza el primer dato que cumpla el criterio.
        let actual = this.cabeza; // Empieza por la primera visita.
        while (actual) { // Examina los nodos disponibles.
            if (condicion(actual.dato)) return actual.dato; // Detiene la búsqueda al encontrar el dato.
            actual = actual.siguiente; // Prueba el siguiente enlace.
        } // Termina el ciclo.
        return null; // Indica que no hubo coincidencias.
    } // Termina la función buscar.
    insertarDespuesDe(condicion, dato) { // Añade un dato tras la primera coincidencia.
        let actual = this.cabeza; // Empieza en el primer nodo.
        while (actual) { // Busca el punto de inserción.
            if (condicion(actual.dato)) { // Selecciona el nodo anterior al nuevo.
                const nuevo = new Nodo(dato); // Construye la entrada.
                nuevo.siguiente = actual.siguiente; // Conserva la parte derecha de la cadena.
                actual.siguiente = nuevo; // Intercala el nuevo nodo.
                if (actual === this.cola) this.cola = nuevo; // Extiende el extremo si corresponde.
                this.tamanio++; // Registra la inserción.
                return true; // Confirma el cambio.
            } // Termina la condición.
            actual = actual.siguiente; // Continúa la búsqueda.
        } // Termina el ciclo.
        return false; // Deja intacta la lista sin coincidencias.
    } // Termina la función insertarDespuesDe.
    eliminar(condicion) { // Retira solo el primer dato que coincida.
        let actual = this.cabeza; // Examina primero la cabeza.
        let anterior = null; // La cabeza carece de predecesor.
        while (actual) { // Recorre hasta encontrar el dato.
            if (condicion(actual.dato)) { // Decide qué enlace modificar.
                if (!anterior) this.cabeza = actual.siguiente; // Salta la cabeza eliminada.
                else anterior.siguiente = actual.siguiente; // Une los vecinos del nodo retirado.
                if (actual === this.cola) this.cola = anterior; // Retrocede la cola incluso si queda vacía.
                this.tamanio--; // Descuenta una entrada.
                return actual.dato; // Entrega el dato retirado.
            } // Termina la condición.
            anterior = actual; // Recuerda el predecesor.
            actual = actual.siguiente; // Avanza al candidato siguiente.
        } // Termina el ciclo.
        return null; // Indica que no hubo eliminación.
    } // Termina la función eliminar.
    tamanioRecursivo() { // Cuenta los nodos mediante llamadas sucesivas.
        function contar(nodo) { // Reduce el problema a la cadena restante.
            if (!nodo) return 0; // La cadena vacía no aporta nodos.
            return 1+contar(nodo.siguiente); // Suma el nodo actual al resto.
        } // Termina la función contar.
        return contar(this.cabeza); // Cuenta desde el inicio.
    } // Termina la función tamanioRecursivo.
    costoTotalRecursivo() { // Acumula importes conocidos.
        function sumar(nodo) { // Procesa una visita por llamada.
            if (!nodo) return 0; // Termina al salir de la lista.
            return (nodo.dato.costo ?? 0)+sumar(nodo.siguiente); // Añade el costo al subtotal posterior.
        } // Termina la función sumar.
        return sumar(this.cabeza); // Calcula el importe del historial.
    } // Termina la función costoTotalRecursivo.
    buscarRecursivo(condicion) { // Busca la primera coincidencia.
        function buscar(nodo) { // Examina el candidato actual.
            if (!nodo) return null; // Indica que se agotó la lista.
            if (condicion(nodo.dato)) return nodo.dato; // Corta el recorrido al encontrar el dato.
            return buscar(nodo.siguiente); // Delega la búsqueda restante.
        } // Termina la función buscar.
        return buscar(this.cabeza); // Comienza en la visita inicial.
    } // Termina la función buscarRecursivo.
    imprimirAlReves() { // Muestra las visitas desde la más reciente.
        function imprimir(nodo) { // Retiene una visita por llamada.
            if (!nodo) return; // Detiene el descenso al llegar a null.
            imprimir(nodo.siguiente); // Imprime primero todos los sucesores.
            console.log(nodo.dato); // Muestra esta visita al regresar.
        } // Termina la función imprimir.
        imprimir(this.cabeza); // Inicia la impresión sin modificar enlaces.
    } // Termina la función imprimirAlReves.
} // Termina la clase ListaEnlazada.
module.exports = { ListaEnlazada }; // Expone la interfaz pública del módulo.
