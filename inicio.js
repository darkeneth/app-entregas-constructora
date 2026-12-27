// Arranque: va en un archivo aparte porque la página no admite código escrito dentro del HTML.
if (window.pdfjsLib) window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'lib/pdf.worker.min.js';

document.addEventListener('contextmenu', (event) => event.preventDefault());

setTimeout(function () {
  var root = document.getElementById('root');
  if (root && root.innerHTML.indexOf('animate-spin') !== -1) {
    root.innerHTML = '<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;background-color:#0f172a;padding:20px;text-align:center;"><div style="background:white;padding:40px;border-radius:24px;max-width:500px;text-align:center;"><h2 style="color:#1e293b;font-weight:bold;font-size:24px;margin-bottom:10px;">Problema de conexión</h2><p style="color:#64748b;margin-bottom:25px;">No se pudo cargar Nivela. Revise su señal e intente de nuevo.</p><button id="reintentar" style="background:#0D1B2E;color:white;padding:14px 28px;border:none;border-radius:999px;font-weight:bold;cursor:pointer;width:100%;">Reintentar</button></div></div>';
    document.getElementById('reintentar').addEventListener('click', function () { window.location.reload(); });
  }
}, 12000);
