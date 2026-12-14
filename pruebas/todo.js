const { spawnSync } = require("node:child_process"); // Importa spawnSync para usarlo en este archivo.
const path = require("node:path"); // Importa path para usarlo en este archivo.
const grupos = ["nodos","lista","cola","recepcion","editor","catalogo","recursion"]; // Enumera los conjuntos de pruebas.
for (const nombre of grupos) { // Ejecuta incluso si falla un grupo anterior.
    const archivo = path.join(__dirname,nombre+".js"); // Localiza la prueba desde esta carpeta.
    const prueba = spawnSync(process.execPath,[archivo],{encoding:"utf8"}); // Aísla la consola de cada prueba en otro proceso.
    if (prueba.status === 0) { // Reconoce una ejecución satisfactoria.
        console.log("OK · "+nombre); // Confirma el grupo validado.
    } else { // Señala errores con su diagnóstico.
        console.error("FALLA · "+nombre,prueba.error ?? prueba.stderr); // Muestra el motivo del fallo.
        process.exitCode = 1; // Permite detectar fallos desde la terminal.
    } // Termina la alternativa.
} // Termina el ciclo.
