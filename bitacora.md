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

