import {SCHEMA,SQL} from './schema.js';
const DEMO_TASKS = [
 {id:'7e3b0461-6872-4d47-84b7-c002b4e87c11',name:'Preparar informe',description:'Revisar el informe antes de entregarlo.',type:'Trabajo',completed:false,createdAt:'2026-12-07T15:00:00.000Z'},
 {id:'7e3b0461-6872-4d47-84b7-c002b4e87c12',name:'Compras de la casa',description:'Comprar los materiales de la lista.',type:'Casa',completed:true,createdAt:'2026-12-07T15:01:00.000Z'},
 {id:'7e3b0461-6872-4d47-84b7-c002b4e87c13',name:'Cotizar pedido',description:'Enviar el presupuesto.',type:'Negocios',completed:false,createdAt:'2026-12-07T15:02:00.000Z'}
];

/**
 * Inserta una tarea con parámetros SQL.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
function insertTask(db,task){
 db.run(SQL.insert,[task.id,task.name,task.description,task.type,task.completed?1:0,task.createdAt]);
}

/**
 * Carga las tareas del PDF únicamente cuando la base está vacía.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
function loadExamples(db){
 if(!db.exec(SQL.hasTasks).length){
  for(const task of DEMO_TASKS)insertTask(db,task);
 }
}

// SQLite is the source of truth; IndexedDB stores only the exported binary database.
/**
 * Abre IndexedDB y crea el almacén de la base SQLite durante la primera apertura.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
export function openStorage(factory=globalThis.indexedDB){
 return new Promise((resolve,reject)=>{
  if(!factory){reject(new Error('IndexedDB no está disponible.'));return;}
  const request=factory.open('ef-tasks-sqlite',1);
  request.onupgradeneeded=()=>request.result.createObjectStore('database');
  request.onerror=()=>reject(request.error);
  request.onblocked=()=>reject(new Error('Cierra otras pestañas de EF Tasks e intenta nuevamente.'));
  request.onsuccess=()=>{const db=request.result;db.onversionchange=()=>db.close();resolve(db)};
 });
}
/**
 * Ejecuta la consulta de tareas, traduce el estado a booleano y libera la sentencia SQL.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
export function readRows(db){
 const stmt=db.prepare(SQL.list);const rows=[];
 try{while(stmt.step()){const row=stmt.getAsObject();rows.push({...row,completed:row.completed===1});}return rows;}finally{stmt.free();}
}
/**
 * Expone las operaciones CRUD sobre SQLite persistido como bytes en IndexedDB.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
export function createRepository(engine,storage){
 // Read the latest snapshot inside a serialized readwrite transaction, mutate it,
 // and persist before resolving. No stale in-memory snapshot across tabs.
 /**
  * Lee la versión más reciente de la base y confirma la transacción de IndexedDB antes de entregar el resultado.
  * @author Elmer Fuentes
  * @date 2026-12-07
  */
 function transact(operation){return new Promise((resolve,reject)=>{
  let tx, result, failure;
  try{tx=storage.transaction('database','readwrite');}catch(e){reject(e);return;}
  tx.oncomplete=()=>resolve(result);
  tx.onabort=()=>reject(failure||tx.error||new Error('No se pudo guardar la base de datos.'));
  const store=tx.objectStore('database'),request=store.get('main');
  request.onsuccess=()=>{
   let db;
   try{
    db=request.result===undefined?new engine.Database():new engine.Database(new Uint8Array(request.result));
    db.run(SCHEMA);
    if(request.result===undefined)loadExamples(db);
    if(operation)operation(db);
    result=readRows(db);
    if(operation||request.result===undefined)store.put(db.export(),'main');
   }catch(e){failure=e;tx.abort();}finally{db?.close();}
  };
 });}
 return {
  /**
   * Lee las tareas guardadas y precarga los ejemplos si es el primer acceso.
   * @author Elmer Fuentes
   * @date 2026-12-07
   */
  list:()=>transact(),
  /**
   * Inserta una tarea con parámetros SQL y devuelve la lista actualizada.
   * @author Elmer Fuentes
   * @date 2026-12-07
   */
  add:t=>transact(db=>insertTask(db,t)),
  /**
   * Carga los ejemplos a solicitud del usuario si la base sigue vacía.
   * @author Elmer Fuentes
   * @date 2026-12-07
   */
  loadExamples:()=>transact(loadExamples),
  /**
   * Alterna el estado de la tarea identificada y devuelve la lista actualizada.
   * @author Elmer Fuentes
   * @date 2026-12-07
   */
  toggle:id=>transact(db=>db.run(SQL.toggle,[id])),
  /**
   * Elimina la tarea identificada y devuelve la lista actualizada.
   * @author Elmer Fuentes
   * @date 2026-12-07
   */
  remove:id=>transact(db=>db.run(SQL.remove,[id])),
  /**
   * Cierra la conexión de IndexedDB utilizada por el repositorio.
   * @author Elmer Fuentes
   * @date 2026-12-07
   */
  close:()=>storage.close()
 };
}
