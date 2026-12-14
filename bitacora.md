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

