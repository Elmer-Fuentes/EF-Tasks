import {test} from 'node:test';import assert from 'node:assert/strict';import {createTask,toggleTask,deleteTask,summarize,filterTasks} from '../src/services/tasks.js';
const sample=()=>createTask({name:' Informe ',description:' Preparar entrega ',type:'Trabajo'},'1');
test('crear y normalizar tarea',()=>{const t=sample();assert.equal(t.name,'Informe');assert.equal(t.description,'Preparar entrega');assert.equal(t.completed,false)});
test('validar campos y categoría',()=>{for(const input of [{name:' ',description:'x',type:'Casa'},{name:'x',description:' ',type:'Casa'},{name:'x',description:'y',type:'Otro'}])assert.throws(()=>createTask(input,'x'))});
test('completar y reabrir sin mutar original',()=>{const t=sample();const next=toggleTask([t],'1');assert.equal(next[0].completed,true);assert.equal(t.completed,false);assert.equal(toggleTask(next,'1')[0].completed,false)});
test('eliminar tarea',()=>assert.deepEqual(deleteTask([sample()],'1'),[]));
test('resumen y filtros',()=>{const a=sample(),b={...a,id:'2',type:'Casa',completed:true};assert.deepEqual(summarize([a,b]),{total:2,completed:1,pending:1});assert.deepEqual(filterTasks([a,b],'Completadas','Casa'),[b]);assert.deepEqual(filterTasks([a,b],'Pendientes','Todos'),[a])});
test('rechazar textos demasiado largos',()=>{assert.throws(()=>createTask({name:'a'.repeat(101),description:'x',type:'Casa'},'x'));assert.throws(()=>createTask({name:'a',description:'x'.repeat(1001),type:'Casa'},'x'))});
test('filtrar negocios y todas las tareas',()=>{const a=sample(),b={...a,id:'2',type:'Negocios',completed:true};assert.deepEqual(filterTasks([a,b],'Todas','Negocios'),[b]);assert.deepEqual(filterTasks([a,b],'Todas','Todos'),[a,b])});
