const { Editor } = require("./dominio/Editor"); // Importa Editor para usarlo en este archivo.
const { cargar, mostrar } = require("./reporte"); // Importa cargar, mostrar para usarlo en este archivo.
const { Recepcion } = require("./dominio/Recepcion"); // Importa Recepcion para usarlo en este archivo.
const llegadas = [ // Ordena los turnos del sábado por hora de llegada.
{mascota:"Toby",tipo:"General",horaLlegada:"8:00",motivo:"Control de vacunas",tutor:"Tutor de Toby"}, // Programa la llegada de Toby.
{mascota:"Max",tipo:"General",horaLlegada:"8:05",motivo:"Revisión de piel",tutor:"Tutor de Max"}, // Programa la llegada de Max.
{mascota:"Luna",tipo:"Urgencia",horaLlegada:"8:10",motivo:"Intoxicación",tutor:"Tutor de Luna"}, // Programa la llegada de Luna.
{mascota:"Simón",tipo:"General",horaLlegada:"8:20",motivo:"Corte de uñas",tutor:"Tutor de Simón"}, // Programa la llegada de Simón.
{mascota:"Kira",tipo:"Urgencia",horaLlegada:"8:25",motivo:"Herida en pata",tutor:"Tutor de Kira"}, // Programa la llegada de Kira.
{mascota:"Nala",tipo:"General",horaLlegada:"8:40",motivo:"Desparasitación",tutor:"Tutor de Nala"}, // Programa la llegada de Nala.
{mascota:"Rocky",tipo:"Urgencia",horaLlegada:"9:00",motivo:"Dificultad para respirar",tutor:"Tutor de Rocky"}, // Programa la llegada de Rocky.
]; // Cierra los siete turnos de la guía.
function minutos(hora) { // Convierte el reloj a minutos desde medianoche.
    const [h,m] = hora.split(":").map(Number); // Separa horas y minutos numéricos.
    return h*60+m; // Unifica las unidades.
} // Termina la función minutos.
function simular(turnos = llegadas, editor = new Editor()) { // Procesa llegadas ordenadas con un consultorio.
    const sala = new Recepcion(); // Inicia dos colas vacías.
    const reporte = []; // Conserva las consultas en orden de atención.
    let i = 0; // Señala la siguiente llegada pendiente.
    let reloj = 0; // Representa el próximo instante disponible.
    while (reporte.length < turnos.length) { // Termina cuando todos recibieron atención.
        if (sala.generales.estaVacia() && sala.urgencias.estaVacia()) { // Detecta periodos sin pacientes.
            reloj = Math.max(reloj,minutos(turnos[i].horaLlegada)); // Salta al próximo turno sin retroceder.
        } // Termina la condición.
        while (i < turnos.length && minutos(turnos[i].horaLlegada) <= reloj) { // Incluye llegadas simultáneas a la liberación.
            sala.registrarLlegada(turnos[i]); // Encola únicamente pacientes presentes.
            i++; // Evita registrar dos veces al mismo paciente.
        } // Termina el ciclo.
        const turno = sala.llamarSiguiente(); // Da prioridad a las urgencias presentes.
        const inicio = Math.floor(reloj/60)+":"+String(reloj%60).padStart(2,"0"); // Convierte los minutos al formato de reloj.
        const espera = reloj-minutos(turno.horaLlegada); // Resta la llegada del inicio real.
        reloj += 20; // Completa los veinte minutos de consulta.
        const visita = {fecha:"Sábado "+inicio,motivo:turno.motivo,veterinario:"Equipo de turno",costo:null}; // Marca los campos que la agenda no especifica.
        if (!reporte.length) { // Simula el error en la primera consulta.
            editor.agregar("Lola",visita); // Carga por error la consulta de Toby en Lola.
            editor.deshacer(); // Retira la visita de la ficha incorrecta.
        } // Termina la condición.
        editor.agregar(turno.mascota,visita); // Registra cada consulta terminada en su ficha.
        reporte.push({...turno,inicio,espera}); // Archiva la visita terminada.
    } // Termina el ciclo.
    return reporte; // Devuelve los turnos atendidos.
} // Termina la función simular.
function informar(reporte) { // Presenta las horas y los promedios.
    console.table(reporte); // Muestra la espera individual en minutos.
    for (const tipo of ["Urgencia","General"]) { // Separa los dos grupos clínicos.
        const grupo = reporte.filter(t=>t.tipo===tipo); // Selecciona la categoría actual.
        const suma = grupo.reduce((total,t)=>total+t.espera,0); // Acumula sus minutos.
        console.log(tipo, grupo.length ? (suma/grupo.length).toFixed(2)+" min" : "sin turnos"); // Evita dividir por cero.
    } // Termina el ciclo.
} // Termina la función informar.
function jornada() { // Integra la agenda con los historiales anteriores.
    const editor = new Editor(cargar()); // Conserva las ocho visitas originales.
    const reporte = simular(llegadas,editor); // Procesa los siete turnos del sábado.
    informar(reporte); // Imprime los horarios y promedios.
    return editor; // Permite revisar los cambios posteriores.
} // Termina la función jornada.
function corregir(editor) { // Demuestra las dos operaciones sobre el último turno.
    console.log("Primera visita de la mañana: se deshizo el alta en Lola y se registró en Toby."); // Explica la corrección realizada al inicio.
    console.log("Deshacer última visita:",editor.deshacer()); // Retira temporalmente la visita de Nala.
    console.log("Rehacer última visita:",editor.rehacer()); // Restablece la séptima consulta.
    new Recepcion().llamarSiguiente(); // Demuestra el aviso de sala vacía.
} // Termina la función corregir.
if (require.main === module) { // Ejecuta la simulación independiente.
    const editor = jornada(); // Atiende la mañana.
    corregir(editor); // Muestra la reversibilidad.
    mostrar(editor.registro); // Imprime las fichas finales.
} // Termina la condición.
module.exports = { simular, informar, jornada, corregir }; // Expone la interfaz pública del módulo.
