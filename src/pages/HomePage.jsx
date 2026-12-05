import React from 'react';
/**
 * Muestra los contadores, el progreso y las tareas pendientes recientes.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
export default function HomePage({tasks,counts,percent,list,add,taskRow}) {
  return (
    <><p className="eyebrow">MI ESPACIO PERSONAL</p><h1>Mis tareas</h1><p className="muted">Un paso a la vez, todo bajo control.</p><div className="stats"><button className="stat pending" onClick={()=>list('Pendientes')}><span>Pendientes</span><b>{counts.pending}</b></button><button className="stat done" onClick={()=>list('Completadas')}><span>Completadas</span><b>{counts.completed}</b></button></div><section className="panel"><div className="between"><h2>Progreso general</h2><strong>{percent}%</strong></div><progress max="100" value={percent}/><small className="muted">{counts.completed} de {counts.total} tareas completadas</small></section><button className="primary" onClick={add}>＋ Nueva tarea</button><div className="between"><h2>Últimas pendientes</h2><button className="link" onClick={()=>list()}>Ver todas</button></div>{tasks.filter(t=>!t.completed).slice(0,3).map(taskRow)}{!counts.pending&&<div className="empty">No tienes tareas pendientes. Agrega una para comenzar.</div>}</>
  );
}
