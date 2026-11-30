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