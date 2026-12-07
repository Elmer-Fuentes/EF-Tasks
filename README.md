# EF Tasks 1.1.0
Proyecto final de Introducción al Desarrollo de Aplicaciones Móviles — Universidad Galileo.

Autor: Elmer Fuentes.

[PDF de entrega](docs/Entrega-EF-Tasks.pdf) con los enlaces, wireframes, pasos de prueba y capturas de la aplicación.

La importación inicial se organizó en un commit por archivo. Las fechas de autor
del 4 al 7 de diciembre de 2026 ordenan esa importación retrospectiva. La fecha
de registro de Git indica cuándo se armaron los commits.

Aplicación web móvil progresiva (React + Vite). Permite registrar, consultar, completar, reabrir y eliminar tareas de Trabajo, Casa y Negocios. Los datos se guardan en SQLite mediante WebAssembly (sql.js). IndexedDB conserva el archivo binario SQLite por origen del navegador; no es un servidor ni una base de datos JSON. No hay cuentas ni sincronización entre dispositivos.

## Requisitos y ejecución
Node.js 22 LTS y npm. Desde la carpeta del proyecto:

```sh
npm install
npm test
npm run test:sqlite
npm run dev
```

Abrir http://localhost:5173 (o la dirección indicada por Vite). Para probar el service worker y la instalación, utilizar la compilación de producción:

```sh
npm run build
npm run preview
```

Abrir http://localhost:4173. En un teléfono utilizar un despliegue HTTPS; una IP HTTP de la red local normalmente no permite service workers.

## Guía de pruebas manuales
1. Inicio: en la primera apertura, comprobar dos tareas pendientes y una completada, con los mismos datos ficticios del PDF. Una base existente conserva su contenido. Si está vacía, puedes pulsar **Cargar tareas de ejemplo** en Inicio.
2. Nueva tarea: registrar `Preparar informe`, descripción `Completar proyecto`, tipo Trabajo. Crear también una tarea de Casa y otra de Negocios.
3. Listado: comprobar las tres tareas y filtrar por categoría.
4. Detalle: abrir una tarea, comprobar nombre, descripción, tipo y estado.
5. Completar una tarea: comprobar que cambia de lista y que los contadores se actualizan. Reabrirla.
6. Eliminar: cancelar primero y luego confirmar; verificar que desaparece.
7. Recargar la página: comprobar persistencia de las tareas restantes.
8. Producción HTTPS: abrir una vez en línea, esperar que se active el service worker y recargar; desconectar internet y verificar que abre, permite crear tareas y conserva los datos.
9. En Android, abre el enlace HTTPS en Chrome y toca **Instalar**. Si Chrome todavía no ofrece el diálogo, abre su menú y elige **Añadir a pantalla de inicio → Instalar** o **Instalar aplicación**.
10. En iPhone, abre el enlace HTTPS en Safari. Toca **Compartir → Añadir a pantalla de inicio**, activa **Abrir como app web** si aparece y confirma con **Añadir**. En ambos dispositivos, abre EF Tasks desde el icono y verifica el arranque sin conexión después de una primera apertura en línea.

## Despliegue
El código está en [GitHub](https://github.com/Elmer-Fuentes/EF-Tasks) y la PWA se puede probar en [Vercel](https://ef-tasks.vercel.app/). El proyecto usa Vite, el comando `npm run build` y la carpeta de salida `dist`. No requiere variables de entorno.

## Estructura
- `src/main.jsx`: punto de entrada y registro del service worker.
- `src/App.jsx`: estado y navegación.
- `src/pages/`: inicio, registro, listado y detalle.
- `src/components/TaskRow.jsx`: componente reutilizable de tarea.
- `src/services/tasks.js`: validaciones y lógica de presentación.
- `src/database/`: esquema SQL, repositorio CRUD parametrizado, inicialización WASM y persistencia binaria en IndexedDB.
- `src/styles/style.css`: interfaz adaptable.
- `public/manifest.webmanifest`: configuración de instalación e iconos.
- `vite.config.js`: generación de service worker con precaché de los recursos compilados.
- `tests/tasks.test.js`: pruebas unitarias sin dependencias externas.

## Almacenamiento y alcance
La tabla `tasks` contiene UUID, nombre, descripción, tipo, estado y fecha. Cada escritura lee la última base binaria dentro de una transacción IndexedDB, ejecuta SQL parametrizado y guarda el resultado antes de confirmar a la interfaz. La base se abre en memoria con sql.js y se exporta como bytes; no se usa LocalStorage. La versión anterior de prototipo no se migra automáticamente. Si se probó aquella versión, sus datos siguen en su clave anterior y no aparecen aquí. Borrar datos del sitio puede eliminar la base. No hay sincronización entre dispositivos ni cifrado de datos.

## Estado de validación
El 7 de diciembre de 2026 pasaron las siete pruebas de lógica y la integración de CRUD, restricciones y reapertura binaria con sql.js/WebAssembly. La compilación de producción incluyó el WASM en el precaché.

En Chrome se comprobaron las cuatro pantallas, la validación de campos, los filtros, la confirmación de borrado, la persistencia tras recargar y reabrir una pestaña, y dos escrituras concurrentes. Se comprobó la cabecera `SQLite format 3` en la clave `main` de IndexedDB y se consultó `tasks` con SQL sobre esos mismos bytes. Una escritura abortada conservó la base anterior y mostró un error. Con el servidor de producción local apagado se verificaron la recarga, la creación, el cambio de estado, la eliminación y la reapertura sin conexión. Queda pendiente la instalación real en Android sobre HTTPS.
