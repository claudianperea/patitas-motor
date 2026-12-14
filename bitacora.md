<<<<<<< HEAD
# Bitácora de Patitas

Claudia Andrea Perea Mosquera · Tesla · AM · RIWI
Algoritmia 2 · Trayecto 2 · Semana 2


## Día 1 · Historial clínico

### 01 · La consulta cero

Lola, gata de cuatro años, tiene tres atenciones. Conservo la cabeza para iniciar dos recorridos independientes. El primero imprime y el segundo acumula $85.000 + $40.000 + $150.000 = $275.000.

```mermaid
flowchart LR
 H[Cabeza] --> A[02/02 Vacunación] --> B[15/03 Control] --> C[20/05 Limpieza] --> N[null]
```

Al cambiar el siguiente de la vacunación a null, el recorrido termina después de la primera atención. Control y limpieza siguen unidos y son accesibles desde nodo2. Restaurar el enlace recupera el recorrido completo.

### 02 · Insertar en los extremos

C indica cabeza, F indica cola y X es el nuevo nodo. Cada fila parte del estado inicial indicado. El último enlace siempre apunta a null.

|Antes|Agregar al inicio|Agregar al final|Tamaño final|
|---|---|---|---|
|C y F en null|C y F en X|C y F en X|1|
|C y F en A|C(X) → F(A)|C(A) → F(X)|2|
|C(A) → F(B)|C(X) → A → F(B)|C(A) → B → F(X)|3|

En una lista vacía cambian ambas referencias. En las demás, al iniciar conecto X con la cabeza anterior y al finalizar conecto la cola anterior con X. Ambas inserciones, estaVacia y obtenerTamanio cuestan O(1). recorrer y aArreglo visitan n nodos en O(n), y el arreglo ocupa O(n) adicional.

### 03 · Corregir una cadena

|Retiro desde A → B → C|Resultado|Referencia que cambia|
|---|---|---|
|Cabeza A|B → C|Cabeza pasa a B|
|Intermedio B|A → C|A apunta a C|
|Cola C|A → B|B apunta a null y queda como cola|

Buscar, insertar después de una condición y eliminar por condición cuestan O(n) en el peor caso. Reconectar cuesta O(1), pero desde C no hay enlace de regreso a B. Para conocer al anterior debo caminar desde A. Si retiro el único nodo, ambos extremos quedan en null.

### 04 · Registro clínico v0.1

El Map separa las mascotas y cada lista conserva el orden de registro. Con datos cronológicos, marco la última vacuna y la recupero por identidad con buscar. Lola suma $275.000 (02/02), Toby $265.000 (05/04) y Mía $280.000 (sin registro). Ocho visitas suman $820.000.

|Operación|Lista con cola|Arreglo dinámico|
|---|---|---|
|Agregar al final|O(1)|O(1) amortizado|
|Agregar al inicio|O(1)|O(n)|
|Acceder a k|O(k), hasta O(n)|O(1)|
|Buscar por condición|O(n)|O(n)|
|Eliminar la primera|O(1)|O(n)|

El arreglo permite saltar a una posición. Al modificar su inicio suele desplazar los demás datos. La lista solo cambia enlaces.

## Día 2 · Turnos y correcciones

### 05 · Sala de espera FIFO

|Paso|Orden|Frente|Final|
|---|---|---|---|
|Entra Lola|Lola|Lola|Lola|
|Entra Toby|Lola → Toby|Lola|Toby|
|Entra Mía|Lola → Toby → Mía|Lola|Mía|
|Sale Lola|Toby → Mía|Toby|Mía|

Medición de 100.000 turnos con Node v24.24.0 y `node pruebas/medir.js`. Los tiempos en milisegundos varían según equipo y ejecución. Ambas salidas verifican el orden.

|Estructura|Carga (ms)|Vaciado (ms)|
|---|---:|---:|
|Nodos|12.50|5.63|
|Arreglo|7.42|3029.96|

Encolar y desencolar cambian referencias en O(1). push cuesta O(1) amortizado y shift puede mover los elementos restantes en O(n). Vaciar la cola cuesta O(n) y repetir shift puede costar O(n²). Consultar el frente, el tamaño o el estado vacío cuesta O(1) en ambas. Las dos almacenan O(n) datos.

### 06 · Cálculo manual del sábado

Cada consulta ocupa veinte minutos. Al quedar libre el consultorio incorporo las llegadas de ese mismo minuto antes de elegir. Las filas muestran quién espera justo antes de llamar.

|Generales|Urgencias|Paciente|Llegó|Inicio|Espera (min)|
|---|---|---|---|---|---:|
|Toby|—|Toby|8:00|8:00|0|
|Max, Simón|Luna|Luna|8:10|8:20|10|
|Max, Simón, Nala|Kira|Kira|8:25|8:40|15|
|Max, Simón, Nala|Rocky|Rocky|9:00|9:00|0|
|Max, Simón, Nala|—|Max|8:05|9:20|75|
|Simón, Nala|—|Simón|8:20|9:40|80|
|Nala|—|Nala|8:40|10:00|80|

Rocky llega justo a las 9:00 y pasa antes que Max. Urgencias promedia 25/3 = 8,33 minutos. Generales promedia 235/4 = 58,75 minutos. La última consulta termina a las 10:20. Las pruebas confirman los siete inicios y esperas calculados.

### 07 · Dos pilas para editar

Elegí nodos porque apilar y desapilar solo cambian el tope en O(1). Guardo la posición para que deshacer un borrado devuelva A delante de B. El tope se lee a la derecha. + indica alta y − indica eliminación.

|Paso|Historial|Deshacer|Rehacer|
|---|---|---|---|
|Agregar A|A|+A|—|
|Agregar B|AB|+A +B|—|
|Eliminar A|B|+A +B −A|—|
|Deshacer|AB|+A +B|−A|
|Deshacer|A|+A|−A +B|
|Rehacer|AB|+A +B|−A|
|Agregar C|ABC|+A +B +C|—|
|Rehacer|ABC|+A +B +C|—|

Agregar C reemplaza la pila de rehacer. La última solicitud devuelve false sin modificar ABC.

### 08 · Integración v0.2

La primera visita se cargó en Lola por error simulado. Deshacer la devolvió a sus tres entradas. El alta correcta dejó a Toby con cuatro. Al retirar y repetir la visita de Nala, el total volvió a 15. El aviso de sala vacía acompaña el retorno null.

|Estructura|Principio y uso|Operaciones y tiempo|
|---|---|---|
|Nodo|Enlace a un sucesor|Crear y leer O(1)|
|ListaEnlazada|Secuencial, visitas en orden|Insertar en extremos, consultar tamaño y vacío O(1). Buscar, recorrer, convertir, insertar tras condición y eliminar O(n) en peor caso|
|Map de RegistroClinico|Clave por mascota|Consultar y registrar O(1) promedio con tabla hash|
|Cola|FIFO, espera por llegada|Encolar, desencolar, ver frente, consultar vacío y tamaño O(1)|
|Recepcion|Dos colas FIFO, prioridad de urgencias|Registrar y llamar O(1)|
|Pila|LIFO, último cambio primero|Apilar, desapilar, ver tope, consultar vacío y tamaño O(1)|
|Editor|Dos pilas de acciones|Alta O(1) promedio. Eliminar, deshacer y rehacer hasta O(n) al localizar una posición|

## Día 3 · Recursión

### 09 · Catálogo

|Función|Caso base en una hoja|Reducción|Combinación|
|---|---|---|---|
|contarServicios|Cantidad local|Contar cada hija|Sumar locales y resultados|
|listarCatalogo|Imprimir nombre y precios locales|Visitar cada hija con nivel + 1|Mostrar ramas bajo su categoría|
|profundidad|Retornar 1|Medir cada hija|Sumar 1 al máximo inferior|

Pila de llamadas de Cirugías, con el tope a la derecha.

|Evento|Pila|Resultado|
|---|---|---|
|Entrar|Cirugías|0 locales|
|Bajar|Cirugías → Esterilización|2 locales|
|Volver|Cirugías|0 + 2 = 2|
|Bajar|Cirugías → Limpieza dental|1 local|
|Volver|Cirugías|2 + 1 = 3|
|Retornar|Vacía|3 servicios|

La raíz cuenta como nivel 1. El catálogo original tiene 9 servicios y 3 niveles. En una copia añadí Oftalmología bajo Especializada con un examen ilustrativo de $160.000. Las mismas funciones muestran 10 servicios, 4 niveles y la sangría adicional.

### 10 · Consultas y paquetes

La búsqueda devuelve el primer servicio encontrado. La ruta de Gata es Patitas → Cirugías → Esterilización → Gata. Peluquería devuelve null. Entre $80.000 y $150.000 aparecen Consulta a domicilio, Dermatología, Cardiología, Con anestesia y Triple felina.

En Cirugías sumo $630.000 de esterilizaciones y $150.000 de limpieza. El paquete cuesta $780.000 × 0,90 = $702.000. Si descuento en cada hija y otra vez en la categoría, obtengo ($567.000 + $135.000) × 0,90 = $631.800. Se perderían $70.200 adicionales y las ramas más profundas recibirían más descuentos. Por eso la recursión solo suma.

### 11 · Recursión en historiales

Para Lola, Toby y Mía coinciden tamaños, costos, primera vacuna e impresión inversa. En Lola las llamadas bajan de febrero a marzo y mayo. Cuando aparece null, cada llamada continúa después de su llamada hija e imprime mayo, marzo y febrero. La pila del motor conserva las visitas pendientes.

|Operación|Tiempo iterativo|Memoria auxiliar iterativa|Tiempo recursivo|Memoria auxiliar recursiva|
|---|---|---|---|---|
|Contar recorriendo|O(n)|O(1)|O(n)|O(n)|
|Sumar|O(n)|O(1)|O(n)|O(n)|
|Buscar en peor caso|O(n)|O(1)|O(n)|O(n)|
|Imprimir al revés con copia iterativa o llamadas|O(n)|O(n)|O(n)|O(n)|

Con 100.000 nodos y Node v24.24.0, el contador almacenado devolvió 100.000. La llamada recursiva produjo `RangeError Maximum call stack size exceeded`. Cada llamada pendiente ocupa espacio hasta regresar y la pila se agotó. El límite exacto depende del entorno.

Para el motor elijo obtenerTamanio en O(1), suma con recorrer y búsqueda iterativa para evitar el límite de llamadas. Conservo imprimirAlReves recursivo para las fichas cortas de la actividad. Para historiales grandes elegiría recorrer una copia en sentido inverso, a costa de memoria adicional.

### 12 · Demostración v1.0

La demostración conecta las estructuras en cinco secciones. El reporte separa la tarifa individual de Gata ($280.000) del paquete completo ($702.000). Las pruebas se ejecutan por grupos independientes para localizar un fallo sin interrumpir los demás.

## Cierre de la semana

|MR|Resultado|Decisión y motivo|
|---|---|---|
|01|Tres visitas de Lola|Nodo para enlazar una atención con la siguiente|
|02|Inserciones en ambos extremos|Cabeza y cola evitan recorridos|
|03|Correcciones de historial|Conservar el anterior permite saltar un nodo|
|04|Reporte de tres mascotas|Map separa las listas por nombre|
|05|Medición de turnos|Cola FIFO para retirar sin desplazar datos|
|06|Atención del sábado|Dos colas preservan el orden de cada prioridad|
|07|Edición reversible|Dos pilas recuperan la acción más reciente|
|08|Siete consultas registradas|Editor sobre listas para corregir la ficha sin duplicados|
|09|Catálogo ampliable|Árbol recursivo para admitir niveles distintos|
|10|Consultas y descuentos|Recorrido por ramas y una sola rebaja al final|
|11|Comparación de recorridos|Iteración para historiales largos y recursión para observar el retorno|
|12|Motor integrado|Módulos de dominio separados de las estructuras para probarlos por partes|

La diferencia más importante aparece al comparar dos operaciones que parecen iguales. Sacar el primer turno de una cola enlazada solo cambia referencias. Quitar el primero de un arreglo puede desplazar miles de datos. En el historial ocurre otro límite práctico. Contar las visitas recursivamente produce el mismo valor en listas cortas, pero el contador almacenado sigue funcionando cuando se agota la pila de llamadas.

=======
# PATITAS MOTOR

## Datos Generales.

**Nombre:** Claudia Andrea Perea Mosquera.

**Clan:** Tesla.

**Jormada:** AM

**Modulo y Semana:** modulo Algoritmia 2, semana 2.

## Introduccion.

Patitas es una clínica veterinaria de barrio en Envigado que atiende perros y gatos, y que creció tanto que su sistema de papel ya no da abasto: los turnos se pierden, las historias clínicas se desordenan y nadie puede deshacer un registro mal hecho. Tú trabajas como desarrollador(a) junior en Nodo Digital, la agencia que construirá el núcleo del nuevo sistema de Patitas. A diferencia de la semana pasada, esta vez no usarás estructuras ya hechas: diseñarás tus propias estructuras de datos desde cero, porque el equipo de Patitas quiere entender y controlar cada operación. Durante toda la semana trabajarás sobre el mismo repositorio, y cada MiniReto agregará una parte del producto final.

## Objetivo general:
Construir la primera versión del motor Patitas (v0.1), implementando desde cero una lista enlazada para gestionar el historial clínico de cada mascota, con operaciones de inserción, recorrido, búsqueda y eliminación que manejan todos los casos borde.

## Reto Dia 1.
**Objetivos de dia 1:** 
- Representar una atención clínica como un nodo y enlazar varios nodos manualmente.
- Implementar una lista enlazada con inserción al inicio y al final en tiempo constante.
- Buscar, insertar en medio y eliminar nodos sin romper la cadena.
- Integrar los historiales de varias mascotas y comparar la lista enlazada con un arreglo. 

### Minireto 1:

#### Diagrama inicial

```mermaid
flowchart TD
    A[Cabeza] --> B["Nodo 1: Vacunación anual"]
    B -->|siguiente| C["Nodo 2: Control de peso"]
    C -->|siguiente| D["Nodo 3: Limpieza dental"]
    D -->|siguiente| E[null]
```

### Diagrama con enlace perdido

```mermaid
flowchart TD
    A[Cabeza] --> B["Nodo 1: Vacunación anual"]
    B --> E[null]
    C["Nodo 2: Control de peso"] --> D["Nodo 3: Limpieza dental"]
    D --> F[null]
```
>>>>>>> 626abcbd371b1d1c692752b3b52bfe8db30bcb64
