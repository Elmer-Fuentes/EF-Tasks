# EF Tasks 1.1.0

Aplicación web progresiva para organizar tareas personales de **Trabajo**, **Casa** y **Negocios**.

**Autor:** Elmer Fuentes · Universidad Galileo

[Usar EF Tasks](https://ef-tasks.vercel.app/) · [PDF del proyecto](docs/Entrega-EF-Tasks.pdf)

## Funcionalidades y alcance

- Consultar el resumen de tareas pendientes y completadas.
- Crear tareas con nombre, descripción y categoría. El listado permite filtrar por estado y categoría.
- Abrir el detalle de una tarea, marcarla como completada, reabrirla o eliminarla con confirmación.
- Usar la app en móvil y escritorio. Puede instalarse como PWA en navegadores compatibles y funciona sin conexión después de una primera apertura en línea.

Las tareas pertenecen al navegador y al dispositivo donde se crean. La app funciona sin cuentas, servidor de datos ni sincronización entre dispositivos. La primera apertura incluye tres tareas ficticias que se pueden eliminar.

## Tecnologías

| Tecnología | Uso |
| --- | --- |
| React, JavaScript y CSS | Interfaz adaptable, navegación y validación de formularios. |
| Vite | Desarrollo y compilación de la aplicación. |
| SQLite, sql.js y WebAssembly | Base de datos de tareas en el navegador, con consultas SQL parametrizadas. |
| IndexedDB | Persistencia del archivo binario de SQLite entre sesiones. |
| PWA, manifest y service worker | Instalación, iconos y acceso sin conexión. |
| Git y GitHub | Control de versiones e historial del código fuente. |
| Vercel | Publicación de la aplicación por HTTPS. |
