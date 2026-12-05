import initSqlJs from 'sql.js';
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url';
import {createRepository,openStorage} from './repository.js';
let ready;
/**
 * Inicializa sql.js y abre IndexedDB una vez por pestaña. Permite reintentar tras un fallo.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
export function getRepository(){
 if(!ready)ready=(async()=>{
  const engine=await initSqlJs({locateFile:()=>wasmUrl});
  const storage=await openStorage();
  return createRepository(engine,storage);
 })().catch(error=>{ready=undefined;throw error;});
 return ready;
}
