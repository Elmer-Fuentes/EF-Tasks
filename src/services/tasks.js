export const TYPES = ['Trabajo', 'Casa', 'Negocios'];
/**
 * Valida y normaliza los campos de entrada y genera una tarea pendiente.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
export function createTask(input, id = globalThis.crypto.randomUUID()) {
  const name = input.name.trim(), description = input.description.trim();
  if (!name || !description || !TYPES.includes(input.type)) throw new Error('Completa el nombre, la descripción y el tipo.');
  if (name.length > 100 || description.length > 1000) throw new Error('El texto supera el límite permitido.');
  return {id, name, description, type: input.type, completed:false, createdAt:new Date().toISOString()};
}
/**
 * Devuelve una lista con el estado de la tarea indicada invertido.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
export const toggleTask = (tasks,id) => tasks.map(t => t.id === id ? {...t,completed:!t.completed} : t);
/**
 * Devuelve una lista sin la tarea identificada.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
export const deleteTask = (tasks,id) => tasks.filter(t => t.id !== id);
/**
 * Cuenta las tareas totales, completadas y pendientes.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
export const summarize = tasks => ({total:tasks.length, completed:tasks.filter(t=>t.completed).length, pending:tasks.filter(t=>!t.completed).length});
/**
 * Filtra las tareas por estado y categoría según los valores de la interfaz.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
export function filterTasks(tasks,status,type) { return tasks.filter(t=>(status==='Todas'||t.completed===(status==='Completadas'))&&(type==='Todos'||t.type===type)); }
