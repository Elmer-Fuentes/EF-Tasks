import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.jsx';
import './styles/style.css';
/**
 * Monta la aplicación en el nodo raíz del documento.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
createRoot(document.getElementById('root')).render(<App/>);
/**
 * Registra el service worker de la compilación de producción tras la carga de la ventana.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
if(import.meta.env.PROD&&'serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(console.error));
