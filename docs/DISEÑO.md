# Diseño y experiencia de usuario

Proyecto: EF Tasks — Elmer Fuentes, Universidad Galileo.

## Wireframes preliminares

```text
┌──────────────────────┐  ┌──────────────────────┐
│ EF Tasks    Instalar │  │ ← Nueva tarea        │
│ Mis tareas           │  │ Nombre               │
│ Pendientes  Complet. │  │ [__________________] │
│     3          2     │  │ Descripción          │
│ Progreso  [====    ] │  │ [__________________] │
│ [+ Nueva tarea]      │  │ Tipo [Trabajo     v] │
│ Últimas pendientes   │  │ [Guardar tarea]      │
│ Inicio Tareas Compl. │  │ [Cancelar]           │
└──────────────────────┘  └──────────────────────┘
┌──────────────────────┐  ┌──────────────────────┐
│ Mis tareas   + Nueva │  │ ← Detalle de tarea   │
│ Pend. | Compl. | Todas│  │ Preparar informe     │
│ Categoría [Todas  v] │  │ Trabajo | Pendiente  │
│ ○ Preparar informe   │  │ Descripción          │
│   Trabajo   Eliminar │  │ Completar proyecto   │
│ ○ Comprar alimentos  │  │ [Marcar completada]  │
│   Casa      Eliminar │  │ [Eliminar tarea]     │
│ Inicio Tareas Compl. │  │ Inicio Tareas Compl. │
└──────────────────────┘  └──────────────────────┘
```

Los valores del wireframe son ilustrativos. En la primera apertura se cargan las tres tareas ficticias del PDF. Inicio muestra contadores y progreso. Nueva tarea valida los campos. Listado permite filtrar, completar, reabrir y eliminar. Detalle presenta los datos completos. La eliminación requiere confirmación. En móvil la navegación está abajo. En escritorio pasa a la cabecera y el resumen se coloca junto a las tareas recientes. En pantallas anchas, las tarjetas del listado se organizan en dos columnas.

## Modelo de datos

Cada tarea tiene identificador UUID, nombre, descripción, tipo (Trabajo, Casa, Negocios), estado booleano y fecha de creación ISO. Se almacena en la tabla SQLite `tasks` mediante sql.js (WebAssembly). El archivo binario se conserva en IndexedDB (`ef-tasks-sqlite`, almacén `database`, clave `main`). El repositorio usa SQL parametrizado y transacciones IndexedDB para confirmar escrituras. No existe sincronización entre dispositivos; borrar los datos del navegador elimina las tareas.

## Evidencias pendientes

Capturar las cuatro pantallas reales, los contadores antes/después de completar, confirmación de eliminación, instalación Android y funcionamiento sin conexión. No presentar estos wireframes como capturas de ejecución.
