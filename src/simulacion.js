const { Recepcion } = require("./Recepcion"); // Importa Recepcion para usarlo en este archivo.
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
} // Termina este bloque.
function simular(turnos = llegadas) { // Procesa llegadas ordenadas con un consultorio.
    const sala = new Recepcion(); // Inicia dos colas vacías.
    const reporte = []; // Conserva las consultas en orden de atención.
    let i = 0; // Señala la siguiente llegada pendiente.
    let reloj = 0; // Representa el próximo instante disponible.
    while (reporte.length < turnos.length) { // Termina cuando todos recibieron atención.
        if (sala.generales.estaVacia() && sala.urgencias.estaVacia()) { // Detecta periodos sin pacientes.
            reloj = Math.max(reloj,minutos(turnos[i].horaLlegada)); // Salta al próximo turno sin retroceder.
        } // Termina este bloque.
        while (i < turnos.length && minutos(turnos[i].horaLlegada) <= reloj) { // Incluye llegadas simultáneas a la liberación.
            sala.registrarLlegada(turnos[i]); // Encola únicamente pacientes presentes.
            i++; // Evita registrar dos veces al mismo paciente.
        } // Termina este bloque.
        const turno = sala.llamarSiguiente(); // Da prioridad a las urgencias presentes.
        const inicio = Math.floor(reloj/60)+":"+String(reloj%60).padStart(2,"0"); // Convierte los minutos al formato de reloj.
        const espera = reloj-minutos(turno.horaLlegada); // Resta la llegada del inicio real.
        reloj += 20; // Completa los veinte minutos de consulta.
        reporte.push({...turno,inicio,espera}); // Archiva la visita terminada.
    } // Termina este bloque.
    return reporte; // Devuelve los turnos atendidos.
} // Termina este bloque.
function informar(reporte) { // Presenta las horas y los promedios.
    console.table(reporte); // Muestra la espera individual en minutos.
    for (const tipo of ["Urgencia","General"]) { // Separa los dos grupos clínicos.
        const grupo = reporte.filter(t=>t.tipo===tipo); // Selecciona la categoría actual.
        const suma = grupo.reduce((total,t)=>total+t.espera,0); // Acumula sus minutos.
        console.log(tipo, grupo.length ? (suma/grupo.length).toFixed(2)+" min" : "sin turnos"); // Evita dividir por cero.
    } // Termina este bloque.
} // Termina este bloque.
if (require.main === module) informar(simular()); // Imprime la mañana al ejecutar el módulo.
module.exports = { simular, informar }; // Expone la interfaz pública del módulo.
