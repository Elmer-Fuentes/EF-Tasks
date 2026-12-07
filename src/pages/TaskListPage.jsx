import React from 'react';
import {TYPES,filterTasks,summarize} from '../services/tasks.js';
/**
 * Muestra las tareas filtradas y permite cambiar los criterios o registrar otra tarea.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
export default function TaskListPage({status,setStatus,type,setType,tasks,taskRow,add}) {
  const categoryTasks = filterTasks(tasks,'Todas',type);
  const counts = summarize(categoryTasks);
  const visibleTasks = filterTasks(categoryTasks,status,'Todos');
  const filters = [
    {label:'Pendientes', icon:'◷', count:counts.pending, tone:'pending'},
    {label:'Completadas', icon:'✓', count:counts.completed, tone:'completed'},
    {label:'Todas', icon:'▦', count:counts.total, tone:'all'}
  ];
  return (
    <section className="task-list" aria-labelledby="task-list-title">
      <div className="task-list-heading">
        <h1 id="task-list-title">Mis tareas</h1>
        <button className="smallprimary quick-add" onClick={add}><span aria-hidden="true">＋</span> Nueva tarea</button>
      </div>
      <div className="list-filters">
        <div className="status-filters" role="group" aria-label="Estado">
          {filters.map(({label,icon,count,tone})=>(
            <button key={label} type="button" className={`status-filter status-filter--${tone}`}
              aria-pressed={status===label} onClick={()=>setStatus(label)}>
              <span className="status-icon" aria-hidden="true">{icon}</span>
              <span className="status-label">{label}</span>
              <strong className="status-count" aria-label={`${count} tareas`}>{count}</strong>
            </button>
          ))}
        </div>
        <label className="category-filter">
          Categoría
          <select value={type} onChange={e=>setType(e.target.value)}>
            {['Todos',...TYPES].map(t=><option key={t}>{t}</option>)}
          </select>
        </label>
      </div>
      {visibleTasks.length ? (
        <div className="task-results">{visibleTasks.map(taskRow)}</div>
      ) : (
        <div className="empty task-empty">
          <span className="empty-icon" aria-hidden="true">{status==='Pendientes'?'◷':status==='Completadas'?'✓':'▦'}</span>
          <h2>{status==='Pendientes'?'Sin tareas pendientes':status==='Completadas'?'Sin tareas completadas':'Sin tareas'}</h2>
          {type!=='Todos' ? (
            <button className="link" onClick={()=>setType('Todos')}>Ver todas las categorías</button>
          ) : (
            <p>{status==='Completadas'?'Las tareas que completes aparecerán aquí.':'Usa Nueva tarea para agregar una a tu lista.'}</p>
          )}
        </div>
      )}
    </section>
  );
}
