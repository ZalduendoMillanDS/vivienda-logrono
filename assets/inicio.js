"use strict";
/* Carga la tabla de datos y después el panel. */
(function () {
  fetch("assets/datos.json", {cache: "no-cache"})
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(d => {
      window.DATOS = d;
      const s = document.createElement("script");
      s.src = "assets/app.js";
      s.onload = () => { const p = document.getElementById("carga"); if (p) p.remove(); };
      document.body.appendChild(s);
    })
    .catch(() => {
      const p = document.getElementById("carga");
      if (p) p.textContent = "No se han podido cargar los datos. Si has abierto el fichero directamente desde el ordenador, el navegador lo bloquea: ábrelo desde la dirección web del panel o con un servidor local.";
    });
})();
