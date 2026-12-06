import React from 'react';
import {TYPES} from '../services/tasks.js';
/**
 * Presenta los campos de registro y delega la validación y el guardado en la aplicación.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
export default function NewTaskPage({form,setForm,submit,go}) {
  return (
    <><button className="link" onClick={()=>go('home')}>← Volver</button><h1>Nueva tarea</h1><p className="muted">Completa los datos para organizar tu actividad.</p><form className="panel form" onSubmit={submit}><label>Nombre<input required maxLength={100} value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Ej. Preparar informe"/></label><label>Descripción<textarea required maxLength={1000} rows={5} value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="¿Qué necesitas hacer?"/></label><label>Tipo<select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>{TYPES.map(t=><option key={t}>{t}</option>)}</select></label><button className="primary" type="submit">Guardar tarea</button><button type="button" className="secondary" onClick={()=>go('home')}>Cancelar</button></form></>
  );
}
