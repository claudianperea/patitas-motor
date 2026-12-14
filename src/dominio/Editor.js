const { Pila } = require("../estructuras/Pila"); // Importa Pila para usarlo en este archivo.
const { RegistroClinico } = require("./RegistroClinico"); // Importa RegistroClinico para usarlo en este archivo.
class Editor { // Define el comportamiento de Editor.
    constructor(registro = new RegistroClinico()) { // Prepara el estado inicial de cada instancia.
        this.registro = registro; // Trabaja sobre el registro recibido o uno nuevo.
        this.hechas = new Pila(); // Guarda las acciones que pueden deshacerse.
        this.revertidas = new Pila(); // Guarda las acciones disponibles para rehacer.
    } // Termina la función constructor.
    guardar(accion) { // Confirma una modificación nueva.
        this.hechas.apilar(accion); // Recuerda la última modificación.
        this.revertidas = new Pila(); // Descarta la rama anterior de rehacer.
    } // Termina la función guardar.
    agregar(mascota,dato) { // Añade una visita al final.
        const lista = this.registro.historiales.get(mascota); // Consulta el historial antes de modificarlo.
        const posicion = lista?.tamanio ?? 0; // Recuerda el índice de la nueva visita.
        this.registro.registrarAtencion(mascota,dato); // Realiza el registro clínico.
        this.guardar({mascota,dato,posicion,alta:true,nueva:!lista}); // Recuerda si también se creó la mascota.
    } // Termina la función agregar.
    eliminar(mascota,condicion) { // Borra la primera coincidencia.
        const lista = this.registro.historiales.get(mascota); // Busca la lista correspondiente.
        if (!lista) return null; // Ignora mascotas desconocidas.
        let posicion = -1; // Prepara el índice de la visita.
        const dato = lista.eliminar(a => { // Identifica la posición durante el recorrido.
            posicion++; // Cuenta el nodo examinado desde cero.
            return condicion(a); // Evalúa el criterio recibido.
        }); // Recupera la visita eliminada.
        if (dato !== null) this.guardar({mascota,dato,posicion,alta:false}); // Solo guarda eliminaciones reales.
        return dato; // Informa qué visita salió.
    } // Termina la función eliminar.
    mover(origen,destino,invertir) { // Comparte la lógica de deshacer y rehacer.
        const accion = origen.desapilar(); // Recupera el cambio más reciente.
        if (!accion) return false; // Conserva el estado si falta una acción.
        const {mascota,dato,posicion,alta,nueva} = accion; // Recupera los datos para reconstruir la posición.
        const lista = this.registro.historiales.get(mascota); // Consulta el estado actual.
        let i = 0; // Cuenta posiciones incluso con datos repetidos.
        if (alta !== invertir) { // Inserta al rehacer un alta o deshacer un borrado.
            if (alta) this.registro.registrarAtencion(mascota,dato); // Repite el alta al final.
            else if (posicion === 0) lista.agregarAlInicio(dato); // Restaura una antigua cabeza.
            else lista.insertarDespuesDe(()=>i++ === posicion-1,dato); // Recupera el lugar original tras su predecesor.
        } else { // Retira al deshacer un alta o repetir un borrado.
            lista.eliminar(()=>i++ === posicion); // Retira exactamente el índice registrado.
            if (nueva) this.registro.historiales.delete(mascota); // Deshace también la creación del historial.
        } // Termina la alternativa.
        destino.apilar(accion); // Habilita el movimiento inverso.
        return true; // Confirma que cambió el registro.
    } // Termina la función mover.
    deshacer() { // Revierte la última edición.
        return this.mover(this.hechas,this.revertidas,true); // Traslada la acción a rehacer.
    } // Termina la función deshacer.
    rehacer() { // Repite la última edición revertida.
        return this.mover(this.revertidas,this.hechas,false); // Devuelve la acción a deshacer.
    } // Termina la función rehacer.
} // Termina la clase Editor.
module.exports = { Editor }; // Expone la interfaz pública del módulo.
