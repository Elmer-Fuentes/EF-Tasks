import React, {useEffect, useRef, useState} from 'react';

let installPrompt;
// Se registra al cargar el módulo, antes del primer render de React.
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
});

/**
 * Abre la instalación nativa cuando está disponible y muestra la ruta del
 * navegador en los dispositivos que usan el menú de instalación.
 * @author Elmer Fuentes
 * @date 2026-12-07
 */
export default function InstallButton() {
  const [installed, setInstalled] = useState(() =>
    navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches
  );
  const [prompting, setPrompting] = useState(false);
  const help = useRef(null);
  const appleMobile = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(navigator.userAgent);

  useEffect(() => {
    const confirmInstallation = () => {
      installPrompt = undefined;
      help.current?.close();
      setInstalled(true);
    };
    window.addEventListener('appinstalled', confirmInstallation);

    let active = true;
    const manifestUrl = new URL('/manifest.webmanifest', window.location.origin).href;
    const appId = new URL('/', window.location.origin).href;
    navigator.getInstalledRelatedApps?.()
      .then(apps => {
        if (active && apps.some(app => app.platform === 'webapp' && (app.url === manifestUrl || app.id === appId))) {
          confirmInstallation();
        }
      })
      .catch(() => {
        // Si el navegador no puede confirmar la instalación, conserva el botón.
      });

    return () => {
      active = false;
      window.removeEventListener('appinstalled', confirmInstallation);
    };
  }, []);

  /**
   * Consume una vez el evento nativo y abre la ayuda si el navegador lo rechaza.
   * @author Elmer Fuentes
   * @date 2026-12-07
   */
  async function requestInstallation() {
    if (!installPrompt) {
      help.current.showModal();
      return;
    }
    const promptEvent = installPrompt;
    installPrompt = undefined;
    setPrompting(true);
    try {
      await promptEvent.prompt();
      await promptEvent.userChoice;
    } catch {
      help.current?.showModal();
    } finally {
      setPrompting(false);
    }
  }

  if (installed) return null;

  return (
    <>
      <button type="button" className="install" aria-haspopup="dialog" onClick={requestInstallation} disabled={prompting}>
        <img src="/icon-192.png" width="24" height="24" alt="" />
        Instalar
      </button>
      <dialog ref={help} className="install-help" aria-labelledby="install-title">
        <h2 id="install-title">Instalar EF Tasks</h2>
        {appleMobile ? (
          <ol>
            <li>Abre EF Tasks en <strong>Safari</strong>.</li>
            <li>Toca <strong>Compartir → Añadir a pantalla de inicio</strong>.</li>
            <li>Activa <strong>Abrir como app web</strong> si aparece y toca <strong>Añadir</strong>.</li>
          </ol>
        ) : android ? (
          <ol>
            <li>Abre EF Tasks en <strong>Chrome</strong>.</li>
            <li>En el menú <strong>⋮</strong>, elige <strong>Añadir a pantalla de inicio → Instalar</strong> o <strong>Instalar aplicación</strong>, según tu versión.</li>
            <li>Confirma y abre EF Tasks desde su icono.</li>
          </ol>
        ) : (
          <p>En Chrome o Edge, busca la opción de instalar EF Tasks en la barra de direcciones o en el menú del navegador.</p>
        )}
        <form method="dialog">
          <button className="primary">Cerrar</button>
        </form>
      </dialog>
    </>
  );
}
