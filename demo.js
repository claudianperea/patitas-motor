const c = require("./src/dominio/catalogo"); // Importa c para usarlo en este archivo.
const { jornada, corregir } = require("./src/simulacion"); // Importa jornada, corregir para usarlo en este archivo.
const { mostrar } = require("./src/reporte"); // Importa mostrar para usarlo en este archivo.
console.log("1. Catálogo de servicios"); // Abre la primera sección.
c.listarCatalogo(c.catalogo); // Imprime los nueve servicios y precios.
console.log("2. Mañana de atención y urgencias"); // Introduce los turnos.
const editor = jornada(); // Atiende y registra a los siete pacientes.
console.log("3. Corrección, deshacer y rehacer"); // Identifica las correcciones.
corregir(editor); // Retira y restaura la última visita.
console.log("4. Historiales finales"); // Abre el reporte clínico.
mostrar(editor.registro); // Presenta las quince visitas.
console.log("5. Servicio, ruta y paquete"); // Abre la consulta comercial.
const servicio = c.buscarServicio(c.catalogo,"Gata"); // Busca la esterilización de gata.
console.log(servicio.nombre,"$"+servicio.precio.toLocaleString("es-CO")); // Presenta la tarifa individual.
console.log(c.rutaDeServicio(c.catalogo,servicio.nombre).join(" → ")); // Muestra la ruta completa.
console.log("Paquete Cirugías: $"+c.precioPaquete(c.cirugias).toLocaleString("es-CO")); // Presenta el total con descuento.
