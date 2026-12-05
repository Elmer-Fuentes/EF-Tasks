import React from 'react';
/**
 * Presenta el nombre, tipo y estado de una tarea con acciones accesibles.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
export default function TaskRow({t,toggle,remove,open}) {
 return <article className="task" key={t.id}><button className={'check '+(t.completed?'checked':'')} aria-label={t.completed?'Reabrir '+t.name:'Completar '+t.name} onClick={()=>toggle(t)}>{t.completed?'✓':'○'}</button><button className="taskname" onClick={()=>open(t.id)}><strong>{t.name}</strong><small>{t.type} · {t.completed?'Completada':'Pendiente'}</small></button><button className="trash" aria-label={'Eliminar '+t.name} onClick={()=>remove(t)}>Eliminar</button></article>;
}
