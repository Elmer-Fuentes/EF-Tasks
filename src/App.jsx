import React,{useState,useEffect,useRef} from 'react';
import {createTask,summarize} from './services/tasks.js';

import {getRepository} from './database/index.js';
import HomePage from './pages/HomePage.jsx';
import NewTaskPage from './pages/NewTaskPage.jsx';
import TaskListPage from './pages/TaskListPage.jsx';
import TaskDetailPage from './pages/TaskDetailPage.jsx';
import TaskRow from './components/TaskRow.jsx';
import InstallButton from './components/InstallButton.jsx';
const empty={name:'',description:'',type:'Trabajo'};
/**
 * Coordina las pantallas, los avisos y el acceso al repositorio de tareas.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
export default function App(){
 const [tasks,setTasks]=useState([]),[error,setError]=useState(''),[loading,setLoading]=useState(true),[ready,setReady]=useState(false),[busy,setBusy]=useState(false),[page,setPage]=useState('home'),[selected,setSelected]=useState(null),[form,setForm]=useState(empty),[status,setStatus]=useState('Pendientes'),[type,setType]=useState('Todos'),[notice,setNotice]=useState(''),[online,setOnline]=useState(navigator.onLine);
 const lock=useRef(false);
 /**
  * Abre SQLite, carga las tareas y habilita la interfaz si la lectura termina correctamente.
  * @author Elmer Fuentes
  * @date 2026-12-07
  */
 async function initialize(){setLoading(true);setError('');try{const repo=await getRepository();setTasks(await repo.list());setReady(true)}catch(e){setReady(false);setError('No se pudo abrir SQLite. Revisa el almacenamiento y vuelve a intentar.');console.error(e)}finally{setLoading(false)}}
 useEffect(()=>{initialize()},[]);
 useEffect(()=>{
  const connection=()=>setOnline(navigator.onLine);
  window.addEventListener('online',connection);
  window.addEventListener('offline',connection);
  return ()=>{
   window.removeEventListener('online',connection);
   window.removeEventListener('offline',connection);
  };
 },[]);
 const counts=summarize(tasks), detail=tasks.find(t=>t.id===selected), percent=counts.total?Math.round(counts.completed/counts.total*100):0;
 /**
  * Impide escrituras simultáneas en la interfaz y publica el resultado cuando el repositorio confirma la transacción.
  * @author Elmer Fuentes
  * @date 2026-12-07
  */
 async function commit(operation,message){if(lock.current||!ready)return false;lock.current=true;setBusy(true);setNotice('');try{const repo=await getRepository();setTasks(await operation(repo));setError('');setNotice(message);return true}catch(e){console.error(e);setError('No se pudo guardar en SQLite. Tus cambios no se confirmaron.');return false}finally{lock.current=false;setBusy(false)}}
 /**
  * Cambia de pantalla, limpia el aviso y desplaza la vista al inicio.
  * @author Elmer Fuentes
  * @date 2026-12-07
  */
 function go(p){setPage(p);setNotice('');window.scrollTo(0,0)}
 /**
  * Abre el listado con el estado indicado y restablece el filtro de categoría.
  * @author Elmer Fuentes
  * @date 2026-12-07
  */
 function list(s='Pendientes'){setStatus(s);setType('Todos');go('list')}
 /**
  * Restablece el formulario y abre la pantalla de registro.
  * @author Elmer Fuentes
  * @date 2026-12-07
  */
 function add(){setForm(empty);go('new')}
 /**
  * Valida y guarda el formulario antes de mostrar el listado de pendientes.
  * @author Elmer Fuentes
  * @date 2026-12-07
  */
 async function submit(e){e.preventDefault();try{const t=createTask(form);if(await commit(repo=>repo.add(t),'Tarea guardada.')){setStatus('Pendientes');setType('Todos');setPage('list');setForm(empty)}}catch(e){setError(e.message)}}
 /**
  * Alterna el estado de la tarea y solicita la confirmación de la escritura.
  * @author Elmer Fuentes
  * @date 2026-12-07
  */
 async function toggle(t){await commit(repo=>repo.toggle(t.id),t.completed?'Tarea reabierta.':'Tarea completada.')}
 /**
  * Solicita confirmación y elimina la tarea antes de regresar al listado.
  * @author Elmer Fuentes
  * @date 2026-12-07
  */
 async function remove(t){if(window.confirm(`¿Eliminar «${t.name}»? Esta acción no se puede deshacer.`)&&await commit(repo=>repo.remove(t.id),'Tarea eliminada.')){setPage('list');setSelected(null)}}
 /**
  * Crea una fila con acciones de detalle, cambio de estado y eliminación.
  * @author Elmer Fuentes
  * @date 2026-12-07
  */
 function taskRow(t){return <TaskRow key={t.id} t={t} toggle={toggle} remove={remove} open={id=>{setSelected(id);go('detail')}}/>}
 return <div className="shell">
 <header>
  <div className="brand"><span className="logo" aria-hidden="true">✓</span><div><strong>EF Tasks</strong><small>Organiza tu día</small></div></div>
  <nav aria-label="Navegación principal">
   <button aria-current={page==='home'?'page':undefined} className={page==='home'?'current':''} onClick={()=>go('home')}><span aria-hidden="true">⌂</span>Inicio</button>
   <button aria-current={page==='list'&&status!=='Completadas'?'page':undefined} className={page==='list'&&status!=='Completadas'?'current':''} onClick={()=>list()}><span aria-hidden="true">☷</span>Tareas</button>
   <button aria-current={page==='list'&&status==='Completadas'?'page':undefined} className={page==='list'&&status==='Completadas'?'current':''} onClick={()=>list('Completadas')}><span aria-hidden="true">✓</span>Completadas</button>
  </nav>
  <InstallButton/>
 </header>
 <main>
 {!online&&<p className="offline">Sin conexión · tus tareas se guardan en este dispositivo.</p>}{error&&<p role="alert" className="error">{error}</p>}{notice&&<p role="status" className="notice">{notice}</p>}
 {loading&&<p role="status">Abriendo base de datos SQLite…</p>}{!loading&&!ready&&<button className="primary" onClick={initialize}>Reintentar</button>}
 <fieldset disabled={!ready||busy} style={{border:0,padding:0,margin:0,minWidth:0}} aria-busy={busy||loading}>
 {ready&&page==='home'&&<HomePage tasks={tasks} counts={counts} percent={percent} list={list} add={add} loadExamples={()=>commit(repo=>repo.loadExamples(),'Lista actualizada.')} taskRow={taskRow} />}
 {ready&&page==='new'&&<NewTaskPage form={form} setForm={setForm} submit={submit} go={go} />}
 {ready&&page==='list'&&<TaskListPage status={status} setStatus={setStatus} type={type} setType={setType} tasks={tasks} taskRow={taskRow} add={add} />}
 {ready&&page==='detail'&&detail&&<TaskDetailPage detail={detail} go={go} toggle={toggle} remove={remove} />}
 </fieldset></main></div>
}
