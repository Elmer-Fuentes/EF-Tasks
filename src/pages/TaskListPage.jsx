import React from 'react';
import {TYPES,filterTasks} from '../services/tasks.js';
/**
 * Muestra las tareas filtradas y permite cambiar los criterios o registrar otra tarea.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
export default function TaskListPage({status,setStatus,type,setType,tasks,taskRow,add}) {
  const visibleTasks = filterTasks(tasks,status,type);
  return (
    <>
      <div className="between"><h1>Mis tareas</h1><button className="smallprimary" onClick={add}>＋ Nueva</button></div>
      <div className="list-filters">
        <div className="tabs">
          {['Pendientes','Completadas','Todas'].map(s=><button key={s} aria-pressed={status===s} className={status===s?'active':''} onClick={()=>setStatus(s)}>{s}</button>)}
        </div>
        <label className="filter">
          Categoría
          <select value={type} onChange={e=>setType(e.target.value)}>
            {['Todos',...TYPES].map(t=><option key={t}>{t}</option>)}
          </select>
        </label>
      </div>
      {visibleTasks.length ? (
        <div className="task-results">{visibleTasks.map(taskRow)}</div>
      ) : <div className="empty">No hay tareas para este filtro.</div>}
    </>
  );
}
