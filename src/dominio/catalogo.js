function categoria(nombre,servicios = [],subcategorias = []) { // Construye categorías con la misma forma en cada nivel.
    return {nombre,servicios,subcategorias}; // Agrupa servicios locales y ramas hijas.
} // Termina la función categoria.
function servicio(nombre,precio) { // Describe un servicio en pesos.
    return {nombre,precio}; // Conserva el valor sin descuento.
} // Termina la función servicio.
const especializada = categoria("Especializada",[servicio("Dermatología",110000),servicio("Cardiología",130000)]); // Define las dos especialidades iniciales.
const consultas = categoria("Consultas",[servicio("Consulta general",60000),servicio("Consulta a domicilio",90000)],[especializada]); // Agrupa consultas y especialidades.
const esterilizacion = categoria("Esterilización",[servicio("Gata",280000),servicio("Perra",350000)]); // Separa precios por especie.
const limpieza = categoria("Limpieza dental",[servicio("Con anestesia",150000)]); // Añade el tratamiento dental.
const cirugias = categoria("Cirugías",[],[esterilizacion,limpieza]); // Agrupa las dos ramas quirúrgicas.
const vacunas = categoria("Vacunas",[servicio("Rabia",45000),servicio("Triple felina",85000)]); // Registra las vacunas disponibles.
const catalogo = categoria("Patitas",[],[consultas,cirugias,vacunas]); // Forma la raíz original de nueve servicios.
const ampliado = structuredClone(catalogo); // Aísla el ejemplo ampliado del catálogo original.
ampliado.subcategorias[0].subcategorias[0].subcategorias.push(categoria("Oftalmología",[servicio("Examen ocular",160000)])); // Agrega una especialidad ilustrativa en el cuarto nivel.
function contarServicios(categoria) { // Cuenta servicios de toda la rama.
    let n = categoria.servicios.length; // Incluye los servicios locales incluso en una hoja.
    for (const hija of categoria.subcategorias) n += contarServicios(hija); // Suma los conteos de las hijas.
    return n; // Entrega el total acumulado.
} // Termina la función contarServicios.
function listarCatalogo(categoria,nivel = 0) { // Imprime la jerarquía desde la raíz.
    const margen = "  ".repeat(nivel); // Sangra dos espacios por nivel.
    console.log(margen+categoria.nombre); // Presenta el encabezado actual.
    for (const s of categoria.servicios) console.log(margen+"  "+s.nombre+" $"+s.precio.toLocaleString("es-CO")); // Muestra cada tarifa local.
    for (const hija of categoria.subcategorias) listarCatalogo(hija,nivel+1); // Aumenta la sangría al descender.
} // Termina la función listarCatalogo.
function profundidad(categoria) { // Cuenta niveles de categorías incluyendo la raíz.
    let mayor = 0; // Una hoja tiene cero niveles inferiores.
    for (const hija of categoria.subcategorias) mayor = Math.max(mayor,profundidad(hija)); // Conserva la rama más profunda.
    return 1+mayor; // Añade el nivel actual.
} // Termina la función profundidad.
function buscarServicio(categoria,nombre) { // Busca por nombre exacto.
    const local = categoria.servicios.find(s=>s.nombre===nombre); // Revisa primero los servicios propios.
    if (local) return local; // Detiene la búsqueda local al encontrar el dato.
    for (const hija of categoria.subcategorias) { // Explora las ramas en orden.
        const encontrado = buscarServicio(hija,nombre); // Busca dentro de una rama más pequeña.
        if (encontrado) return encontrado; // Evita visitar las ramas restantes.
    } // Termina el ciclo.
    return null; // Informa que falta el servicio.
} // Termina la función buscarServicio.
function rutaDeServicio(categoria,nombre,ruta = []) { // Construye el camino desde la raíz.
    ruta.push(categoria.nombre); // Anota la categoría al entrar.
    if (categoria.servicios.some(s=>s.nombre===nombre)) return [...ruta,nombre]; // Completa la ruta al encontrarlo.
    for (const hija of categoria.subcategorias) { // Explora posibles caminos.
        const resultado = rutaDeServicio(hija,nombre,ruta); // Comparte el camino activo.
        if (resultado) return resultado; // Entrega la primera ruta válida.
    } // Termina el ciclo.
    ruta.pop(); // Descarta la rama sin coincidencias.
    return null; // Señala un camino fallido.
} // Termina la función rutaDeServicio.
function sumar(categoria) { // Acumula precios completos sin descontar.
    let total = categoria.servicios.reduce((n,s)=>n+s.precio,0); // Suma las tarifas propias.
    for (const hija of categoria.subcategorias) total += sumar(hija); // Agrega subtotales completos.
    return total; // Entrega el importe bruto.
} // Termina la función sumar.
function precioPaquete(categoria) { // Calcula el valor promocional.
    return sumar(categoria)*0.9; // Aplica una única rebaja del diez por ciento.
} // Termina la función precioPaquete.
function serviciosEnRango(categoria,min,max,resultado = []) { // Filtra precios incluyendo ambos límites.
    for (const s of categoria.servicios) { // Revisa los servicios locales.
        if (s.precio >= min && s.precio <= max) resultado.push(s); // Conserva las tarifas dentro del intervalo.
    } // Termina el ciclo.
    for (const hija of categoria.subcategorias) serviciosEnRango(hija,min,max,resultado); // Comparte la salida con cada rama.
    return resultado; // Entrega todas las coincidencias.
} // Termina la función serviciosEnRango.
module.exports = { catalogo, ampliado, cirugias, contarServicios, listarCatalogo, profundidad, buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango }; // Expone la interfaz pública del módulo.
