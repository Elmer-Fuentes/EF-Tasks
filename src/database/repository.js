import {SCHEMA,SQL} from './schema.js';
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
    if(operation)operation(db);
    result=readRows(db);
    if(operation||request.result===undefined)store.put(db.export(),'main');
   }catch(e){failure=e;tx.abort();}finally{db?.close();}
  };
 });}
 return {
  /**
   * Lee las tareas guardadas y crea la base vacía en el primer acceso.
   * @author Elmer Fuentes
   * @date 2026-12-07
   */
  list:()=>transact(),
  /**
   * Inserta una tarea con parámetros SQL y devuelve la lista actualizada.
   * @author Elmer Fuentes
   * @date 2026-12-07
   */
  add:t=>transact(db=>db.run(SQL.insert,[t.id,t.name,t.description,t.type,t.completed?1:0,t.createdAt])),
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
