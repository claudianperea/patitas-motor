const { Cola } = require("../estructuras/Cola"); // Importa Cola para usarlo en este archivo.
class Recepcion { // Define el comportamiento de Recepcion.
    constructor() { // Prepara el estado inicial de cada instancia.
        this.urgencias = new Cola(); // Separa los turnos prioritarios.
        this.generales = new Cola(); // Mantiene el orden de las consultas generales.
    } // Termina la función constructor.
    registrarLlegada(turno) { // Clasifica un turno que ya llegó.
        const fila = turno.tipo === "Urgencia" ? this.urgencias : this.generales; // Selecciona la fila según el tipo.
        fila.encolar(turno); // Conserva el orden de llegada en su grupo.
    } // Termina la función registrarLlegada.
    llamarSiguiente() { // Asigna el consultorio disponible.
        const turno = this.urgencias.desencolar() ?? this.generales.desencolar(); // Solo consulta generales si falta una urgencia.
        if (!turno) console.log("Sala vacía. No hay turnos pendientes."); // Avisa sin interrumpir la ejecución.
        return turno; // Entrega el turno o null.
    } // Termina la función llamarSiguiente.
} // Termina la clase Recepcion.
module.exports = { Recepcion }; // Expone la interfaz pública del módulo.
