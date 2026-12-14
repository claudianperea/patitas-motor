const { RegistroClinico } = require("./dominio/RegistroClinico"); // Importa RegistroClinico para usarlo en este archivo.
function cargar() { // Crea un registro independiente con los datos de la guía.
    const registro = new RegistroClinico(); // Inicia el archivo clínico.
    registro.registrarAtencion("Lola", {fecha:"02/02", motivo:"Vacunación anual", veterinario:"Dra. Ríos", costo:85000}); // Registra vacunación anual de Lola.
    registro.registrarAtencion("Lola", {fecha:"15/03", motivo:"Control de peso", veterinario:"Dr. Gómez", costo:40000}); // Registra control de peso de Lola.
    registro.registrarAtencion("Lola", {fecha:"20/05", motivo:"Limpieza dental", veterinario:"Dra. Ríos", costo:150000}); // Registra limpieza dental de Lola.
    registro.registrarAtencion("Toby", {fecha:"10/01", motivo:"Consulta por cojera", veterinario:"Dr. Gómez", costo:60000}); // Registra consulta por cojera de Toby.
    registro.registrarAtencion("Toby", {fecha:"12/01", motivo:"Radiografía de pata", veterinario:"Dr. Gómez", costo:120000}); // Registra radiografía de pata de Toby.
    registro.registrarAtencion("Toby", {fecha:"05/04", motivo:"Vacunación anual", veterinario:"Dra. Ríos", costo:85000}); // Registra vacunación anual de Toby.
    registro.registrarAtencion("Mía", {fecha:"18/02", motivo:"Esterilización", veterinario:"Dra. Ríos", costo:280000}); // Registra esterilización de Mía.
    registro.registrarAtencion("Mía", {fecha:"25/02", motivo:"Control posquirúrgico", veterinario:"Dra. Ríos", costo:0}); // Registra control posquirúrgico de Mía.
    return registro; // Entrega las ocho visitas agrupadas.
} // Termina la función cargar.
function mostrar(registro) { // Resume cada historial en orden de llegada.
    for (const [nombre, lista] of registro.historiales) { // Obtiene el nombre y su cadena.
        console.log(nombre, "· Atenciones:", lista.obtenerTamanio()); // Presenta la cantidad de visitas.
        let total = 0; // Reinicia la cuenta individual.
        let ultima = null; // Supone que aún no hay vacunación.
        lista.recorrer(a => { // Lee las visitas cronológicamente.
            console.log(a.fecha, a.motivo, a.veterinario, a.costo == null ? "Sin tarifa" : "$"+a.costo.toLocaleString("es-CO")); // Distingue un control gratuito de una tarifa desconocida.
            total += a.costo ?? 0; // Acumula solo importes conocidos.
            if (a.motivo === "Vacunación anual") ultima = a; // Recuerda la vacunación más reciente.
        }); // Termina el recorrido individual.
        const vacuna = lista.buscar(a => a === ultima); // Recupera por identidad la última vacuna marcada.
        console.log("Total conocido: $"+total.toLocaleString("es-CO"), "Última vacunación:", vacuna?.fecha ?? "sin registro"); // Presenta el balance y la fecha disponible.
    } // Termina el ciclo.
} // Termina la función mostrar.
if (require.main === module) mostrar(cargar()); // Ejecuta el reporte solo al abrir este archivo directamente.
module.exports = { cargar, mostrar }; // Expone la interfaz pública del módulo.

const { RegistroClinico } = require("./RegistroClinico");

const registro = new RegistroClinico();

//HISTORIAL DE LOLA

registro.registrarAtencion("Lola", {
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});

registro.registrarAtencion("Lola", {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
});

registro.registrarAtencion("Lola", {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
});

//HISTORIAL DE TOBY

registro.registrarAtencion("Toby", {
    fecha: "10/01",
    motivo: "Consulta por cojera",
    veterinario: "Dr. Gómez",
    costo: 60000
});

registro.registrarAtencion("Toby", {
    fecha: "12/01",
    motivo: "Radiografía de pata",
    veterinario: "Dr. Gómez",
    costo: 120000
});

registro.registrarAtencion("Toby", {
    fecha: "05/04",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});

//HISTORIAL DE MÍA//

registro.registrarAtencion("Mía", {
    fecha: "18/02",
    motivo: "Esterilización",
    veterinario: "Dra. Ríos",
    costo: 280000
});

registro.registrarAtencion("Mía", {
    fecha: "25/02",
    motivo: "Control posquirúrgico",
    veterinario: "Dra. Ríos",
    costo: 0
});

//BUSCA LA ÚLTIMA VACUNACIÓN
function obtenerUltimaVacunacion(historial) {

    let ultima = null;

    historial.recorrer(atencion => {

        if (atencion.motivo === "Vacunación anual") {
            ultima = atencion;
        }
    });

    if (ultima === null) {
        return null;
    }

    return historial.buscar(dato => dato === ultima);
}

//GENERA EL REPORTE

console.log("==================================================");
console.log("                PATITAS MOTOR V0.1");
console.log("==================================================");

for (const [mascota, historial] of registro.historiales) {

    let total = 0;

    console.log("\nHistorial de: " + mascota);
    console.log("--------------------------------");

    historial.recorrer(atencion => {

        console.log(
            atencion.fecha + " | " +
            atencion.motivo + " | " +
            atencion.veterinario + " | $" +
            atencion.costo.toLocaleString("es-CO")
        );

        total += atencion.costo;
    });

    console.log(
        "Número de atenciones: " +
        historial.obtenerTamanio()
    );

    console.log(
        "Costo total: $" +
        total.toLocaleString("es-CO")
    );

    const ultimaVacunacion =
        obtenerUltimaVacunacion(historial);

    if (ultimaVacunacion !== null) {

        console.log(
            "Última vacunación: " +
            ultimaVacunacion.fecha
        );

    } else {
        console.log("Última vacunación: sin registro");
    }
}

