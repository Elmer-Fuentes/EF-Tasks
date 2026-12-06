import React from 'react';
/**
 * Muestra la descripción y estado de una tarea con acciones para actualizarla o eliminarla.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
export default function TaskDetailPage({detail,go,toggle,remove}) {
  return (
    <><button className="link" onClick={()=>go('list')}>← Volver a tareas</button><h1>Detalle de tarea</h1><section className="panel detail"><h2>{detail.name}</h2><div className="chips"><span>{detail.type}</span><span>{detail.completed?'Completada':'Pendiente'}</span></div><h3>Descripción</h3><p>{detail.description}</p><button className="primary" onClick={()=>toggle(detail)}>{detail.completed?'Marcar como pendiente':'Marcar como completada'}</button><button className="danger" onClick={()=>remove(detail)}>Eliminar tarea</button></section></>
  );
}
