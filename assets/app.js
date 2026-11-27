"use strict";
const DATOS = window.DATOS;
const IMG = {"adrh_logrono_secciones": "assets/img/adrh_logrono_secciones.webp", "adrh_municipios_rioja": "assets/img/adrh_municipios_rioja.webp", "alquiler_ipva_serpavi_municipios": "assets/img/alquiler_ipva_serpavi_municipios.webp", "catastro_logrono_decadas": "assets/img/catastro_logrono_decadas.webp", "catastro_logrono_mapa": "assets/img/catastro_logrono_mapa.webp", "cobertura_temporal_fuentes": "assets/img/cobertura_temporal_fuentes.webp", "etdp_pesos": "assets/img/etdp_pesos.webp", "hipotecas_por_compraventa": "assets/img/hipotecas_por_compraventa.webp", "ipc_alquiler": "assets/img/ipc_alquiler.webp", "ipva_ccaa_variacion": "assets/img/ipva_ccaa_variacion.webp", "ipva_municipios_rioja": "assets/img/ipva_municipios_rioja.webp", "logrono_esfuerzo": "assets/img/logrono_esfuerzo.webp", "logrono_moran_dispersion": "assets/img/logrono_moran_dispersion.webp", "logrono_perfiles_acp": "assets/img/logrono_perfiles_acp.webp", "logrono_perfiles_comparacion": "assets/img/logrono_perfiles_comparacion.webp", "logrono_perfiles_correlacion": "assets/img/logrono_perfiles_correlacion.webp", "logrono_perfiles_proyecciones": "assets/img/logrono_perfiles_proyecciones.webp", "logrono_perfiles_proyecciones_sensibilidad": "assets/img/logrono_perfiles_proyecciones_sensibilidad.webp", "logrono_perfiles_rasgos": "assets/img/logrono_perfiles_rasgos.webp", "logrono_perfiles_silueta": "assets/img/logrono_perfiles_silueta.webp", "logrono_referencia": "assets/img/logrono_referencia.webp", "logrono_servicios_verde": "assets/img/logrono_servicios_verde.webp", "ratio_etdp_mivau": "assets/img/ratio_etdp_mivau.webp", "rioja_ipv_tasado_dispersion": "assets/img/rioja_ipv_tasado_dispersion.webp", "rioja_precios_desfases": "assets/img/rioja_precios_desfases.webp", "rioja_precios_tasas": "assets/img/rioja_precios_tasas.webp", "robustez_acuerdo_metodos": "assets/img/robustez_acuerdo_metodos.webp", "robustez_atipicas_consenso": "assets/img/robustez_atipicas_consenso.webp", "robustez_atipicas_mapas": "assets/img/robustez_atipicas_mapas.webp", "robustez_gmm": "assets/img/robustez_gmm.webp", "robustez_jerarquicos": "assets/img/robustez_jerarquicos.webp", "robustez_kmedias_inicio": "assets/img/robustez_kmedias_inicio.webp", "robustez_lisa_conteos": "assets/img/robustez_lisa_conteos.webp", "robustez_lisa_nucleos": "assets/img/robustez_lisa_nucleos.webp", "robustez_lof": "assets/img/robustez_lof.webp", "robustez_mahalanobis": "assets/img/robustez_mahalanobis.webp", "robustez_mapas_metodos": "assets/img/robustez_mapas_metodos.webp", "serpavi_distribucion_espana": "assets/img/serpavi_distribucion_espana.webp", "serpavi_logrono": "assets/img/serpavi_logrono.webp", "serpavi_secciones_logrono": "assets/img/serpavi_secciones_logrono.webp", "vut_municipios_rioja": "assets/img/vut_municipios_rioja.webp", "worldcover_logrono": "assets/img/worldcover_logrono.webp"};
/* ===================================================================== utilidades */
const ES = d3.formatLocale({decimal: ",", thousands: ".", grouping: [3], currency: ["", " €"]});
const MOV_REDUCIDO = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const NBSP = " ";

function num(v, dec = 0) {
  if (v === null || v === undefined || Number.isNaN(v)) return "s. d.";
  return ES.format(`,.${dec}f`)(v);
}
function pct(v, dec = 1) { return v === null || v === undefined ? "s. d." : num(v, dec) + NBSP + "%"; }
function eur(v, dec = 0) { return v === null || v === undefined ? "s. d." : num(v, dec) + NBSP + "€"; }
function anio(v) { return v === null || v === undefined ? "s. d." : String(Math.round(v)); }
function signo(v, dec = 1) { return (v > 0 ? "+" : v < 0 ? "−" : "") + num(Math.abs(v), dec); }

function el(tag, attrs = {}, ...hijos) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === "class") e.className = v;
    else if (k === "text") e.textContent = v;
    else if (k === "html") e.innerHTML = v;            // solo con textos propios del panel
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k === "style" && typeof v === "object") Object.assign(e.style, v);
    else e.setAttribute(k, v === true ? "" : v);
  }
  for (const h of hijos.flat()) if (h !== null && h !== undefined && h !== false) e.append(h instanceof Node ? h : document.createTextNode(h));
  return e;
}
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

function parseT(t) {
  t = String(t);
  let m;
  if ((m = t.match(/^(\d{4})-T(\d)$/))) return new Date(+m[1], (+m[2] - 1) * 3, 1);
  if ((m = t.match(/^(\d{4})-(\d{2})$/))) return new Date(+m[1], +m[2] - 1, 1);
  if ((m = t.match(/^(\d{4})M(\d{2})$/))) return new Date(+m[1], +m[2] - 1, 1);
  if ((m = t.match(/^(\d{4})$/))) return new Date(+m[1], 0, 1);
  return new Date(t);
}
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
function etiquetaT(d, tipo) {
  if (tipo === "t") return `${Math.floor(d.getMonth() / 3) + 1}.º trimestre de ${d.getFullYear()}`;
  if (tipo === "m") return `${MESES[d.getMonth()]} de ${d.getFullYear()}`;
  return String(d.getFullYear());
}

/* tooltip único */
const TIP = $("#tip");
function tipMostrar(evento, contenido) {
  TIP.replaceChildren(contenido);
  TIP.classList.add("ver");
  tipMover(evento);
}
function tipMover(evento) {
  const pad = 14, w = TIP.offsetWidth, h = TIP.offsetHeight;
  let x = evento.clientX + pad, y = evento.clientY + pad;
  if (x + w > window.innerWidth - 8) x = evento.clientX - w - pad;
  if (y + h > window.innerHeight - 8) y = evento.clientY - h - pad;
  TIP.style.left = Math.max(8, x) + "px";
  TIP.style.top = Math.max(8, y) + "px";
}
function tipOcultar() { TIP.classList.remove("ver"); }
function tipFila(clave, valor, color, linea = true) {
  return el("div", {class: "fila"}, el("span", {class: "k"}, color ? el("i", {style: {background: color, height: linea ? "3px" : "10px", width: linea ? "12px" : "10px"}}) : null, clave), el("b", {text: valor}));
}

function alRedimensionar(nodo, fn) {
  let ancho = 0, t = null;
  const ro = new ResizeObserver(ent => {
    const w = Math.round(ent[0].contentRect.width);
    if (w && Math.abs(w - ancho) > 4) {
      ancho = w;
      clearTimeout(t);
      t = setTimeout(() => fn(w), 60);
    }
  });
  ro.observe(nodo);
}

/* cabecera común de un gráfico */
function marcoGrafico(cont, {titulo, sub, fuente, leyenda}) {
  cont.replaceChildren();
  if (titulo) cont.append(el("p", {class: "titulo-g", text: titulo}));
  if (sub) cont.append(el("p", {class: "sub", text: sub}));
  if (leyenda && leyenda.length > 1) {
    cont.append(el("div", {class: "leyenda"}, leyenda.map(s => el("span", {class: "it"},
      el("i", {class: s.tipo === "caja" ? "caja" : "linea", style: {background: s.color}}), s.nombre))));
  }
  const lienzo = el("div", {class: "lienzo"});
  cont.append(lienzo);
  if (fuente) cont.append(el("p", {class: "fuente", text: "Fuente: " + fuente}));
  return lienzo;
}

/* ===================================================================== gráfico de líneas */
function lineas(cont, op) {
  const series = op.series.filter(s => s.datos && s.datos.length);
  const tipoX = op.tipoX || "t";
  const fmt = op.fmt || (v => num(v, 1));
  const datos = series.map(s => ({...s, puntos: s.datos.filter(d => d[1] !== null && d[1] !== undefined)
    .map(d => ({x: parseT(d[0]), y: +d[1]})).filter(p => !op.desde || p.x >= op.desde)}));
  const fin = d3.max(datos.flatMap(s => s.puntos), p => p.x);
  const sub = fin ? `${op.sub ? op.sub + ". " : ""}Último dato: ${etiquetaT(fin, tipoX)}` : op.sub;
  const lienzo = marcoGrafico(cont, {titulo: op.titulo, sub, fuente: op.fuente,
    leyenda: series.map(s => ({nombre: s.nombre, color: s.color}))});
  function dibuja(ancho) {
    lienzo.replaceChildren();
    const alto = op.alto || 250;
    const m = {t: 10, r: op.etqFin === false ? 14 : 64, b: 26, l: op.margenIzq || 44};
    const svg = d3.select(lienzo).append("svg").attr("viewBox", `0 0 ${ancho} ${alto}`).attr("role", "img")
      .attr("aria-label", op.titulo || "Gráfico de líneas");
    const todos = datos.flatMap(s => s.puntos);
    if (!todos.length) { svg.append("text").attr("x", 10).attr("y", 30).attr("class", "etq-dato").text("Sin datos para este periodo"); return; }
    const x = d3.scaleTime().domain(d3.extent(todos, p => p.x)).range([m.l, ancho - m.r]);
    let [y0, y1] = d3.extent(todos, p => p.y);
    if (op.ref !== undefined) { y0 = Math.min(y0, op.ref); y1 = Math.max(y1, op.ref); }
    if (op.cero) y0 = Math.min(0, y0);
    const y = d3.scaleLinear().domain([y0, y1]).nice(5).range([alto - m.b, m.t]);
    svg.append("g").attr("class", "rejilla-g").attr("transform", `translate(${m.l},0)`)
      .call(d3.axisLeft(y).ticks(5).tickSize(-(ancho - m.l - m.r)).tickFormat(""));
    svg.append("g").attr("class", "eje").attr("transform", `translate(${m.l},0)`)
      .call(d3.axisLeft(y).ticks(5).tickSize(0).tickPadding(6).tickFormat(op.fmtEje || (v => num(v, Math.abs(y1 - y0) < 6 ? 1 : 0))))
      .call(g => g.select(".domain").remove());
    const ticksX = Math.max(2, Math.floor((ancho - m.l - m.r) / 80));
    svg.append("g").attr("class", "eje").attr("transform", `translate(0,${alto - m.b})`)
      .call(d3.axisBottom(x).ticks(ticksX).tickSizeOuter(0).tickFormat(d3.timeFormat("%Y")));
    if (op.ref !== undefined) svg.append("line").attr("x1", m.l).attr("x2", ancho - m.r).attr("y1", y(op.ref)).attr("y2", y(op.ref))
      .attr("stroke", "#b7bcc3").attr("stroke-width", 1);
    const linea = d3.line().x(p => x(p.x)).y(p => y(p.y)).defined(p => !Number.isNaN(p.y));
    for (const s of datos) {
      svg.append("path").datum(s.puntos).attr("fill", "none").attr("stroke", s.color).attr("stroke-width", s.ancho || 2)
        .attr("stroke-linejoin", "round").attr("stroke-linecap", "round").attr("d", linea);
    }
    // etiquetas al final de cada serie, si no se pisan
    if (op.etqFin !== false) {
      const finales = datos.filter(s => s.puntos.length).map(s => ({s, p: s.puntos[s.puntos.length - 1]}));
      const ys = finales.map(f => y(f.p.y)).sort((a, b) => a - b);
      const separadas = ys.every((v, i) => i === 0 || v - ys[i - 1] > 13);
      for (const f of finales) {
        svg.append("circle").attr("cx", x(f.p.x)).attr("cy", y(f.p.y)).attr("r", 4).attr("fill", f.s.color).attr("stroke", "#fff").attr("stroke-width", 2);
        if (separadas) svg.append("text").attr("class", "etq-dato").attr("x", x(f.p.x) + 7).attr("y", y(f.p.y) + 4).text(fmt(f.p.y));
      }
    }
    // retícula y tooltip
    const cruz = svg.append("line").attr("class", "cruz").attr("y1", m.t).attr("y2", alto - m.b).style("opacity", 0);
    const puntos = svg.append("g");
    const fechas = Array.from(new Set(todos.map(p => +p.x))).sort((a, b) => a - b);
    svg.append("rect").attr("x", m.l).attr("y", m.t).attr("width", ancho - m.l - m.r).attr("height", alto - m.t - m.b)
      .attr("fill", "transparent").style("cursor", "crosshair")
      .on("pointermove", ev => {
        const [px] = d3.pointer(ev);
        const f = fechas[Math.min(fechas.length - 1, Math.max(0, d3.bisectCenter(fechas, +x.invert(px))))];
        const fx = x(new Date(f));
        cruz.attr("x1", fx).attr("x2", fx).style("opacity", 1);
        puntos.selectAll("*").remove();
        const caja = el("div", {}, el("div", {class: "tt", text: etiquetaT(new Date(f), tipoX)}));
        for (const s of datos) {
          const p = s.puntos.find(q => +q.x === f);
          if (!p) continue;
          puntos.append("circle").attr("cx", fx).attr("cy", y(p.y)).attr("r", 4).attr("fill", s.color).attr("stroke", "#fff").attr("stroke-width", 2);
          caja.append(tipFila(s.nombre, fmt(p.y), s.color));
        }
        if (op.notaTip) caja.append(el("div", {class: "nota", text: op.notaTip}));
        tipMostrar(ev, caja);
      })
      .on("pointerleave", () => { cruz.style("opacity", 0); puntos.selectAll("*").remove(); tipOcultar(); });
  }
  alRedimensionar(lienzo, dibuja);
}

/* ===================================================================== barras horizontales (clasificación) */
function barrasH(cont, op) {
  const lienzo = marcoGrafico(cont, {titulo: op.titulo, sub: op.sub, fuente: op.fuente, leyenda: op.leyenda});
  const datos = op.datos.filter(d => d.v !== null && d.v !== undefined);
  const fmt = op.fmt || (v => num(v, 1));
  function dibuja(ancho) {
    lienzo.replaceChildren();
    const fila = op.fila || 22, m = {t: 4, r: 58, b: 4, l: op.margenIzq || Math.min(190, ancho * 0.42)};
    const alto = m.t + m.b + datos.length * fila;
    const svg = d3.select(lienzo).append("svg").attr("viewBox", `0 0 ${ancho} ${alto}`).attr("role", "img").attr("aria-label", op.titulo || "Gráfico de barras");
    const min = Math.min(0, d3.min(datos, d => d.v)), max = Math.max(0, d3.max(datos, d => d.v));
    const x = d3.scaleLinear().domain([min, max]).nice().range([m.l, ancho - m.r]);
    const y = d3.scaleBand().domain(datos.map(d => d.k)).range([m.t, alto - m.b]).paddingInner(0.28);
    const grueso = Math.min(16, y.bandwidth());
    svg.append("line").attr("x1", x(0)).attr("x2", x(0)).attr("y1", m.t).attr("y2", alto - m.b).attr("stroke", "#c9cdd2");
    const g = svg.selectAll("g.b").data(datos).join("g").attr("class", "b")
      .attr("transform", d => `translate(0,${y(d.k) + (y.bandwidth() - grueso) / 2})`)
      .style("cursor", op.alPulsar ? "pointer" : "default")
      .attr("tabindex", op.alPulsar ? 0 : null)
      .on("click", (ev, d) => op.alPulsar && op.alPulsar(d.k))
      .on("keydown", (ev, d) => { if (op.alPulsar && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); op.alPulsar(d.k); } })
      .on("pointermove", (ev, d) => tipMostrar(ev, el("div", {}, el("div", {class: "tt", text: d.etq}), el("div", {class: "fila"}, el("b", {text: fmt(d.v)})), d.nota ? el("div", {class: "nota", text: d.nota}) : null)))
      .on("pointerleave", tipOcultar);
    g.append("rect").attr("x", m.l - 6).attr("y", -3).attr("width", ancho - m.l + 6).attr("height", grueso + 6).attr("fill", "transparent");
    g.append("path").attr("d", d => {
      const x0 = x(Math.min(0, d.v)), x1 = x(Math.max(0, d.v)), w = Math.max(1, x1 - x0), r = Math.min(4, w / 2, grueso / 2);
      return d.v >= 0
        ? `M${x0},0h${w - r}a${r},${r} 0 0 1 ${r},${r}v${grueso - 2 * r}a${r},${r} 0 0 1 -${r},${r}h-${w - r}z`
        : `M${x1},0h-${w - r}a${r},${r} 0 0 0 -${r},${r}v${grueso - 2 * r}a${r},${r} 0 0 0 ${r},${r}h${w - r}z`;
    }).attr("fill", d => d.color || (op.destacar && op.destacar.has(d.k) ? "#9e1b32" : op.destacar ? "#c9cdd2" : "#9e1b32"));
    g.append("text").attr("class", "etq-dato").attr("x", m.l - 8).attr("y", grueso / 2 + 4).attr("text-anchor", "end")
      .style("font-weight", d => op.destacar && op.destacar.has(d.k) ? 700 : 400).style("fill", "#1d2127")
      .text(d => d.etq.length > 30 && ancho < 520 ? d.etq.slice(0, 28) + "…" : d.etq);
    g.append("text").attr("class", "etq-dato").attr("x", d => x(d.v) + (d.v >= 0 ? 5 : -5)).attr("y", grueso / 2 + 4)
      .attr("text-anchor", d => d.v >= 0 ? "start" : "end").text(d => fmt(d.v));
  }
  alRedimensionar(lienzo, dibuja);
}

/* ===================================================================== dispersión */
function dispersion(cont, op) {
  const lienzo = marcoGrafico(cont, {titulo: op.titulo, sub: op.sub, fuente: op.fuente, leyenda: op.leyenda});
  let resaltar = op.resaltar || (() => false);
  let dibujaActual = null;
  function dibuja(ancho) {
    lienzo.replaceChildren();
    const alto = op.alto || Math.min(340, Math.max(250, ancho * 0.7));
    const m = {t: 12, r: 14, b: 40, l: 52};
    const svg = d3.select(lienzo).append("svg").attr("viewBox", `0 0 ${ancho} ${alto}`).attr("role", "img").attr("aria-label", op.titulo || "Gráfico de dispersión");
    const P = op.puntos;
    const x = d3.scaleLinear().domain(op.dominioX || d3.extent(P, p => p.x)).nice().range([m.l, ancho - m.r]);
    const y = d3.scaleLinear().domain(op.dominioY || d3.extent(P, p => p.y)).nice().range([alto - m.b, m.t]);
    svg.append("g").attr("class", "rejilla-g").attr("transform", `translate(${m.l},0)`).call(d3.axisLeft(y).ticks(5).tickSize(-(ancho - m.l - m.r)).tickFormat(""));
    svg.append("g").attr("class", "eje").attr("transform", `translate(${m.l},0)`).call(d3.axisLeft(y).ticks(5).tickSize(0).tickPadding(6).tickFormat(op.fmtEjeY || (v => num(v, 1)))).call(g => g.select(".domain").remove());
    svg.append("g").attr("class", "eje").attr("transform", `translate(0,${alto - m.b})`).call(d3.axisBottom(x).ticks(Math.max(3, Math.floor(ancho / 90))).tickSizeOuter(0).tickFormat(op.fmtEjeX || (v => num(v, 1))));
    svg.append("text").attr("class", "etq-dato").attr("x", ancho - m.r).attr("y", alto - 6).attr("text-anchor", "end").text(op.etqX);
    svg.append("text").attr("class", "etq-dato").attr("x", m.l).attr("y", m.t - 2).attr("text-anchor", "start").attr("dy", "-0.2em").text("");
    svg.append("text").attr("class", "etq-dato").attr("transform", `translate(12,${m.t}) rotate(-90)`).attr("text-anchor", "end").text(op.etqY);
    if (op.ceros) {
      svg.append("line").attr("x1", x(0)).attr("x2", x(0)).attr("y1", m.t).attr("y2", alto - m.b).attr("stroke", "#c9cdd2");
      svg.append("line").attr("x1", m.l).attr("x2", ancho - m.r).attr("y1", y(0)).attr("y2", y(0)).attr("stroke", "#c9cdd2");
    }
    if (op.recta) {
      const [a, b] = op.recta;   // y = a + b x
      const [xa, xb] = x.domain();
      svg.append("line").attr("x1", x(xa)).attr("x2", x(xb)).attr("y1", y(a + b * xa)).attr("y2", y(a + b * xb))
        .attr("stroke", "#1d2127").attr("stroke-width", 1.5).attr("opacity", .7);
    }
    if (op.cuadrantes) for (const c of op.cuadrantes) {
      svg.append("text").attr("class", "etq-dato").attr("x", c.x === "d" ? ancho - m.r - 4 : m.l + 4).attr("y", c.y === "a" ? m.t + 12 : alto - m.b - 6)
        .attr("text-anchor", c.x === "d" ? "end" : "start").text(c.t);
    }
    const capa = svg.append("g");
    function pinta() {
      capa.selectAll("*").remove();
      const orden = P.slice().sort((p, q) => (resaltar(p) ? 1 : 0) - (resaltar(q) ? 1 : 0));
      capa.selectAll("circle").data(orden).join("circle").attr("cx", p => x(p.x)).attr("cy", p => y(p.y))
        .attr("r", p => resaltar(p) ? 7 : 4.5).attr("fill", p => resaltar(p) ? "#d39b00" : (p.color || "#9e1b32"))
        .attr("fill-opacity", p => resaltar(p) ? 1 : .78).attr("stroke", p => resaltar(p) ? "#1d2127" : "#fff").attr("stroke-width", p => resaltar(p) ? 1.5 : 1.2);
    }
    pinta();
    dibujaActual = pinta;
    const del = d3.Delaunay.from(P, p => x(p.x), p => y(p.y));
    svg.append("rect").attr("x", m.l).attr("y", m.t).attr("width", ancho - m.l - m.r).attr("height", alto - m.t - m.b).attr("fill", "transparent")
      .style("cursor", op.alPulsar ? "pointer" : "default")
      .on("pointermove", ev => {
        const [px, py] = d3.pointer(ev);
        const i = del.find(px, py);
        const p = P[i];
        if (Math.hypot(x(p.x) - px, y(p.y) - py) > 28) { tipOcultar(); return; }
        tipMostrar(ev, op.tip(p));
      })
      .on("pointerleave", tipOcultar)
      .on("click", ev => {
        if (!op.alPulsar) return;
        const [px, py] = d3.pointer(ev);
        const p = P[del.find(px, py)];
        if (Math.hypot(x(p.x) - px, y(p.y) - py) <= 28) op.alPulsar(p);
      });
  }
  alRedimensionar(lienzo, dibuja);
  return {refrescar(fn) { if (fn) resaltar = fn; if (dibujaActual) dibujaActual(); }};
}

/* ===================================================================== tabla ordenable */
function tablaOrdenable(cont, {columnas, filas, alPulsar, marcada, orden}) {
  let ordenCol = orden ? orden.col : null, ordenAsc = orden ? orden.asc : true;
  const tabla = el("table", {class: "datos"});
  const thead = el("thead"), tbody = el("tbody");
  tabla.append(thead, tbody);
  cont.replaceChildren(tabla);
  function cabecera() {
    const tr = el("tr");
    for (const c of columnas) {
      const th = el("th", {class: c.n ? "n" : null, scope: "col", "aria-sort": ordenCol === c.k ? (ordenAsc ? "ascending" : "descending") : null});
      th.append(el("button", {text: c.t, title: c.ayuda || null, onclick: () => { if (ordenCol === c.k) ordenAsc = !ordenAsc; else { ordenCol = c.k; ordenAsc = !c.n; } pinta(); }}));
      tr.append(th);
    }
    thead.replaceChildren(tr);
  }
  function pinta() {
    cabecera();
    let f = filas.slice();
    if (ordenCol) {
      const c = columnas.find(c => c.k === ordenCol);
      const val = c.orden || (r => r[c.k]);
      f.sort((a, b) => {
        const va = val(a), vb = val(b);
        if (va === null || va === undefined) return 1;
        if (vb === null || vb === undefined) return -1;
        return (typeof va === "string" ? va.localeCompare(vb, "es") : va - vb) * (ordenAsc ? 1 : -1);
      });
    }
    tbody.replaceChildren(...f.map(r => {
      const tr = el("tr", {class: marcada && marcada(r) ? "marcada" : null, tabindex: alPulsar ? 0 : null});
      if (alPulsar) {
        tr.addEventListener("click", () => alPulsar(r));
        tr.addEventListener("keydown", ev => { if (ev.key === "Enter") alPulsar(r); });
      }
      for (const c of columnas) {
        const td = el("td", {class: c.n ? "n" : null});
        const v = c.f ? c.f(r) : r[c.k];
        if (v instanceof Node) td.append(v); else td.textContent = v === null || v === undefined ? "" : v;
        tr.append(td);
      }
      return tr;
    }));
  }
  pinta();
  return {pinta, setFilas(n) { filas = n; pinta(); }};
}

/* ===================================================================== galería de figuras */
function galeria(cont) {
  const claves = cont.dataset.figs.split(",").map(s => s.trim()).filter(k => IMG[k] && FIGS[k]);
  cont.replaceChildren(...claves.map(k => {
    const [t, , f] = FIGS[k];
    const b = el("button", {class: "min", "aria-label": "Ampliar: " + t, onclick: () => abrirVisor(k)},
      el("img", {src: IMG[k], alt: t, loading: "lazy"}));
    return el("figure", {}, b, el("figcaption", {}, t, el("small", {text: "Fuente: " + f})));
  }));
}
function abrirVisor(k) {
  const [t, p, f] = FIGS[k];
  $("#visor-t").textContent = t;
  $("#visor-img").src = IMG[k];
  $("#visor-img").alt = t;
  $("#visor-p").textContent = p;
  $("#visor-f").textContent = "Fuente: " + f;
  $("#visor").showModal();
}
$("#visor-cerrar").addEventListener("click", () => $("#visor").close());
$("#visor").addEventListener("click", ev => { if (ev.target.id === "visor") $("#visor").close(); });

/* ===================================================================== columnas agrupadas */
function columnas(cont, op) {
  const lienzo = marcoGrafico(cont, {titulo: op.titulo, sub: op.sub, fuente: op.fuente, leyenda: op.series.map(s => ({nombre: s.nombre, color: s.color, tipo: "caja"}))});
  const fmt = op.fmt || (v => num(v, 0));
  function dibuja(ancho) {
    lienzo.replaceChildren();
    const alto = op.alto || 240, m = {t: 10, r: 8, b: 26, l: 44};
    const cats = op.categorias;
    const svg = d3.select(lienzo).append("svg").attr("viewBox", `0 0 ${ancho} ${alto}`).attr("role", "img").attr("aria-label", op.titulo || "Gráfico de columnas");
    const x0 = d3.scaleBand().domain(cats).range([m.l, ancho - m.r]).paddingInner(0.22).paddingOuter(0.05);
    const x1 = d3.scaleBand().domain(op.series.map(s => s.nombre)).range([0, x0.bandwidth()]).padding(0.08);
    const max = d3.max(op.series.flatMap(s => s.valores.filter(v => v !== null))) || 5;
    const y = d3.scaleLinear().domain([0, max]).nice(5).range([alto - m.b, m.t]);
    svg.append("g").attr("class", "rejilla-g").attr("transform", `translate(${m.l},0)`).call(d3.axisLeft(y).ticks(5).tickSize(-(ancho - m.l - m.r)).tickFormat(""));
    svg.append("g").attr("class", "eje").attr("transform", `translate(${m.l},0)`).call(d3.axisLeft(y).ticks(5).tickSize(0).tickPadding(6).tickFormat(op.fmtEje || (v => num(v, max < 5 ? 1 : 0)))).call(g => g.select(".domain").remove());
    const paso = Math.ceil(cats.length / Math.max(2, Math.floor((ancho - m.l) / 46)));
    svg.append("g").attr("class", "eje").attr("transform", `translate(0,${alto - m.b})`).call(d3.axisBottom(x0).tickSizeOuter(0).tickValues(cats.filter((c, i) => i % paso === 0)));
    const w = Math.min(24, x1.bandwidth());
    op.series.forEach(s => {
      svg.append("g").selectAll("path").data(cats.map((c, i) => ({c, v: s.valores[i]})).filter(d => d.v !== null)).join("path")
        .attr("d", d => {
          const xx = x0(d.c) + x1(s.nombre) + (x1.bandwidth() - w) / 2, yy = y(d.v), h = y(0) - yy, r = Math.min(3, w / 2, h);
          return `M${xx},${y(0)}v-${h - r}a${r},${r} 0 0 1 ${r},-${r}h${w - 2 * r}a${r},${r} 0 0 1 ${r},${r}v${h - r}z`;
        }).attr("fill", s.color)
        .on("pointermove", (ev, d) => tipMostrar(ev, el("div", {}, el("div", {class: "tt", text: d.c}), tipFila(s.nombre, fmt(d.v), s.color, false))))
        .on("pointerleave", tipOcultar);
    });
  }
  alRedimensionar(lienzo, dibuja);
}

/* ===================================================================== datos de Logroño */
const SECC = DATOS.secciones.features;
const BARR = DATOS.barrios.features;
const DIST = DATOS.distritos.features;
const POR_NUM = new Map(SECC.map(f => [f.properties.num, f]));
const POR_BARRIO = new Map(BARR.map(f => [f.properties.id, f]));
const POR_DIST = new Map(DIST.map(f => [f.properties.id, f]));
const CIUDAD = DATOS.ciudad;
/* núcleo urbano: todas las secciones salvo las cinco grandes de la periferia (más de 400 ha) */
const NUCLEO = {type: "FeatureCollection", features: SECC.filter(f => f.properties.area_ha < 400)};

const RAMPAS = {
  rojo: ["#fbe9ec", "#f0b7c1", "#d9687c", "#9e1b32", "#5c1020"],
  verde: ["#e1f2ec", "#a6d8c7", "#58b096", "#127a63", "#0b4c3e"],
  ebro: ["#fdf3d3", "#f6dc8c", "#e7b93c", "#c48a0a", "#875900"],
};
const LISA = {1: ["Alto rodeado de alto", "#9e1b32"], 4: ["Alto rodeado de bajo", "#d9687c"], 3: ["Bajo rodeado de bajo", "#127a63"],
  2: ["Bajo rodeado de alto", "#58b096"], 0: ["Sin agrupación significativa", "#e6e8eb"]};
const PERFIL = {1: ["Ciudad compacta", "#9e1b32"], 3: ["Ensanches recientes", "#127a63"], 2: ["Edificios pequeños: casco antiguo y periferia", "#d39b00"]};

/* fecha de descarga de las capas del Catastro y de OpenStreetMap */
const FECHA_GEO = "octubre de 2026";
const ANIO_GEO = "2026";
const F_ADRH = "INE, Atlas de Distribución de Renta de los Hogares (2023)";
const F_SERP = "MIVAU, SERPAVI (2023)";
const F_CAT = `elaboración propia a partir de la Dirección General del Catastro (datos obtenidos en ${FECHA_GEO})`;
const F_OSM = `elaboración propia con © colaboradores de OpenStreetMap y Dirección General del Catastro (datos obtenidos en ${FECHA_GEO})`;
const F_WC = `elaboración propia con ESA WorldCover 2021 y Dirección General del Catastro (${FECHA_GEO})`;

/* indicadores por sección: clave, nombre, unidad (función de formato), rampa, fuente, ayuda, ponderación al agregar */
const IND = {
  renta_uc: {n: "Renta media por unidad de consumo", c: "Renta por unidad de consumo", f: v => eur(v), r: "rojo", fu: F_ADRH,
    a: "Renta neta anual por persona equivalente: tiene en cuenta el tamaño del hogar.", p: "población"},
  renta_hogar: {n: "Renta neta media por hogar", c: "Renta por hogar", f: v => eur(v), r: "rojo", fu: F_ADRH, a: "Renta neta anual del hogar.", p: "hogares"},
  renta_relativa: {n: "Renta respecto a la media de la ciudad", c: "Renta (Logroño = 100)", f: v => num(v, 0), r: "div", fu: "elaboración propia a partir de " + F_ADRH,
    a: "100 es la renta media de Logroño; 120, un 20 % más.", p: "población"},
  alquiler_m2: {n: "Alquiler mediano", c: "Alquiler (€/m² al mes)", f: v => num(v, 2) + NBSP + "€/m²", r: "rojo", fu: F_SERP,
    a: "Alquiler mensual por metro cuadrado de los pisos que deja por debajo a la mitad de los contratos declarados.", p: "media de las medianas, por viviendas"},
  gini: {n: "Índice de Gini dentro de la sección", c: "Gini dentro de la sección", f: v => num(v, 1), r: "rojo", fu: F_ADRH,
    a: "Desigualdad de renta entre las personas de la sección: 0 si todas tienen lo mismo, 100 si una lo tiene todo.", p: "población (media de las secciones)"},
  p80p20: {n: "Cociente P80/P20", c: "Cociente P80/P20", f: v => num(v, 2), r: "rojo", fu: F_ADRH,
    a: "Cuántas veces la renta del percentil 80 supera a la del percentil 20 dentro de la sección.", p: "población (media de las secciones)"},
  poblacion: {n: "Población", c: "Población", f: v => num(v, 0) + " hab.", r: "rojo", fu: F_ADRH, a: "Personas residentes.", p: "suma", suma: true},
  edad_media: {n: "Edad media", c: "Edad media", f: v => num(v, 1) + " años", r: "rojo", fu: F_ADRH, a: "Edad media de los residentes.", p: "población"},
  pct_65: {n: "Población de 65 y más años", c: "65 y más años", f: v => pct(v), r: "rojo", fu: F_ADRH, a: "Porcentaje de residentes con 65 años o más.", p: "población"},
  pct_menores: {n: "Población menor de 18 años", c: "Menores de 18", f: v => pct(v), r: "rojo", fu: F_ADRH, a: "Porcentaje de residentes menores de 18 años.", p: "población"},
  pct_extranjera: {n: "Población extranjera", c: "Población extranjera", f: v => pct(v), r: "rojo", fu: F_ADRH, a: "Porcentaje de residentes con nacionalidad extranjera.", p: "población"},
  tam_hogar: {n: "Tamaño medio del hogar", c: "Tamaño del hogar", f: v => num(v, 2) + " personas", r: "rojo", fu: F_ADRH, a: "Personas por hogar.", p: "población / hogares"},
  pct_unipersonal: {n: "Hogares de una persona", c: "Hogares unipersonales", f: v => pct(v), r: "rojo", fu: F_ADRH, a: "Porcentaje de hogares con una sola persona.", p: "hogares"},
  viviendas_cat: {n: "Viviendas", c: "Viviendas (Catastro)", f: v => num(v, 0), r: "ebro", fu: F_CAT, a: "Viviendas en edificios residenciales según el Catastro.", p: "suma", suma: true},
  anio_medio: {n: "Año medio de construcción", c: "Año de construcción", f: v => anio(v), r: "ebro", fu: F_CAT, a: "Media del año de construcción de las viviendas.", p: "viviendas"},
  pct_antes_1980: {n: "Viviendas anteriores a 1980", c: "Anteriores a 1980", f: v => pct(v), r: "ebro", fu: F_CAT, a: "Construidas antes de la primera norma de aislamiento térmico (NBE-CT-79).", p: "viviendas"},
  viv_por_edificio: {n: "Viviendas por edificio", c: "Viviendas por edificio", f: v => num(v, 1), r: "ebro", fu: F_CAT, a: "Distingue los bloques de las casas unifamiliares.", p: "viviendas"},
  densidad_300: {n: "Viviendas por hectárea en 300 m", c: "Densidad", f: v => num(v, 0) + " viv./ha", r: "ebro", fu: F_CAT, a: "Viviendas en un círculo de 300 m (unos cuatro minutos a pie) alrededor de cada edificio.", p: "viviendas"},
  pct_no_principal: {n: "Viviendas no principales (aprox.)", c: "No principales (aprox.)", f: v => pct(v), r: "ebro", fu: "elaboración propia a partir de INE (ADRH) y Dirección General del Catastro",
    a: "1 menos hogares entre viviendas: vacías, segundas residencias o pisos turísticos. Es una aproximación gruesa.", p: "hogares / viviendas"},
  arbolado_300: {n: "Superficie arbolada en 300 m", c: "Arbolado en 300 m", f: v => pct(v), r: "verde", fu: F_WC, a: "Cubierta arbórea vista desde satélite en un círculo de 300 m. El satélite apenas ve los árboles de las calles: el arbolado real es mayor. La regla 3-30-300 propone un 30 %.", p: "viviendas"},
  d_basicos: {n: "Distancia media a los servicios básicos", c: "Distancia a servicios básicos", f: v => num(v, 0) + " m", r: "ebro", fu: F_OSM,
    a: "Media de las distancias a pie al supermercado, centro de salud, colegio y farmacia más cercanos. Más oscuro, más lejos.", p: "viviendas"},
  servicios_500m: {n: "Servicios básicos a menos de 500 m", c: "Servicios a < 500 m (de 4)", f: v => num(v, 1) + " de 4", r: "ebro", fu: F_OSM, a: "Cuántos de los cuatro servicios básicos quedan a menos de 500 m a pie, un umbral más exigente que el de la ciudad de los 15 minutos.", p: "viviendas"},
  d_centro_salud: {n: "Distancia al centro de salud", c: "Centro de salud", f: v => num(v, 0) + " m", r: "ebro", fu: F_OSM, a: "Distancia a pie por la red de calles. Más oscuro, más lejos.", p: "viviendas"},
  d_supermercado: {n: "Distancia al supermercado", c: "Supermercado", f: v => num(v, 0) + " m", r: "ebro", fu: F_OSM, a: "Distancia a pie por la red de calles. Más oscuro, más lejos.", p: "viviendas"},
  d_colegio: {n: "Distancia al colegio", c: "Colegio", f: v => num(v, 0) + " m", r: "ebro", fu: F_OSM, a: "Distancia a pie por la red de calles. Más oscuro, más lejos.", p: "viviendas"},
  d_farmacia: {n: "Distancia a la farmacia", c: "Farmacia", f: v => num(v, 0) + " m", r: "ebro", fu: F_OSM, a: "Distancia a pie por la red de calles. Más oscuro, más lejos.", p: "viviendas"},
  d_parada_bus: {n: "Distancia a la parada de autobús", c: "Parada de autobús", f: v => num(v, 0) + " m", r: "ebro", fu: F_OSM, a: "Distancia a pie por la red de calles. Más oscuro, más lejos.", p: "viviendas"},
  d_parque: {n: "Distancia a un parque de 1 ha o más", c: "Parque de 1 ha o más", f: v => num(v, 0) + " m", r: "verde", fu: F_OSM, a: "Distancia a pie al borde del parque más cercano de al menos una hectárea. Más oscuro, más lejos.", p: "viviendas"},
  lisa_r: {n: "Agrupaciones de la renta (LISA)", c: "Agrupaciones de la renta", cat: LISA, fu: "elaboración propia a partir de " + F_ADRH,
    a: "Secciones que forman agrupaciones significativas (p < 0,05) con sus vecinas."},
  lisa_a: {n: "Agrupaciones del alquiler (LISA)", c: "Agrupaciones del alquiler", cat: LISA, fu: "elaboración propia a partir de " + F_SERP,
    a: "Secciones que forman agrupaciones significativas (p < 0,05) con sus vecinas."},
  perfil: {n: "Tipo de barrio según el entorno", c: "Tipo de barrio", cat: PERFIL, fu: "elaboración propia a partir de la Dirección General del Catastro, ESA WorldCover y © colaboradores de OpenStreetMap",
    a: "Grupos de k-medias con densidad, antigüedad, viviendas por edificio, arbolado y distancia a los servicios."},
};

/* fecha de referencia de cada indicador */
for (const def of Object.values(IND)) def.d = def.fu === F_CAT || def.fu === F_OSM ? ANIO_GEO : def.fu === F_WC ? "2021 (satélite)" : "2023";
IND.pct_no_principal.d = `2023 (hogares) y ${ANIO_GEO} (viviendas)`;
IND.perfil.d = "2021 a 2026";
const GRUPO_FECHA = {"2023": "renta, población y alquiler", [ANIO_GEO]: "edificios, servicios y parques", "2021 (satélite)": "arbolado", "2021 a 2026": "tipo de barrio", [IND.pct_no_principal.d]: "viviendas no principales"};

/* distribución de cada indicador entre las 109 secciones */
const DISTRIB = {};
for (const k of Object.keys(IND)) {
  if (IND[k].cat) continue;
  DISTRIB[k] = SECC.map(f => f.properties[k]).filter(v => v !== null && v !== undefined).sort((a, b) => a - b);
}
function percentil(k, v) {
  const d = DISTRIB[k];
  if (!d || v === null || v === undefined) return null;
  return 100 * d.filter(x => x < v).length / d.length;
}

/* clasificación de colores de cada indicador (quintiles de las secciones, como en el trabajo) */
const ESCALAS = {};
function escala(k) {
  if (ESCALAS[k]) return ESCALAS[k];
  const def = IND[k];
  let e;
  if (def.cat) {
    const claves = Object.keys(def.cat).map(Number);
    e = {tipo: "cat", color: v => (def.cat[v] || ["", "#e6e8eb"])[1],
      clases: claves.map(c => ({color: def.cat[c][1], etq: def.cat[c][0], prueba: v => v === c}))};
  } else if (def.r === "div") {
    const cortes = [70, 80, 90, 100, 110, 120, 140, 160];
    const cols = ["#0b4c3e", "#127a63", "#58b096", "#a6d8c7", "#fbe9ec", "#f0b7c1", "#d9687c", "#9e1b32", "#5c1020"];
    const t = d3.scaleThreshold().domain(cortes).range(cols);
    const lim = [DISTRIB[k][0], ...cortes, DISTRIB[k][DISTRIB[k].length - 1]];
    e = {tipo: "div", color: v => v === null || v === undefined ? "#e6e8eb" : t(v),
      clases: cols.map((c, i) => ({color: c, etq: i === 0 ? `menos de ${lim[1]}` : i === cols.length - 1 ? `${lim[i]} o más` : `${lim[i]} a ${lim[i + 1]}`,
        prueba: v => t(v) === c}))};
  } else {
    const valores = DISTRIB[k];
    let cortes = [0.2, 0.4, 0.6, 0.8].map(q => d3.quantileSorted(valores, q));
    cortes = cortes.filter((c, i) => i === 0 || c > cortes[i - 1] + 1e-9);
    const cols = RAMPAS[def.r].slice(5 - (cortes.length + 1));
    const t = d3.scaleThreshold().domain(cortes).range(cols);
    const lim = [valores[0], ...cortes, valores[valores.length - 1]];
    const fc = v => def.f(v).replace(/ (hab\.|personas|años|viv\.\/ha|de 4|€\/m²)$/, "").replace(NBSP + "€/m²", "");
    e = {tipo: "cuantil", color: v => v === null || v === undefined ? "#e6e8eb" : t(v),
      clases: cols.map((c, i) => ({color: c, etq: `${fc(lim[i])} a ${fc(lim[i + 1])}`, prueba: v => v !== null && t(v) === c}))};
  }
  ESCALAS[k] = e;
  return e;
}

/* ===================================================================== selección compartida */
const ESTADO = {sel: null, hoja: "inicio"};
const OYENTES = [];
function alSeleccionar(fn) { OYENTES.push(fn); }
function seleccionar(sel) {
  if (sel && ESTADO.sel && sel.tipo === ESTADO.sel.tipo && sel.id === ESTADO.sel.id) return;
  ESTADO.sel = sel;
  const chip = $("#chip-sel");
  chip.classList.toggle("activo", !!sel);
  $("#chip-texto").textContent = sel ? nombreSel(sel) : "";
  actualizaHash();
  for (const fn of OYENTES) fn(sel);
}
$("#chip-quitar").addEventListener("click", () => seleccionar(null));

function unidadDe(sel) {
  if (!sel) return null;
  return sel.tipo === "s" ? POR_NUM.get(sel.id) : sel.tipo === "b" ? POR_BARRIO.get(sel.id) : POR_DIST.get(sel.id);
}
function miembros(sel) {
  if (!sel) return [];
  if (sel.tipo === "s") return [sel.id];
  return unidadDe(sel).properties.nums;
}
function nombreSel(sel) {
  const u = unidadDe(sel);
  if (!u) return "";
  const p = u.properties;
  if (sel.tipo === "s") return `Sección ${p.num} (${p.sec}), ${p.zona}`;
  if (sel.tipo === "b") return `Barrio ${p.nombre}`;
  return p.nombre;
}
function padre(num, nivel) {
  const p = POR_NUM.get(num).properties;
  return nivel === "b" ? p.barrio : p.dis;
}

/* ===================================================================== mapa interactivo */
let ID_MAPA = 0;
class Mapa {
  constructor(cont, op) {
    this.op = Object.assign({niveles: true, alto: 0.74, indicadores: ["renta_uc"]}, op);
    this.ind = this.op.ind || this.op.indicadores[0];
    this.nivel = "s";
    this.id = ++ID_MAPA;
    this.cont = cont;
    this.claseResaltada = null;
    this.construye();
    alSeleccionar(() => { if (this.svg) { this.pinta(); this.encuadra(true); } });
    alRedimensionar(this.caja, w => this.dibuja(w));
  }
  get nivelEfectivo() { return IND[this.ind].cat ? "s" : this.nivel; }
  construye() {
    const op = this.op;
    this.cont.replaceChildren();
    const ctl = el("div", {class: "controles"});
    if (op.indicadores.length > 1) {
      const idSel = `ind-${this.id}`;
      const s = el("select", {class: "sel", id: idSel, onchange: e => { this.ind = e.target.value; this.claseResaltada = null; this.pinta(); this.leyenda(); this.alCambiarInd && this.alCambiarInd(this.ind); }});
      for (const k of op.indicadores) s.append(el("option", {value: k, text: `${IND[k].n} · ${IND[k].d}`, selected: k === this.ind || null}));
      ctl.append(el("label", {for: idSel, text: "Indicador"}), s);
      this.selInd = s;
    }
    if (op.niveles) {
      this.seg = el("div", {class: "segmentado", role: "group", "aria-label": "Escala del mapa"});
      for (const [n, t] of [["s", "Sección"], ["b", "Barrio"], ["d", "Distrito"]]) {
        this.seg.append(el("button", {"data-n": n, "aria-pressed": n === this.nivel ? "true" : "false", text: t,
          onclick: () => { this.nivel = n; this.actualizaSeg(); this.pinta(); this.encuadra(true); }}));
      }
      ctl.append(el("span", {class: "recuento", text: "Ver por"}), this.seg);
    }
    if (ctl.children.length) this.cont.append(ctl);
    this.caja = el("div", {class: "mapa"});
    this.migas = el("nav", {class: "migas", "aria-label": "Ruta de la selección"});
    const zoom = el("div", {class: "zoom"},
      el("button", {"aria-label": "Acercar", text: "+", onclick: () => this.svg.transition().duration(300).call(this.zoom.scaleBy, 1.6)}),
      el("button", {"aria-label": "Alejar", text: "−", onclick: () => this.svg.transition().duration(300).call(this.zoom.scaleBy, 1 / 1.6)}),
      el("button", {"aria-label": "Ver la ciudad", title: "Ver la ciudad", text: "⌂", onclick: () => { this.svg.transition().duration(500).call(this.zoom.transform, this.vistaCiudad()); }}),
      el("button", {"aria-label": "Ver todo el término municipal", title: "Ver todo el término municipal", text: "⤢", onclick: () => this.encuadra(true, true)}));
    this.caja.append(this.migas, zoom,
      el("div", {class: "atrib", text: "Secciones: INE. Río: © colaboradores de OpenStreetMap"}),
      el("div", {class: "ayuda", text: this.op.compacto ? "Pulsa una sección" : "Pulsa para seleccionar; rueda o pellizco para acercar"}));
    this.cont.append(this.caja);
    this.cajaLeyenda = el("div", {class: "leyenda-mapa", "aria-label": "Leyenda del mapa"});
    this.notaLeyenda = el("p", {class: "nota-mapa"});
    this.cont.append(this.cajaLeyenda, this.notaLeyenda);
    this.actualizaSeg();
    this.leyenda();
  }
  actualizaSeg() {
    if (!this.seg) return;
    const cat = !!IND[this.ind].cat;
    for (const b of this.seg.children) {
      b.setAttribute("aria-pressed", b.dataset.n === this.nivelEfectivo ? "true" : "false");
      b.disabled = cat && b.dataset.n !== "s";
    }
  }
  setIndicador(k) {
    this.ind = k;
    if (this.selInd) this.selInd.value = k;
    this.pinta(); this.leyenda();
  }
  dibuja(ancho) {
    const alto = Math.round(ancho * this.op.alto);
    if (this.svg) this.svg.remove();
    const svg = d3.select(this.caja).insert("svg", ":first-child").attr("viewBox", `0 0 ${ancho} ${alto}`)
      .attr("role", "img").attr("aria-label", "Mapa de Logroño por secciones censales");
    this.svg = svg; this.ancho = ancho; this.alto = alto;
    this.proy = d3.geoMercator().fitExtent([[12, 44], [ancho - 12, alto - 26]], DATOS.secciones);
    this.camino = d3.geoPath(this.proy);
    this.g = svg.append("g");
    this.gBase = this.g.append("g");
    this.gAbierta = this.g.append("g");
    this.gRio = this.g.append("g");
    this.gSel = this.g.append("g");
    this.gEtq = this.g.append("g");
    for (const r of DATOS.rio) this.gRio.append("path").attr("class", "rio").attr("d", this.camino(r));
    this.k = 1;
    this.zoom = d3.zoom().scaleExtent([1, 18]).translateExtent([[-ancho * .3, -alto * .3], [ancho * 1.3, alto * 1.3]])
      .on("zoom", ev => { this.g.attr("transform", ev.transform); this.k = ev.transform.k; this.ajustaEtiquetas(); });
    svg.call(this.zoom).on("dblclick.zoom", null);
    this.pinta();
    this.encuadra(false);
    if (this.op.revelar && !MOV_REDUCIDO && !this.revelado) {
      this.revelado = true;
      const orden = SECC.map(f => f.properties).sort((a, b) => a.renta_uc - b.renta_uc).map(p => p.num);
      const pos = new Map(orden.map((n, i) => [n, i]));
      this.gBase.selectAll("path").attr("opacity", 0).transition().delay(d => 200 + pos.get(d.properties.num) * 11).duration(380).attr("opacity", 1);
    }
  }
  colorUnidad(f) { return escala(this.ind).color(f.properties[this.ind]); }
  pinta() {
    if (!this.svg) return;
    this.actualizaSeg();
    const nivel = this.nivelEfectivo;
    const unidades = nivel === "s" ? SECC : nivel === "b" ? BARR : DIST;
    const sel = ESTADO.sel;
    const miem = new Set(miembros(sel));
    let abierta = null;
    if (nivel !== "s" && sel) abierta = sel.tipo === nivel ? sel.id : sel.tipo === "s" ? padre(sel.id, nivel) : null;
    this.abiertaActual = abierta;
    const clase = this.claseResaltada;
    const atenuar = f => {
      if (clase) return !clase.prueba(f.properties[this.ind]);
      if (nivel === "s" && sel && sel.tipo !== "s") return !miem.has(f.properties.num);
      return false;
    };
    this.gBase.selectAll("path").data(unidades, f => nivel + (f.properties.num || f.properties.id)).join("path")
      .attr("class", f => "unidad" + (atenuar(f) ? " apagada" : ""))
      .attr("d", this.camino).attr("fill", f => this.colorUnidad(f))
      .on("click", (ev, f) => this.pulsa(f, nivel))
      .on("pointermove", (ev, f) => tipMostrar(ev, this.tip(f, nivel)))
      .on("pointerleave", tipOcultar);
    // unidad abierta: se ven sus secciones
    const dentro = abierta ? SECC.filter(f => padre(f.properties.num, nivel) === abierta) : [];
    this.gAbierta.selectAll("path").data(dentro, f => f.properties.num).join("path")
      .attr("class", f => "unidad" + (clase && !clase.prueba(f.properties[this.ind]) ? " apagada" : "")).attr("d", this.camino)
      .attr("fill", f => this.colorUnidad(f))
      .on("click", (ev, f) => this.pulsa(f, "s"))
      .on("pointermove", (ev, f) => tipMostrar(ev, this.tip(f, "s")))
      .on("pointerleave", tipOcultar);
    // contorno de la selección
    this.gSel.selectAll("*").remove();
    const u = unidadDe(sel);
    if (u) {
      this.gSel.append("path").attr("class", "halo-sel").attr("d", this.camino(u));
      this.gSel.append("path").attr("class", "contorno-sel").attr("d", this.camino(u));
    }
    this.etiquetas(nivel, unidades, dentro);
    this.pintaMigas(nivel);
  }
  etiquetas(nivel, unidades, dentro) {
    this.gEtq.selectAll("*").remove();
    const datos = [];
    if (nivel === "b" || nivel === "d") {
      for (const f of unidades) {
        const a = this.camino.area(f);
        const [x, y] = this.camino.centroid(f);
        datos.push({x, y, t: nivel === "d" ? f.properties.nombre.replace("Distrito ", "D") : f.properties.nombre, tipo: "u", area: a, nivel});
      }
    }
    const nums = nivel === "s" ? unidades : dentro;
    for (const f of nums) {
      const [x, y] = this.camino.centroid(f);
      datos.push({x, y, t: String(f.properties.num), tipo: "n", area: this.camino.area(f)});
    }
    this.etqDatos = datos;
    this.gEtq.selectAll("text").data(datos).join("text").attr("class", "etq-mapa").attr("x", d => d.x).attr("y", d => d.y)
      .attr("text-anchor", "middle").attr("dy", "0.35em").text(d => d.t);
    this.ajustaEtiquetas();
  }
  ajustaEtiquetas() {
    if (!this.gEtq) return;
    const k = this.k || 1;
    this.gEtq.selectAll("text")
      .style("font-size", d => (d.tipo === "n" ? 11 : 12) / k + "px")
      .style("stroke-width", 3 / k + "px")
      .style("display", d => d.tipo === "n" ? (d.area * k * k > 1300 ? null : "none")
        : d.nivel === "b" ? (d.area * k * k > 2600 && !this.abiertaActual ? null : "none") : (k > 3.5 ? "none" : null));
  }
  pulsa(f, nivel) {
    if (nivel === "s") seleccionar({tipo: "s", id: f.properties.num});
    else seleccionar({tipo: nivel, id: f.properties.id});
  }
  tip(f, nivel) {
    const p = f.properties, def = IND[this.ind];
    const titulo = nivel === "s" ? `Sección ${p.num} (${p.sec})` : nivel === "b" ? `Barrio ${p.nombre}` : p.nombre;
    const sub = nivel === "s" ? `${p.zona}. Distrito ${+p.dis}` : `${p.n} secciones; ${num(p.poblacion)} habitantes`;
    const caja = el("div", {}, el("div", {class: "tt", text: titulo}), el("div", {class: "nota", text: sub, style: {marginTop: 0, marginBottom: "5px"}}));
    const v = p[this.ind];
    if (def.cat) caja.append(tipFila(def.c, (def.cat[v] || ["Sin dato"])[0], (def.cat[v] || ["", "#e6e8eb"])[1], false));
    else {
      caja.append(tipFila(def.c, v === null || v === undefined ? "sin dato" : def.f(v), escala(this.ind).color(v), false));
      if (nivel === "s" && v !== null) {
        const q = percentil(this.ind, v);
        caja.append(el("div", {class: "nota", text: `Por encima del ${num(q, 0)} % de las secciones`}));
      } else if (nivel !== "s") caja.append(el("div", {class: "nota", text: `Media ponderada de sus secciones (${def.p})`}));
    }
    caja.append(el("div", {class: "nota", text: nivel === "s" ? "Pulsa para seleccionarla" : "Pulsa para abrir sus secciones"}));
    return caja;
  }
  pintaMigas(nivel) {
    const sel = ESTADO.sel;
    const migas = [{t: "Logroño", sel: null}];
    if (sel) {
      if (sel.tipo === "s") {
        const p = POR_NUM.get(sel.id).properties;
        if (nivel === "b") migas.push({t: "Barrio " + p.barrio, sel: {tipo: "b", id: p.barrio}});
        else migas.push({t: "Distrito " + (+p.dis), sel: {tipo: "d", id: p.dis}});
        migas.push({t: `Sección ${p.num}`, sel});
      } else migas.push({t: nombreSel(sel), sel});
    }
    this.migas.replaceChildren();
    migas.forEach((m, i) => {
      if (i) this.migas.append(el("span", {class: "sep", "aria-hidden": "true", text: "›"}));
      const ultima = i === migas.length - 1;
      this.migas.append(el("button", {text: m.t, "aria-current": ultima ? "true" : null, onclick: ultima ? null : () => seleccionar(m.sel)}));
    });
  }
  vistaCiudad() {
    const [[x0, y0], [x1, y1]] = this.camino.bounds(NUCLEO);
    const k = Math.max(1, Math.min(4, 0.96 / Math.max((x1 - x0) / this.ancho, (y1 - y0) / (this.alto - 50))));
    return d3.zoomIdentity.translate(this.ancho / 2 - k * (x0 + x1) / 2, (this.alto + 20) / 2 - k * (y0 + y1) / 2).scale(k);
  }
  encuadra(animar, todo = false) {
    if (!this.svg) return;
    const sel = ESTADO.sel;
    const u = todo ? null : unidadDe(sel);
    let t = d3.zoomIdentity;
    if (!u && !todo) {
      const [[x0, y0], [x1, y1]] = this.camino.bounds(NUCLEO);
      const k = Math.max(1, Math.min(4, 0.96 / Math.max((x1 - x0) / this.ancho, (y1 - y0) / (this.alto - 50))));
      t = d3.zoomIdentity.translate(this.ancho / 2 - k * (x0 + x1) / 2, (this.alto + 20) / 2 - k * (y0 + y1) / 2).scale(k);
    } else if (u) {
      const [[x0, y0], [x1, y1]] = this.camino.bounds(u);
      const dx = Math.max(x1 - x0, 1), dy = Math.max(y1 - y0, 1);
      const max = sel.tipo === "s" ? 5 : 4;
      const k = Math.max(1, Math.min(max, 0.55 / Math.max(dx / this.ancho, dy / this.alto)));
      t = d3.zoomIdentity.translate(this.ancho / 2 - k * (x0 + x1) / 2, this.alto / 2 - k * (y0 + y1) / 2).scale(k);
    }
    if (animar && !MOV_REDUCIDO) this.svg.transition().duration(750).ease(d3.easeCubicInOut).call(this.zoom.transform, t);
    else this.svg.call(this.zoom.transform, t);
  }
  leyenda() {
    const e = escala(this.ind), def = IND[this.ind];
    this.cajaLeyenda.replaceChildren(...e.clases.map(c => {
      const n = SECC.filter(f => c.prueba(f.properties[this.ind])).length;
      if (e.tipo === "cat" && n === 0) return null;
      const b = el("button", {class: "clase", type: "button", "aria-label": `${c.etq}: ${n} secciones. Resaltar en el mapa`},
        el("i", {style: {background: c.color}}), el("span", {text: e.tipo === "cat" ? `${c.etq} (${n})` : c.etq}));
      b.addEventListener("mouseenter", () => { this.claseResaltada = c; this.pinta(); });
      b.addEventListener("focus", () => { this.claseResaltada = c; this.pinta(); });
      b.addEventListener("mouseleave", () => { this.claseResaltada = null; this.pinta(); });
      b.addEventListener("blur", () => { this.claseResaltada = null; this.pinta(); });
      return b;
    }).filter(Boolean));
    let nota = def.a + " ";
    if (e.tipo === "cuantil") nota += "Cada color reúne una quinta parte de las secciones (quintiles). ";
    if (e.tipo === "cat" && this.op.niveles) nota += "Este indicador solo existe por sección. ";
    nota += "Fuente: " + def.fu + ".";
    this.notaLeyenda.replaceChildren(el("b", {text: `Datos de ${def.d}. `}), nota);
  }
}

/* ===================================================================== ficha de la selección */
function tira(k, v, extra) {
  const d = DISTRIB[k];
  const w = 112, h = 20;
  const x = d3.scaleLinear().domain([d[0], d[d.length - 1]]).range([4, w - 4]);
  const svg = d3.create("svg").attr("viewBox", `0 0 ${w} ${h}`).attr("width", w).attr("height", h).attr("aria-hidden", "true");
  svg.append("line").attr("x1", 4).attr("x2", w - 4).attr("y1", h / 2).attr("y2", h / 2).attr("stroke", "#d5d9de").attr("stroke-width", 4).attr("stroke-linecap", "round");
  const med = d3.quantileSorted(d, .5);
  svg.append("line").attr("x1", x(med)).attr("x2", x(med)).attr("y1", 3).attr("y2", h - 3).attr("stroke", "#6f7680").attr("stroke-width", 1.5);
  if (extra) for (const ev of extra) svg.append("circle").attr("cx", x(ev)).attr("cy", h / 2).attr("r", 2.6).attr("fill", "#9e1b32").attr("opacity", .55);
  if (v !== null && v !== undefined) svg.append("circle").attr("cx", x(Math.max(d[0], Math.min(d[d.length - 1], v)))).attr("cy", h / 2).attr("r", 5.5).attr("fill", "#d39b00").attr("stroke", "#1d2127").attr("stroke-width", 1.2);
  return svg.node();
}

function miniSerie(titulo, datos, fmt) {
  const pts = Object.entries(datos || {}).map(([a, v]) => [+a, v]).filter(d => d[1] !== null).sort((a, b) => a[0] - b[0]);
  const caja = el("div", {}, el("div", {class: "s-t", text: titulo}));
  if (pts.length < 2) { caja.append(el("div", {class: "recuento", text: "Sin serie"})); return caja; }
  const w = 220, h = 64, m = {l: 4, r: 4, t: 8, b: 14};
  const x = d3.scaleLinear().domain(d3.extent(pts, d => d[0])).range([m.l, w - m.r]);
  const y = d3.scaleLinear().domain(d3.extent(pts, d => d[1])).nice().range([h - m.b, m.t]);
  const svg = d3.create("svg").attr("viewBox", `0 0 ${w} ${h}`).style("width", "100%").attr("role", "img").attr("aria-label", titulo);
  svg.append("path").datum(pts).attr("fill", "none").attr("stroke", "#9e1b32").attr("stroke-width", 2).attr("d", d3.line().x(d => x(d[0])).y(d => y(d[1])));
  const [a0, v0] = pts[0], [a1, v1] = pts[pts.length - 1];
  svg.append("circle").attr("cx", x(a1)).attr("cy", y(v1)).attr("r", 3.5).attr("fill", "#9e1b32");
  svg.append("text").attr("class", "etq-dato").attr("x", m.l).attr("y", h - 2).text(a0);
  svg.append("text").attr("class", "etq-dato").attr("x", w - m.r).attr("y", h - 2).attr("text-anchor", "end").text(a1);
  caja.append(svg.node(), el("div", {class: "recuento", text: `${fmt(v0)} en ${a0}; ${fmt(v1)} en ${a1} (${signo(100 * (v1 / v0 - 1))} %)`}));
  return caja;
}

function ficha(cont, op) {
  function pinta(sel) {
    cont.replaceChildren();
    const u = unidadDe(sel);
    const p = u ? u.properties : CIUDAD;
    let titulo, sub;
    if (!u) { titulo = "Logroño"; sub = `109 secciones y ${num(CIUDAD.poblacion)} habitantes. Pulsa una sección del mapa o búscala arriba para ver sus datos.`; }
    else if (sel.tipo === "s") { titulo = `Sección ${p.num}`; sub = `${p.zona}. Código ${p.cod} (distrito ${+p.dis}, sección ${p.sec.slice(3)}). ${num(p.poblacion)} habitantes.`; }
    else {
      titulo = sel.tipo === "b" ? `Barrio ${p.nombre}` : p.nombre;
      const perf = d3.rollups(p.nums.map(n => POR_NUM.get(n).properties.perfil), v => v.length, v => v);
      sub = `${p.n} ${p.n === 1 ? "sección" : "secciones"} (${p.nums.join(", ")}), ${num(p.poblacion)} habitantes. Tipos de barrio: ${perf.map(([k, n]) => `${PERFIL[k][0].toLowerCase()} (${n})`).join(", ")}.`;
    }
    cont.append(el("div", {class: "cab"}, el("h3", {text: titulo}), el("p", {text: sub})));
    const tabla = el("table", {}, el("caption", {class: "oculto", text: "Indicadores de " + titulo}));
    const extraVals = sel && sel.tipo !== "s" ? k => p.nums.map(n => POR_NUM.get(n).properties[k]) : () => null;
    for (const k of op.filas) {
      const def = IND[k];
      if (def.cat) {
        if (sel && sel.tipo === "s") {
          const v = p[k];
          tabla.append(el("tr", {}, el("td", {class: "etq", text: def.c}),
            el("td", {class: "v", colspan: 2}, el("span", {style: {display: "inline-block", width: "10px", height: "10px", borderRadius: "2px", background: def.cat[v][1], marginRight: "6px"}}), def.cat[v][0])));
        }
        continue;
      }
      const v = p[k];
      const q = sel && sel.tipo === "s" ? percentil(k, v) : null;
      const etq = el("td", {class: "etq", title: def.a}, def.c);
      if (q !== null) etq.append(el("span", {class: "oculto", text: ` (por encima del ${num(q, 0)} % de las secciones)`}));
      const conTira = !(def.suma && (!sel || sel.tipo !== "s"));
      tabla.append(el("tr", {}, etq, el("td", {class: "v", text: v === null || v === undefined ? "sin dato" : def.f(v)}), el("td", {class: "e"}, conTira ? tira(k, v, extraVals(k)) : "")));
    }
    cont.append(tabla);
    const fechas = Array.from(new Set(op.filas.map(k => IND[k].d)));
    cont.append(el("p", {class: "nota-mapa", text: "Fechas de los datos: " + fechas.map(d => GRUPO_FECHA[d] ? `${GRUPO_FECHA[d]}, ${d}` : d).join("; ") + "."}));
    cont.append(el("p", {class: "nota-mapa", text: !sel
      ? "Valores de Logroño: medias ponderadas de las 109 secciones, por población, hogares o viviendas. Pueden diferir de las medianas que se citan en el texto, que se calculan vivienda a vivienda. La tira muestra el recorrido de las secciones y su mediana (raya)."
      : sel.tipo !== "s"
      ? "Valores de barrio o distrito: medias ponderadas de sus secciones. En la tira, el punto oro es el valor de la unidad, los puntos granates sus secciones y la raya, la mediana de las 109 secciones."
      : "La tira muestra el recorrido de las 109 secciones: la raya es la mediana y el punto oro, el valor de la selección."}));
    if (op.series && sel && sel.tipo === "s") {
      cont.append(el("div", {class: "series"},
        miniSerie("Renta por unidad de consumo (ADRH)", p.s_renta, v => eur(v)),
        miniSerie("Alquiler mediano, €/m² (SERPAVI)", p.s_alq, v => num(v, 2) + NBSP + "€")));
      cont.append(el("p", {class: "nota-mapa", text: "Series por código de sección. Si el INE redibujó la sección, los años anteriores pueden no ser comparables."}));
    }
    if (op.lectura) { const t = op.lectura(sel, p); if (t) cont.append(el("div", {class: "lectura", text: t})); }
    if (!sel) cont.append(el("div", {class: "acciones"}, el("button", {class: "boton", text: "Ver la sección de ejemplo", onclick: () => seleccionar({tipo: "s", id: 37})})));
  }
  alSeleccionar(pinta);
  pinta(ESTADO.sel);
}

/* tiras de distribución de varios indicadores (hoja de población) */
function tiras(cont, claves) {
  function pinta() {
    cont.replaceChildren();
    const sel = ESTADO.sel, miem = new Set(miembros(sel));
    const ancho = cont.clientWidth || 800, estrecho = ancho < 560;
    for (const k of claves) {
      const def = IND[k], d = DISTRIB[k];
      const fila = el("div", {style: {display: "grid", gridTemplateColumns: estrecho ? "minmax(0,1fr)" : "minmax(140px,220px) 1fr", gap: estrecho ? "0" : "14px", alignItems: "center", padding: estrecho ? "10px 0 6px" : "6px 0", borderBottom: "1px solid var(--linea-suave)"}});
      fila.append(el("div", {style: {fontSize: "14px", color: "var(--tinta-2)"}, text: def.n}));
      const w = estrecho ? Math.max(240, ancho) : Math.max(200, ancho - 240), h = estrecho ? 48 : 34, cy = estrecho ? 24 : 11;
      const x = d3.scaleLinear().domain([d[0], d[d.length - 1]]).range([8, w - 8]);
      const svg = d3.create("svg").attr("viewBox", `0 0 ${w} ${h}`).style("width", "100%").attr("role", "img").attr("aria-label", def.n);
      const med = d3.quantileSorted(d, .5);
      svg.append("line").attr("x1", x(med)).attr("x2", x(med)).attr("y1", estrecho ? 13 : 2).attr("y2", h - 12).attr("stroke", "#6f7680").attr("stroke-width", 1.5);
      const puntos = SECC.map(f => f.properties).sort((a, b) => (miem.has(a.num) ? 1 : 0) - (miem.has(b.num) ? 1 : 0));
      svg.selectAll("circle").data(puntos).join("circle").attr("cx", q => x(q[k])).attr("cy", q => miem.has(q.num) ? cy : cy + ((q.num * 7) % 9) - 4)
        .attr("r", q => miem.has(q.num) ? 6 : 3.6).attr("fill", q => miem.has(q.num) ? "#d39b00" : "#9e1b32")
        .attr("fill-opacity", q => miem.has(q.num) ? 1 : .35).attr("stroke", q => miem.has(q.num) ? "#1d2127" : "none").style("cursor", "pointer")
        .on("pointermove", (ev, q) => tipMostrar(ev, el("div", {}, el("div", {class: "tt", text: `Sección ${q.num}`}), el("div", {class: "nota", text: q.zona, style: {marginTop: 0}}), tipFila(def.c, def.f(q[k]), null))))
        .on("pointerleave", tipOcultar)
        .on("click", (ev, q) => seleccionar({tipo: "s", id: q.num}));
      svg.append("text").attr("class", "etq-dato").attr("x", 8).attr("y", h - 1).text(def.f(d[0]));
      svg.append("text").attr("class", "etq-dato").attr("x", w - 8).attr("y", h - 1).attr("text-anchor", "end").text(def.f(d[d.length - 1]));
      svg.append("text").attr("class", "etq-dato").attr("x", estrecho ? Math.min(Math.max(x(med), 64), w - 64) : x(med)).attr("y", estrecho ? 9 : h - 1).attr("text-anchor", "middle").text("mediana " + def.f(med));
      fila.append(el("div", {}, svg.node()));
      cont.append(fila);
    }
  }
  alSeleccionar(pinta);
  alRedimensionar(cont, pinta);
}

/* ===================================================================== estructura del relato */
const PARTES = [
  {t: "Empezar", hojas: ["inicio"]},
  {t: "Las fuentes", hojas: ["fuentes"]},
  {t: "La Rioja", hojas: ["comprar", "alquilar"]},
  {t: "Logroño", hojas: ["renta", "poblacion", "servicios", "tipos", "desigualdad", "explorador"]},
  {t: "Cierre", hojas: ["conclusiones", "metodo"]},
];
const ORDEN = PARTES.flatMap(p => p.hojas);
const NOMBRE_HOJA = {inicio: "Inicio", fuentes: "Las fuentes", comprar: "Comprar vivienda", alquilar: "Alquiler y municipios",
  renta: "Renta y alquiler", poblacion: "Población y viviendas", servicios: "Servicios y verde", tipos: "Tipos de barrio",
  desigualdad: "Desigualdad", explorador: "Explorador de datos", conclusiones: "Conclusiones", metodo: "Metodología, licencias y límites"};
const GANCHO = {
  fuentes: "Antes de mirar cifras: de dónde sale cada dato y por qué dos fuentes pueden contar historias distintas.",
  comprar: "Cuánto ha subido la vivienda en La Rioja, cuántas se venden y cómo ha cambiado la financiación.",
  alquilar: "El alquiler, la renta y la vivienda vacía o turística, municipio a municipio.",
  renta: "Bajamos a Logroño: dónde está la renta alta y la baja, y si el alquiler sigue el mismo dibujo.",
  poblacion: "Quién vive en cada barrio y cuántos años tienen sus edificios.",
  servicios: "Qué queda a menos de 15 minutos a pie de casa y si eso depende de la renta del barrio.",
  tipos: "Tres tipos de barrio según su entorno físico, y en qué se diferencian.",
  desigualdad: "Cuánta desigualdad de renta hay entre barrios y a qué escala se produce.",
  explorador: "Todas las secciones, barrios y distritos en una tabla para filtrar y comparar.",
  conclusiones: "Las ideas principales del trabajo, listas para leer o citar.",
  metodo: "Cómo se ha hecho, qué significa cada medida, qué licencias tienen los datos y hasta dónde llegan.",
};

/* ===================================================================== figuras de los cuadernos */
const FC = "© colaboradores de OpenStreetMap";
const FIGS = {
  cobertura_temporal_fuentes: ["Periodo que cubre cada fuente descargada", "Cada barra va del primer al último dato descargado de una fuente, con su frecuencia: unas son mensuales desde hace veinte años y otras tienen un único año. Situación en octubre de 2026.", "elaboración propia a partir de los datos descargados"],
  rioja_precios_tasas: ["La Rioja: variación interanual del precio según tres fuentes, 2005-2026", "El valor medio escriturado oscila mucho porque es una media simple de pocas operaciones.", "elaboración propia a partir de INE (IPV) y MIVAU"],
  rioja_precios_desfases: ["La Rioja: correlación entre fuentes con distintos desfases, 2008-2026", "Variaciones interanuales trimestrales. La correlación entre el IPV y el valor tasado es algo mayor con el valor tasado del trimestre siguiente: la tasación va un poco por detrás.", "elaboración propia a partir de INE y MIVAU"],
  rioja_ipv_tasado_dispersion: ["La Rioja: IPV frente a valor tasado, 2008-2026", "Cada punto es un trimestre, con la variación interanual de cada fuente: cuando sube uno, sube el otro.", "elaboración propia a partir de INE y MIVAU"],
  alquiler_ipva_serpavi_municipios: ["Municipios riojanos: crecimiento del alquiler 2015-2024 según dos fuentes", "En los cinco municipios con las dos fuentes, SERPAVI da entre 1,4 y 2 veces el crecimiento del IPVA.", "elaboración propia a partir de INE (IPVA) y MIVAU (SERPAVI)"],
  etdp_pesos: ["Peso de La Rioja en las compraventas de España y peso de la vivienda nueva, 2008-2026", "Compraventas inscritas en los últimos doce meses, hasta julio de 2026.", "INE (ETDP)"],
  ratio_etdp_mivau: ["Compraventas inscritas por cada compraventa escriturada, desde 2007", "Se dispara entre 2010 y 2013, cuando se inscribían escrituras firmadas antes.", "elaboración propia a partir de INE (ETDP) y MIVAU"],
  hipotecas_por_compraventa: ["Hipotecas por cada 100 compraventas, desde 2007", "Hasta 2011 se inscribían más hipotecas que compraventas; desde 2013, entre 37 y 79 por cada 100 en La Rioja.", "elaboración propia a partir de INE"],
  serpavi_logrono: ["Logroño: alquiler de la vivienda colectiva según SERPAVI, 2011-2024", "Mediana y banda entre los percentiles 25 y 75.", "MIVAU (SERPAVI)"],
  serpavi_distribucion_espana: ["España: alquiler mediano de la vivienda colectiva por municipio, 2024", "Distribución de los municipios españoles con dato.", "MIVAU (SERPAVI)"],
  ipva_municipios_rioja: ["Municipios riojanos: Índice de Precios de Vivienda en Alquiler, 2011-2024 (2015 = 100)", "", "INE (IPVA)"],
  ipva_ccaa_variacion: ["Variación anual del IPVA por comunidad autónoma, 2024", "", "INE (IPVA)"],
  ipc_alquiler: ["España: IPC general y alquiler de vivienda, 2002-2026 (variación anual)", "", "INE (IPC)"],
  adrh_municipios_rioja: ["La Rioja: municipios con mayor y menor renta por hogar, 2023", "", "INE (ADRH)"],
  vut_municipios_rioja: ["Viviendas turísticas por municipio y peso sobre el total de viviendas, mayo de 2026", "El total de viviendas es el del censo de 2021.", "INE"],
  logrono_esfuerzo: ["Logroño: indicador aproximado de esfuerzo, 2023", "Doce meses de alquiler mediano sobre la renta media por hogar de cada sección: del 12 % al 21 %.", "elaboración propia a partir de INE (ADRH) y MIVAU (SERPAVI)"],
  adrh_logrono_secciones: ["Logroño: renta media por hogar de las secciones, 2015-2023", "", "INE (ADRH)"],
  serpavi_secciones_logrono: ["Logroño: alquiler mediano por sección censal, 2024", "Último año publicado. El resto del panel usa 2023, el último año con renta por sección.", "MIVAU (SERPAVI)"],
  logrono_moran_dispersion: ["Diagrama de dispersión de Moran de la renta y del alquiler, 2023", "La pendiente de la recta es el I de Moran: 0,50 en la renta y 0,34 en el alquiler.", "elaboración propia a partir de INE (ADRH) y MIVAU (SERPAVI)"],
  logrono_referencia: ["Mapa de referencia de las secciones censales", "Número de cada sección (secciones censales de 2021) y nombres de barrio de OpenStreetMap (octubre de 2026).", "elaboración propia a partir de INE y " + FC],
  catastro_logrono_mapa: ["Logroño: edificios residenciales según su periodo de construcción", "Cada polígono es un edificio; en gris, los de otros usos. Situación del Catastro en octubre de 2026.", "elaboración propia a partir de la cartografía INSPIRE de la Dirección General del Catastro"],
  catastro_logrono_decadas: ["Logroño: viviendas según la década de construcción del edificio", "Casi un tercio se construyó entre 1960 y 1979. Situación del Catastro en octubre de 2026.", "elaboración propia a partir de la Dirección General del Catastro"],
  logrono_servicios_verde: ["Logroño: arbolado, parques y servicios básicos localizados", "Lo que se ha usado para medir las distancias y el verde: arbolado por satélite de 2021, que apenas ve los árboles de las calles, y servicios y parques de OpenStreetMap de octubre de 2026.", "elaboración propia a partir de ESA WorldCover 2021, Dirección General del Catastro y " + FC],
  worldcover_logrono: ["Logroño: cubierta del suelo del término municipal, 2021", "Porcentaje de cada clase según ESA WorldCover 2021.", "ESA WorldCover 2021 (© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium)"],
  logrono_perfiles_correlacion: ["Correlación entre las variables del entorno", "Densidad, antigüedad y distancia a los servicios van muy unidas. Datos de 2021 a 2026.", "elaboración propia"],
  logrono_perfiles_silueta: ["Silueta según el número de grupos", "Con tres grupos la silueta media es 0,42: estructura débil.", "elaboración propia"],
  logrono_perfiles_rasgos: ["Rasgos de cada tipo de barrio", "Media de las variables tipificadas: cuántas desviaciones se aleja cada tipo de la media de Logroño. Datos de 2021 a 2026; el arbolado, medido por satélite, se queda corto.", "elaboración propia"],
  logrono_perfiles_acp: ["Secciones y variables en el plano de las dos primeras componentes principales", "", "elaboración propia"],
  logrono_perfiles_proyecciones: ["Secciones proyectadas en dos dimensiones con ACP, t-SNE y UMAP", "Tres formas de dibujar en un plano el parecido entre secciones; los colores son los tipos de barrio.", "elaboración propia"],
  logrono_perfiles_proyecciones_sensibilidad: ["Sensibilidad de t-SNE y UMAP a sus parámetros", "", "elaboración propia"],
  logrono_perfiles_comparacion: ["Población, renta y alquiler según el tipo de barrio, 2023", "Cada η² de Kruskal-Wallis se calcula por separado para su indicador, así que entre todas pueden sumar más de 1.", "elaboración propia a partir de INE (ADRH), MIVAU (SERPAVI) y Dirección General del Catastro"],
  robustez_lisa_conteos: ["Secciones significativas en los LISA según el número de vecinos, 2023", "", "elaboración propia"],
  robustez_lisa_nucleos: ["Agrupaciones LISA estables con todas las definiciones de vecindad, 2023", "", "elaboración propia"],
  robustez_mapas_metodos: ["Tipos de barrio según el método de agrupación", "k-medias con distintos inicios, jerárquicos con cuatro enlaces, mezclas de normales con covarianza completa (con 3 grupos y con los 6 que dan el menor BIC) y k-medias sin las secciones atípicas.", "elaboración propia"],
  robustez_acuerdo_metodos: ["Acuerdo entre métodos de agrupación", "Porcentaje de los otros métodos con tres grupos de tamaño razonable (jerárquicos y mezcla de normales) que colocan cada sección en el mismo tipo que k-medias.", "elaboración propia"],
  robustez_kmedias_inicio: ["k-medias: efecto del punto de partida", "", "elaboración propia"],
  robustez_jerarquicos: ["Agrupación jerárquica: árbol de Ward y silueta según el enlace", "", "elaboración propia"],
  robustez_gmm: ["Mezclas de normales: número de grupos y seguridad de la asignación", "En el mapa, las secciones en blanco se asignan a su grupo con una probabilidad cercana a 1.", "elaboración propia"],
  robustez_lof: ["Secciones atípicas según su entorno (LOF)", "", "elaboración propia"],
  robustez_mahalanobis: ["Distancia de Mahalanobis de las secciones", "", "elaboración propia"],
  robustez_atipicas_mapas: ["Puntuación de atipicidad de cada sección", "", "elaboración propia"],
  robustez_atipicas_consenso: ["Consenso entre métodos de detección de atípicas", "", "elaboración propia"],
};

/* ===================================================================== textos */
const ultimo = s => s[s.length - 1];
const R = DATOS.regional;
const LOG = DATOS.municipios.find(m => m.cod === "26089");
const alqLog = {i: 100 * (LOG.ipva[2024] / LOG.ipva[2015] - 1), s: 100 * (LOG.alq[2024] / LOG.alq[2015] - 1)};
const compUlt = R.comp.filter(d => d[1] !== null && d[2] !== null).slice(-1)[0];

const CLAVES = [
  ["Hay muchas fuentes, pero pocas llegan al barrio.", "26 fuentes revisadas. No se ha encontrado ninguna fuente pública y descargable con el precio de compraventa por barrios: en la revisión solo aparece en fuentes privadas o de consulta.", "fuentes"],
  [`Según la fuente, el precio ha subido un ${num(compUlt[1] - 100, 0)} % o un ${num(compUlt[2] - 100, 0)} %.`, "Es lo que separa en La Rioja el índice oficial del INE y la tasación, entre 2015 y 2026.", "fuentes"],
  ["Logroño tiene un sur de renta alta y un este de renta baja.", "Las secciones vecinas se parecen: el I de Moran de la renta de 2023 es 0,50. El alquiler sigue otro dibujo.", "renta"],
  ["Logroño es una ciudad de proximidad.", "Con la referencia de los 15 minutos a pie (1 km), entre el 86 % y casi el 100 % de las viviendas tiene cerca cada servicio. Con un umbral más exigente, de 500 m, el centro de salud solo queda así de cerca de menos de la mitad.", "servicios"],
  ["Tres tipos de barrio según su entorno físico.", "Ciudad compacta, ensanches recientes y casco antiguo con periferia. Entre ellos cambian más la edad y la nacionalidad de la población y la desigualdad interna que la renta media.", "tipos"],
  ["La desigualdad está dentro de los distritos, no entre ellos.", "El 93 % de la desigualdad de renta entre secciones de 2023 se produce dentro de cada distrito censal.", "desigualdad"],
];

const ETAPAS = [
  {t: "Anuncio", e: "Precio de oferta", d: "Portales inmobiliarios", txt: "Los portales (idealista, Fotocasa, pisos.com) publican cada mes el precio medio pedido en sus anuncios. Es la fuente más rápida y la de más detalle geográfico, pero recoge lo que pide el vendedor y no lo que se paga, y la muestra depende de qué viviendas se anuncian. No permiten descargar sus datos y sus condiciones de uso no permiten extraerlos de forma automática."},
  {t: "Tasación", e: "Valor de tasación", d: "MIVAU, sociedades de tasación", txt: "Solo existe para las compras con hipoteca. La hace un técnico con criterios prudentes, así que suaviza los movimientos del mercado y va algo por detrás. El Ministerio publica el valor tasado medio por comunidad, provincia y municipios grandes desde 1995; Tinsa y otras tasadoras, índices propios."},
  {t: "Escritura", e: "Precio escriturado", d: "INE (IPV), MIVAU, Notariado", txt: "Es el precio más próximo al de la transacción. Con las escrituras se calculan el Índice de Precios de Vivienda del INE, que no da euros sino un índice, y la estadística de transacciones del Ministerio. El portal del Notariado llega hasta el código postal, pero solo se puede consultar."},
  {t: "Inscripción", e: "Operación registrada", d: "INE (ETDP, hipotecas), Registradores", txt: "La misma operación se inscribe en el Registro de la Propiedad semanas o meses después. Con las inscripciones se cuentan las compraventas y las hipotecas. Va aproximadamente un trimestre por detrás de la firma."},
];

const HALLAZGOS = {
  fuentes: [
    ["Hay muchas fuentes, pero pocas llegan al barrio.", "Se han reunido 26 fuentes o grupos de fuentes. El índice oficial de precios no baja de la comunidad autónoma, el valor tasado en euros solo se publica para los municipios de más de 25.000 habitantes (en La Rioja, Logroño) y no se ha encontrado ninguna fuente pública y descargable con el precio por barrios: en la revisión solo aparece en fuentes de consulta o privadas.", "fuentes"],
    ["El alquiler y el contexto están mejor cubiertos que la compraventa.", "SERPAVI llega a la sección censal con alquileres declarados, y lo mismo la renta de los hogares y el parque de viviendas. Con fuentes geográficas abiertas se miden también el arbolado y la distancia a los servicios.", "alquilar"],
    ["No todas las fuentes miden el mismo precio.", "Cada una recoge la compraventa en un momento distinto: anuncio, tasación, escritura o inscripción. Por eso sus cifras no coinciden, ni en nivel ni en ritmo.", "fuentes"],
    ["Según la fuente que se elija, el mensaje puede ser muy distinto.", `Desde 2015 el precio en La Rioja ha subido un ${num(compUlt[1] - 100, 0)} % según el IPV y un ${num(compUlt[2] - 100, 0)} % según la tasación. Entre 2015 y 2024 el alquiler de Logroño ha subido un ${num(alqLog.s, 1)} % según SERPAVI y un ${num(alqLog.i, 1)} % según el IPVA. Cualquier análisis debe decir qué fuente usa y qué mide.`, "fuentes"],
    ["Las fuentes cambian, y lo que se diga de ellas tiene fecha.", "En poco más de un año el INE ha cambiado la base del IPV, el Ministerio ha publicado una nueva edición de SERPAVI, notarios y registradores han abierto portales de datos e idealista ha revisado su metodología.", "metodo"],
    ["Casi todo se puede usar, con condiciones.", "Las fuentes públicas descargadas se pueden reutilizar citándolas. No se difunden los ficheros originales del Catastro ni se extraen anuncios de los portales. Ninguna fuente contiene datos personales.", "metodo"],
  ],
  logrono: [
    ["La renta y el alquiler no se reparten al azar.", "La renta por unidad de consumo tiene una autocorrelación espacial clara (I de Moran de 0,50) y el alquiler, algo menor (0,34). Hay un sur de renta alta (Guindalera, Montesoria, La Cava, Las Gaunas, Cascajos) y un este de renta baja (Madre de Dios, San José, Ballesteros, San Millán). El alquiler bajo aparece en el oeste del centro, entre El Cubo, Siete Infantes y San Lázaro.", "renta"],
    ["Logroño es una ciudad de proximidad.", "Con la referencia de la ciudad de los 15 minutos (aquí, 1 km a pie por las calles), entre el 86 % y casi el 100 % de las viviendas tiene cerca cada uno de los seis servicios medidos: supermercado, centro de salud, colegio, farmacia, parada de autobús y parque de al menos una hectárea. Con un umbral propio y más exigente, de 500 m, cuatro de cada cinco viviendas siguen teniendo cerca el supermercado, el colegio y la farmacia, pero solo el 46 % el centro de salud, que queda a 525 m de distancia mediana.", "servicios"],
    ["La cercanía no sigue a la renta, sino al revés.", "El 20 % de la población que vive en las secciones con menos renta es el que tiene los servicios más cerca (un 72 % con un centro de salud a menos de 500 m), pero también el que menos parques grandes tiene cerca (un 71 % con uno a menos de 300 m, frente al 83-93 % del resto).", "servicios"],
    ["La regla 3-30-300 se cumple a medias, con una medida del arbolado que se queda corta.", "El 85 % de las viviendas tiene un parque de al menos una hectárea a menos de 300 m. Según el satélite, solo un 2 % tiene un 30 % de cubierta arbórea en su entorno, pero esa medida apenas recoge los árboles de las calles, así que el dato real es mayor. Con ella, el arbolado no se asocia con la renta.", "servicios"],
    ["El entorno físico distingue tres tipos de barrio con poblaciones distintas.", "Ciudad compacta (64 secciones y la mitad de la población), ensanches recientes (33) y un grupo de edificios pequeños con el casco antiguo y la periferia (12). Frente a la ciudad compacta, los ensanches tienen menos desigualdad interna (Gini de 25 frente a 29), un 7 % de población de nacionalidad extranjera frente a un 16 % y un 13 % de población de 65 y más años frente a un 30 %. El alquiler es parecido en los tres.", "tipos"],
    ["La desigualdad de renta entre barrios es moderada y de grano fino.", "El Gini entre secciones es 0,117 y el 20 % de la población de las secciones de más renta tiene 1,77 veces la renta del 20 % de las de menos. El 93 % de esa desigualdad está dentro de los distritos censales.", "desigualdad"],
    ["La ciudad consolidada es la más antigua y la de población de más edad.", "En la sección mediana el 53 % de las viviendas es anterior a 1980, el año de la primera norma de aislamiento térmico, y en algunas secciones la población de 65 y más años llega al 46 %.", "poblacion"],
  ],
  impl: [
    ["Los parques grandes quedan más lejos de las secciones con menos renta.", "El 71 % de las viviendas del quintil de menor renta tiene un parque de al menos una hectárea a menos de 300 m, frente al 83-93 % del resto. Una zona verde nueva en esos barrios llegaría a más viviendas que hoy no la tienen cerca.", "servicios"],
    ["Si se exige más cercanía, el servicio que más falta es el centro de salud.", "Con la referencia de los 15 minutos, el 86 % de las viviendas tiene un centro de salud a menos de 1 km. Con el umbral más exigente de 500 m, solo el 46 %, el valor más bajo de los servicios medidos.", "servicios"],
    ["El distrito es una escala demasiado gruesa.", "Para seguir el alquiler o la desigualdad, la escala útil es el barrio, entendido como la sección y su entorno: el distrito reúne dentro de sí casi toda la desigualdad entre secciones.", "desigualdad"],
  ],
};
const CITA = "Fuente: Zalduendo Lafuente, M. (2026). Fuentes de datos sobre el mercado de la vivienda en España y La Rioja: revisión y aplicación empírica. TFM, Universidad de La Rioja.";

const GLOSARIO = [
  ["Sección censal", "La división más pequeña con la que el INE publica estadísticas, pensada para organizar el censo electoral. En Logroño hay 109, con entre 600 y 2.700 habitantes cada una."],
  ["Distrito censal", "Agrupación de secciones del INE. Logroño tiene seis. Sus dos cifras van detrás del código del municipio en el código de cada sección."],
  ["Barrio (en este panel)", "Nombre de lugar de OpenStreetMap más próximo a la mayoría de las viviendas de una sección. Sirve para orientarse; no son límites oficiales."],
  ["Media y mediana", "La media suma y divide; la mediana es el valor del medio cuando se ordenan los datos. La mediana no se deja arrastrar por unos pocos valores extremos."],
  ["Media ponderada", "Una media en la que cada dato cuenta según su peso: por ejemplo, una sección con el doble de población cuenta el doble al calcular la renta de su barrio."],
  ["Quintil", "Cada una de las cinco partes iguales en que se divide un conjunto ordenado. En los mapas, cada color reúne la quinta parte de las secciones."],
  ["Renta por unidad de consumo", "Renta del hogar dividida entre sus miembros con una escala (1 el primer adulto, 0,5 los demás de 14 o más años, 0,3 los menores) para comparar hogares de distinto tamaño."],
  ["Número índice", "Una serie que vale 100 en un periodo de referencia. Un 120 quiere decir un 20 % más que en ese periodo. Sirve para comparar evoluciones, no niveles."],
  ["Efecto composición", "Cuando una media cambia porque cambia lo que se mide (por ejemplo, se venden pisos más grandes) y no porque cambien los precios."],
  ["Correlación", "Mide, de −1 a 1, si dos variables suben y bajan juntas. Una correlación no demuestra que una cause la otra."],
  ["Índice de Gini", "Medida de desigualdad de 0 (todos igual) a 1 (uno lo tiene todo). El INE lo publica de 0 a 100 dentro de cada sección; aquí también se calcula entre secciones."],
  ["Curva de Lorenz e índice de Theil", "La curva muestra qué parte de la renta acumula cada parte de la población. El Theil es otra medida de desigualdad que se reparte en «entre grupos» y «dentro de los grupos»."],
  ["I de Moran", "Mide si las zonas vecinas se parecen: cerca de 0 si los valores están repartidos al azar; positivo si los parecidos se agrupan."],
  ["LISA", "Indicadores locales de asociación espacial. Señalan, sección a sección, dónde están las agrupaciones de valores altos o bajos."],
  ["Valor p", "La probabilidad de obtener un resultado así de llamativo por puro azar si no hubiera ningún efecto real. Por debajo de 0,05 se suele considerar significativo, pero no es una garantía."],
  ["Kruskal-Wallis y η²", "Prueba que compara varios grupos sin suponer una distribución concreta de los datos. La η² dice qué parte de las diferencias de un indicador coincide con el grupo, de 0 a 1. Se calcula indicador a indicador, así que las de varios indicadores no tienen por qué sumar 1."],
  ["k-medias y silueta", "k-medias reparte los casos en grupos de elementos parecidos. La silueta, de −1 a 1, mide lo bien separados que quedan; por debajo de 0,5 la estructura es débil."],
  ["Regla 3-30-300", "Propuesta para el verde urbano: ver 3 árboles desde casa, un 30 % de arbolado en el barrio y un parque a menos de 300 m."],
  ["Ciudad de los 15 minutos", "Idea de urbanismo según la cual los servicios de la vida diaria deberían quedar a un cuarto de hora a pie o en bicicleta de casa (Moreno y otros, 2021). Aquí se toma como 1 km a pie por las calles."],
  ["Distancia a pie por la red", "Distancia recorriendo las calles y caminos de OpenStreetMap, no en línea recta. Tiene en cuenta el río, las vías y las manzanas cerradas."],
  ["IPV, IPVA y SERPAVI", "IPV: índice oficial del precio de compraventa (INE). IPVA: índice del alquiler a partir del IRPF (INE). SERPAVI: alquiler declarado en euros por metro cuadrado, del Ministerio de Vivienda."],
];

const LICENCIAS = [
  ["INE (IPV, ETDP, hipotecas, IPVA, IPC, censo 2021, ADRH, viviendas turísticas, cartografía de secciones)", "Creative Commons CC BY 4.0", "Citar al INE como fuente. Las cifras de elaboración propia se han hecho con datos extraídos del sitio web del INE (www.ine.es)."],
  ["Ministerio de Vivienda y Agenda Urbana (valor tasado, transacciones, suelo, SERPAVI)", "Reutilización de la información del sector público (Ley 37/2007 y Real Decreto 1495/2011)", "Citar la fuente y la fecha de actualización; no alterar el sentido de los datos ni dar a entender que el Ministerio respalda el trabajo."],
  ["Dirección General del Catastro (edificios INSPIRE)", "Licencia de los datos INSPIRE del Catastro", "Permite productos derivados citando a la Dirección General del Catastro y la fecha de obtención (octubre de 2026). No se difunden los ficheros originales; las medidas por sección no son información catastral oficial."],
  ["Banco de España y Banco Central Europeo (tipos de interés)", "Uso libre citando la fuente", "Citar al organismo."],
  ["Eurostat (índice de precios de la vivienda)", "Reutilización con cita (Decisión 2011/833/UE)", "Citar a Eurostat."],
  ["ESA WorldCover 2021 (arbolado)", "Creative Commons CC BY 4.0", "© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium."],
  ["OpenStreetMap (calles, servicios, parques, nombres de lugar, río)", "Open Database License (ODbL) 1.0", "© colaboradores de OpenStreetMap. Las bases de datos derivadas que se publiquen deben mantener la ODbL."],
  ["Portales inmobiliarios y sociedades de tasación privadas", "Sin licencia de reutilización", "Solo se describen en el catálogo de fuentes. No se ha descargado ni se muestra ninguna cifra suya."],
];

/* ===================================================================== navegación */
const INICIADAS = new Set();
function lupaNav() {
  const s = el("span", {class: "lupa-nav", "aria-hidden": "true"});
  s.innerHTML = '<svg viewBox="0 0 16 16"><circle cx="6.8" cy="6.8" r="4.8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.6 10.6l4 4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  return s;
}
function construyeCarril() {
  const ol = $("#rio-nav");
  ol.replaceChildren();
  let n = 0;
  PARTES.forEach((parte, i) => {
    if (i > 0) ol.append(el("li", {class: "grupo-nav", "aria-hidden": "true", text: parte.t}));
    for (const h of parte.hojas) {
      n++;
      const b = el("button", {class: "parada", "data-hoja": h, onclick: () => irA(h)},
        el("span", {class: "punto", "aria-hidden": "true"}), el("span", {}, el("span", {class: "num", text: String(n)}), NOMBRE_HOJA[h], h === "explorador" ? lupaNav() : ""));
      ol.append(el("li", {}, b));
    }
  });
}

/* breve señal visual al cambiar de hoja: barra fina arriba y entrada suave del contenido */
function animaCambio(hoja) {
  const b = $("#carga-hoja");
  for (const n of [b, hoja]) if (n) n.classList.remove(n === b ? "activa" : "entrando");
  void document.body.offsetWidth;
  if (b) b.classList.add("activa");
  if (hoja) hoja.classList.add("entrando");
}
function irA(h, {desplazar = true} = {}) {
  ocultaPista();
  if (!ORDEN.includes(h)) h = "inicio";
  const cambia = ESTADO.hoja !== h || !INICIADAS.size;
  ESTADO.hoja = h;
  for (const s of $$(".hoja")) s.hidden = s.id !== "h-" + h;
  if (cambia) animaCambio($("#h-" + h));
  for (const b of $$(".parada")) {
    const act = b.dataset.hoja === h;
    b.toggleAttribute("aria-current", act);
    if (act) { b.setAttribute("aria-current", "page"); b.classList.add("vista"); }
  }
  if (!INICIADAS.has(h)) { INICIADAS.add(h); try { INICIO[h] && INICIO[h](); } catch (e) { console.error(e); } }
  document.title = `${NOMBRE_HOJA[h]}. Vivienda en Logroño y La Rioja`;
  actualizaHash();
  $("#carril").classList.remove("abierto");
  $("#abrir-menu").setAttribute("aria-expanded", "false");
  if (desplazar) window.scrollTo({top: 0, behavior: "auto"});
}
function actualizaHash() {
  const s = ESTADO.sel;
  const parte = s ? "/" + (s.tipo === "s" ? "s" + s.id : s.tipo === "d" ? "d" + s.id : "b:" + encodeURIComponent(s.id)) : "";
  const nuevo = "#" + ESTADO.hoja + parte;
  /* en visores que incrustan la página (iframe aislado) replaceState lanza SecurityError: se ignora y el panel sigue funcionando sin guardar la dirección */
  try { if (location.hash !== nuevo) history.replaceState(null, "", nuevo); } catch (e) { /* sin dirección compartible */ }
}
function leeHash() {
  const [h, s] = location.hash.slice(1).split("/");
  let sel = null;
  if (s) {
    if (/^s\d+$/.test(s) && POR_NUM.has(+s.slice(1))) sel = {tipo: "s", id: +s.slice(1)};
    else if (/^d\d\d$/.test(s) && POR_DIST.has(s.slice(1))) sel = {tipo: "d", id: s.slice(1)};
    else if (s.startsWith("b:") && POR_BARRIO.has(decodeURIComponent(s.slice(2)))) sel = {tipo: "b", id: decodeURIComponent(s.slice(2))};
  }
  return {h: h || "inicio", sel};
}
$("#abrir-menu").addEventListener("click", () => {
  const c = $("#carril"), ab = !c.classList.contains("abierto");
  c.classList.toggle("abierto", ab);
  $("#abrir-menu").setAttribute("aria-expanded", ab ? "true" : "false");
});
document.addEventListener("click", ev => {
  const b = ev.target.closest("[data-ir]");
  if (b) { ev.preventDefault(); irA(b.dataset.ir); }
});
document.addEventListener("keydown", ev => { if (ev.key === "Escape") $("#carril").classList.remove("abierto"); });
/* en el móvil, tocar fuera del menú de hojas lo cierra */
$("#velo-menu").addEventListener("click", () => {
  $("#carril").classList.remove("abierto");
  $("#abrir-menu").setAttribute("aria-expanded", "false");
});

/* ===================================================================== buscador */
function construyeBuscador() {
  /* el texto de ayuda se acorta según el ancho disponible para que nunca quede cortado */
  const entrada = $("#buscar");
  const lienzoTxt = document.createElement("canvas").getContext("2d");
  const ajusta = () => {
    const cs = getComputedStyle(entrada);
    const libre = entrada.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 4;
    lienzoTxt.font = `${cs.fontSize} ${cs.fontFamily}`;
    const opciones = ["Busca un barrio, una sección (por ejemplo, 37) o un municipio", "Busca un barrio, una sección o un municipio",
      "Barrio, sección o municipio", "Busca tu barrio"];
    entrada.placeholder = opciones.find(o => lienzoTxt.measureText(o).width <= libre) || opciones[opciones.length - 1];
  };
  ajusta();
  if (window.ResizeObserver) new ResizeObserver(ajusta).observe(entrada);
  const quita = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const indice = [
    ...SECC.map(f => ({t: `Sección ${f.properties.num}`, s: `${f.properties.sec}, ${f.properties.zona}`, sel: {tipo: "s", id: f.properties.num},
      clave: quita(`seccion ${f.properties.num} ${f.properties.sec} ${f.properties.cod} ${f.properties.zona}`)})),
    ...BARR.map(f => ({t: `Barrio ${f.properties.nombre}`, s: `${f.properties.n} secciones`, sel: {tipo: "b", id: f.properties.id}, clave: quita("barrio " + f.properties.nombre)})),
    ...DIST.map(f => ({t: f.properties.nombre, s: `${f.properties.n} secciones`, sel: {tipo: "d", id: f.properties.id}, clave: quita(f.properties.nombre + " " + f.properties.id)})),
    ...DATOS.municipios.map(m => ({t: m.nombre, s: "municipio de La Rioja", mun: m.cod, clave: quita("municipio " + m.nombre)})),
  ];
  const input = $("#buscar"), lista = $("#sugerencias");
  let actuales = [], activo = -1;
  function cierra() { lista.hidden = true; input.setAttribute("aria-expanded", "false"); activo = -1; }
  function elige(r) {
    cierra(); input.value = "";
    if (r.mun) { irA("alquilar"); MUN.set(r.mun); return; }
    seleccionar(r.sel);
    if (!["renta", "poblacion", "servicios", "tipos", "desigualdad", "explorador", "inicio"].includes(ESTADO.hoja) || ESTADO.hoja === "inicio") irA("renta");
  }
  function pinta() {
    lista.replaceChildren(...actuales.map((r, i) => el("li", {role: "option", id: "sug-" + i, "aria-selected": i === activo ? "true" : "false",
      onmousedown: ev => { ev.preventDefault(); elige(r); }}, el("span", {text: r.t}), el("small", {text: r.s}))));
    if (activo >= 0) input.setAttribute("aria-activedescendant", "sug-" + activo); else input.removeAttribute("aria-activedescendant");
  }
  input.addEventListener("input", () => {
    const q = quita(input.value.trim());
    if (!q) { cierra(); return; }
    const palabras = q.split(/\s+/);
    actuales = indice.filter(r => palabras.every(p => r.clave.includes(p)));
    if (/^\d+$/.test(q)) actuales.sort((a, b) => (b.sel && b.sel.tipo === "s" && b.sel.id === +q ? 1 : 0) - (a.sel && a.sel.tipo === "s" && a.sel.id === +q ? 1 : 0));
    else {
      const rango = r => r.mun ? 3 : r.sel.tipo === "b" ? 0 : r.sel.tipo === "d" ? 1 : 2;
      actuales.sort((a, b) => rango(a) - rango(b));
    }
    actuales = actuales.slice(0, 12);
    activo = actuales.length ? 0 : -1;
    lista.hidden = !actuales.length;
    input.setAttribute("aria-expanded", actuales.length ? "true" : "false");
    pinta();
  });
  input.addEventListener("keydown", ev => {
    if (lista.hidden) return;
    if (ev.key === "ArrowDown") { activo = Math.min(actuales.length - 1, activo + 1); pinta(); ev.preventDefault(); }
    else if (ev.key === "ArrowUp") { activo = Math.max(0, activo - 1); pinta(); ev.preventDefault(); }
    else if (ev.key === "Enter" && activo >= 0) { elige(actuales[activo]); ev.preventDefault(); }
    else if (ev.key === "Escape") cierra();
  });
  input.addEventListener("blur", () => setTimeout(cierra, 120));
  input.addEventListener("focus", ocultaPista);
  $("#pista-cerrar").addEventListener("click", () => { ocultaPista(); input.focus(); });
  /* atajo: la tecla / lleva al buscador desde cualquier hoja */
  document.addEventListener("keydown", ev => {
    if (ev.key !== "/" || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const a = document.activeElement;
    if (a && (["INPUT", "TEXTAREA", "SELECT"].includes(a.tagName) || a.isContentEditable)) return;
    ev.preventDefault(); input.focus();
  });
}
/* aviso que señala el buscador al abrir el panel; se quita al usarlo, al cerrarlo, al cambiar de hoja o al bajar por la página */
let pistaActiva = false;
function ocultaPista() {
  if (!pistaActiva) return;
  pistaActiva = false;
  $("#pista-buscar").hidden = true;
  window.removeEventListener("scroll", alDesplazarPista);
}
function alDesplazarPista() { if (window.scrollY > 220) ocultaPista(); }
function muestraPista() {
  pistaActiva = true;
  $("#pista-buscar").hidden = false;
  window.addEventListener("scroll", alDesplazarPista, {passive: true});
  setTimeout(ocultaPista, 25000);
}

/* ===================================================================== utilidades de hojas */
function siguiente(h) {
  const cont = $(`#h-${h} .siguiente`);
  if (!cont) return;
  const sig = cont.dataset.sig;
  cont.replaceChildren(el("p", {}, el("strong", {text: "Siguiente: " + NOMBRE_HOJA[sig] + ". "}), GANCHO[sig]),
    el("button", {class: "boton lleno", "data-ir": sig, text: "Ir a " + NOMBRE_HOJA[sig].toLowerCase()}));
}
function galerias(h) { for (const g of $$(`#h-${h} .galeria`)) galeria(g); }
function cifras(cont, items) {
  cont.replaceChildren(...items.map(([n, d]) => el("div", {class: "cifra"}, el("div", {class: "n", text: n}), el("div", {class: "d", text: d}))));
}
const desdeDict = (o, f = k => String(k)) => Object.entries(o || {}).map(([k, v]) => [f(k), v]).sort((a, b) => a[0] < b[0] ? -1 : 1);
const GRIS = "#7d838c", ROJO = "#9e1b32", EBRO = "#127a63", VERDE = "#127a63", ORO = "#b8860b";

/* ===================================================================== hojas */
const INICIO = {};

INICIO.inicio = () => {
  new Mapa($("#mapa-inicio"), {indicadores: ["renta_uc"], niveles: false, alto: 0.8, compacto: true, revelar: true});
  $("#claves-inicio").replaceChildren(...CLAVES.map(([t, d, h]) => el("li", {}, el("b", {text: t}), el("span", {text: d + " "}),
    el("a", {href: "#" + h, "data-ir": h, text: "Ver " + NOMBRE_HOJA[h].toLowerCase()}))));
  siguiente("inicio");
};

INICIO.fuentes = () => {
  // recorrido de una compraventa
  const rec = $("#recorrido"), det = $("#etapa-det");
  function marca(i) {
    $$(".etapa", rec).forEach((b, j) => b.setAttribute("aria-pressed", i === j ? "true" : "false"));
    det.replaceChildren(el("strong", {text: ETAPAS[i].e + ". "}), ETAPAS[i].txt);
  }
  rec.replaceChildren(...ETAPAS.map((e, i) => el("button", {class: "etapa", "aria-pressed": "false", onclick: () => marca(i)},
    el("span", {class: "e1", text: `${i + 1}.º momento`}), el("span", {class: "e2", text: e.t}), el("span", {class: "e3", text: e.d}))));
  marca(0);
  lineas($("#g-comp"), {titulo: "El mismo ciclo, tres intensidades", sub: "La Rioja, precio de la vivienda según tres fuentes (media de 2015 = 100)", ref: 100,
    series: [{nombre: "IPV (INE)", color: ROJO, datos: R.comp.map(d => [d[0], d[1]])},
      {nombre: "Valor tasado (MIVAU)", color: EBRO, datos: R.comp.map(d => [d[0], d[2]])},
      {nombre: "Valor medio escriturado (MIVAU)", color: GRIS, ancho: 1.4, datos: R.comp.map(d => [d[0], d[3]])}],
    fmt: v => num(v, 1), fuente: "elaboración propia a partir de INE (IPV) y MIVAU (valor tasado y transacciones inmobiliarias)."});
  // alquiler según dos fuentes
  const anios = d3.range(2015, 2025);
  lineas($("#g-alq-fuentes"), {titulo: "Logroño: alquiler según dos fuentes", sub: "2015 = 100", tipoX: "a", ref: 100,
    series: [{nombre: "SERPAVI (mediana, MIVAU)", color: ROJO, datos: anios.map(a => [String(a), 100 * LOG.alq[a] / LOG.alq[2015]])},
      {nombre: "IPVA (índice del INE)", color: EBRO, datos: anios.map(a => [String(a), LOG.ipva[a]])}],
    fmt: v => num(v, 1), fuente: "elaboración propia a partir de INE (IPVA) y MIVAU (SERPAVI)."});
  cifras($("#cifras-alq"), [[`+${num(alqLog.s, 1)} %`, "subida del alquiler de Logroño entre 2015 y 2024 según la mediana de SERPAVI"],
    [`+${num(alqLog.i, 1)} %`, "subida en el mismo periodo según el índice del INE (IPVA)"]]);
  // catálogo
  const cat = DATOS.catalogo.slice();
  cat.push({bloque: "Fuentes geográficas", corto: "Ruido", organismo: "MITECO", fuente: "Mapas estratégicos de ruido (descartada)", procedencia: "Modelos de ruido de las administraciones",
    mide: "Niveles de ruido en las aglomeraciones y grandes ejes", gran_territorial: "Polígono", gran_temporal: "Fase (quinquenal)", publicacion: "Por fases", cobertura: "Aglomeraciones de más de 100.000 hab.",
    periodo: "3.ª fase", acceso: "Descarga por fases", licencia: "Descartada: no incluye polígonos de Logroño"});
  const bloques = Array.from(new Set(cat.map(r => r.bloque)));
  const ctl = $("#filtros-catalogo");
  const sb = el("select", {class: "sel", id: "f-bloque"}, el("option", {value: "", text: "Todas las procedencias"}), ...bloques.map(b => el("option", {value: b, text: b})));
  const tx = el("input", {type: "search", class: "sel", id: "f-texto", placeholder: "Buscar en el catálogo", style: {background: "#fff", paddingRight: "10px", minWidth: "220px"}});
  ctl.append(el("label", {for: "f-bloque", text: "Procedencia"}), sb, el("label", {for: "f-texto", class: "oculto", text: "Buscar en el catálogo"}), tx);
  const t = tablaOrdenable($("#tabla-catalogo"), {filas: cat, columnas: [
    {k: "corto", t: "Fuente"}, {k: "organismo", t: "Organismo"}, {k: "mide", t: "Qué mide"}, {k: "gran_territorial", t: "Detalle territorial"},
    {k: "gran_temporal", t: "Detalle temporal"}, {k: "periodo", t: "Periodo"}, {k: "acceso", t: "Acceso"}, {k: "licencia", t: "Condiciones de uso"}]});
  const filtra = () => {
    const b = sb.value, q = tx.value.toLowerCase();
    t.setFilas(cat.filter(r => (!b || r.bloque === b) && (!q || Object.values(r).join(" ").toLowerCase().includes(q))));
  };
  sb.addEventListener("change", filtra); tx.addEventListener("input", filtra);
  galerias("fuentes"); siguiente("fuentes");
};

INICIO.comprar = () => {
  const ctl = $("#filtro-tiempo");
  const opciones = [["Desde 2004", new Date(2004, 0, 1)], ["Desde 2015", new Date(2015, 0, 1)], ["Últimos cinco años", new Date(new Date().getFullYear() - 5, 0, 1)]];
  let desde = opciones[0][1];
  const seg = el("div", {class: "segmentado", role: "group", "aria-label": "Periodo de los gráficos"});
  opciones.forEach(([t, d], i) => seg.append(el("button", {"aria-pressed": i === 0 ? "true" : "false", text: t, onclick: ev => {
    desde = d; $$("button", seg).forEach(b => b.setAttribute("aria-pressed", b === ev.target ? "true" : "false")); pinta();
  }})));
  ctl.append(el("span", {class: "recuento", text: "Periodo de los gráficos de esta hoja"}), seg);
  function pinta() {
    lineas($("#g-ipv"), {titulo: "Índice de Precios de Vivienda", sub: "2025 = 100", desde, ref: 100,
      series: [{nombre: "La Rioja", color: ROJO, datos: R.ipv_rioja}, {nombre: "España", color: GRIS, datos: R.ipv_espana}], fuente: "INE (IPV)."});
    const rank = R.ipv_rank.slice().sort((a, b) => b[1] - a[1]);
    const tr = R.ipv_rank_t.replace(/(\d{4})T(\d)/, "$2.º trimestre de $1");
    barrasH($("#g-ipv-ccaa"), {titulo: "Variación anual del IPV por comunidad", sub: tr + " (%)", fmt: v => num(v, 1) + NBSP + "%",
      datos: rank.map(([k, v]) => ({k, etq: k, v, color: k === "La Rioja" ? ROJO : k === "España" ? "#4a5059" : "#c9cdd2"})), fila: 19, margenIzq: 130, fuente: "INE (IPV)."});
    lineas($("#g-ipv-nu"), {titulo: "La Rioja: vivienda nueva y de segunda mano", sub: "IPV, 2025 = 100", desde, ref: 100,
      series: [{nombre: "Nueva", color: ROJO, datos: R.ipv_nueva}, {nombre: "Segunda mano", color: EBRO, datos: R.ipv_usada}], fuente: "INE (IPV)."});
    lineas($("#g-vt"), {titulo: "Valor tasado medio de la vivienda libre", sub: "€/m²", desde, fmt: v => num(v, 0) + NBSP + "€/m²",
      series: [{nombre: "Logroño", color: ROJO, datos: R.vt_logrono}, {nombre: "La Rioja", color: EBRO, datos: R.vt_rioja}, {nombre: "España", color: GRIS, datos: R.vt_espana}], fuente: "MIVAU."});
    lineas($("#g-etdp"), {titulo: "Compraventas de viviendas inscritas", sub: "La Rioja, suma de los últimos 12 meses", desde, tipoX: "m", cero: true, fmt: v => num(v, 0),
      series: [{nombre: "La Rioja", color: ROJO, datos: R.etdp_12}], fuente: "INE (Estadística de Transmisiones de Derechos de la Propiedad)."});
    const anios = R.etdp_nueva.map(d => d[0]).filter(a => parseT(a) >= desde);
    const dn = Object.fromEntries(R.etdp_nueva), du = Object.fromEntries(R.etdp_usada);
    columnas($("#g-etdp-anual"), {titulo: "Compraventas inscritas por año", sub: anios.length ? `La Rioja, de ${anios[0]} a ${anios[anios.length - 1]}` : "La Rioja", categorias: anios,
      series: [{nombre: "Vivienda usada", color: EBRO, valores: anios.map(a => du[a] ?? null)}, {nombre: "Vivienda nueva", color: ROJO, valores: anios.map(a => dn[a] ?? null)}],
      fuente: "INE (ETDP)."});
    // las dos series en sumas de doce meses: la notarial es trimestral y la registral, mensual
    const m12 = R.etdp_12;
    lineas($("#g-notaria-registro"), {titulo: "Notaría y registro", sub: "La Rioja, compraventas en los últimos 12 meses", desde, tipoX: "m", cero: true, fmt: v => num(v, 0),
      series: [{nombre: "Escrituradas (notaría, MIVAU)", color: EBRO, datos: sumaMovil4(R.trans_rioja).map(([t, v]) => [trimAMes(t), v])},
        {nombre: "Inscritas (registro, INE)", color: ROJO, datos: m12}],
      fuente: "elaboración propia a partir de MIVAU (transacciones inmobiliarias) e INE (ETDP)."});
    lineas($("#g-trans-valor"), {titulo: "Valor medio de la vivienda libre escriturada", sub: "Euros por vivienda", desde, fmt: v => eur(v),
      series: [{nombre: "La Rioja", color: ROJO, datos: R.trans_valor_rioja}, {nombre: "España", color: GRIS, datos: R.trans_valor_espana}], fuente: "MIVAU (transacciones inmobiliarias)."});
    lineas($("#g-hip"), {titulo: "Hipotecas sobre viviendas", sub: "La Rioja, suma de los últimos 12 meses", desde, tipoX: "m", cero: true, fmt: v => num(v, 0),
      series: [{nombre: "La Rioja", color: ROJO, datos: R.hip_12}], fuente: "INE (Estadística de Hipotecas)."});
    lineas($("#g-hip-imp"), {titulo: "Importe medio por hipoteca", sub: "La Rioja, media de los últimos 12 meses", desde, tipoX: "m", fmt: v => eur(v),
      series: [{nombre: "La Rioja", color: ROJO, datos: R.hip_imp}], fuente: "INE (Estadística de Hipotecas)."});
    lineas($("#g-tipos"), {titulo: "Tipos de interés", sub: "Porcentaje anual", desde, tipoX: "m", cero: true, fmt: v => num(v, 2) + NBSP + "%",
      series: [{nombre: "Préstamos para vivienda, nuevas operaciones (España)", color: ROJO, datos: R.tipo_vivienda}, {nombre: "Euríbor a un año", color: EBRO, datos: R.euribor}],
      fuente: "Banco de España y Banco Central Europeo."});
    lineas($("#g-suelo"), {titulo: "Precio medio del suelo urbano", sub: "€/m²", desde, fmt: v => num(v, 0) + NBSP + "€/m²",
      series: [{nombre: "La Rioja", color: ROJO, datos: R.suelo_rioja}, {nombre: "España", color: GRIS, datos: R.suelo_espana}], fuente: "MIVAU (precios de suelo urbano)."});
    lineas($("#g-hpi"), {titulo: "Precio de la vivienda: España y Unión Europea", sub: "Variación anual (%)", desde, ref: 0, fmt: v => num(v, 1) + NBSP + "%",
      series: [{nombre: "España", color: ROJO, datos: R.hpi_es}, {nombre: "Unión Europea", color: GRIS, datos: R.hpi_ue}], fuente: "Eurostat (House Price Index)."});
  }
  pinta();
  const ue = ultimo(R.hpi_ue), es = ultimo(R.hpi_es);
  $("#txt-hpi").textContent = `Según Eurostat, en el ${etiquetaT(parseT(es[0]), "t")} los precios de la vivienda subían un ${num(es[1], 1)} % interanual en España, frente al ${num(ue[1], 1)} % del conjunto de la Unión Europea. Estas bases de datos internacionales no bajan del nivel nacional: sirven para situar a España, no a La Rioja.`;
  galerias("comprar"); siguiente("comprar");
};
function sumaMovil4(s) {
  const out = [];
  for (let i = 3; i < s.length; i++) out.push([s[i][0], s[i][1] + s[i - 1][1] + s[i - 2][1] + s[i - 3][1]]);
  return out;
}
function trimAMes(t) { const d = parseT(t); return `${d.getFullYear()}-${String(d.getMonth() + 3).padStart(2, "0")}`; }

/* ---------------------------------------------------- municipios */
const MUN = {cod: "26089", set(c) { this.cod = c; const s = $("#sel-mun"); if (s) s.value = c; this.pinta && this.pinta(); }};
INICIO.alquilar = () => {
  const s = $("#sel-mun");
  const mun = DATOS.municipios.slice().sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  s.replaceChildren(...mun.map(m => el("option", {value: m.cod, text: m.nombre})));
  s.value = MUN.cod;
  s.addEventListener("change", () => MUN.set(s.value));
  const porCod = new Map(DATOS.municipios.map(m => [m.cod, m]));
  const ultAlq = 2024, ultRenta = 2023;
  const conCenso = DATOS.municipios.filter(m => m.censo);
  MUN.pinta = () => {
    const m = porCod.get(MUN.cod);
    $("#mun-titulo").textContent = m.nombre;
    const it = [];
    if (m.renta && m.renta[ultRenta]) {
      const orden = DATOS.municipios.filter(x => x.renta && x.renta[ultRenta]).sort((a, b) => b.renta[ultRenta] - a.renta[ultRenta]);
      it.push([eur(m.renta[ultRenta]), `renta media por unidad de consumo en ${ultRenta}; puesto ${orden.indexOf(m) + 1} de ${orden.length} municipios`]);
    }
    if (m.alq && m.alq[ultAlq]) it.push([num(m.alq[ultAlq], 2) + NBSP + "€/m²", `alquiler mediano de los pisos en ${ultAlq} (SERPAVI)`]);
    else it.push(["Sin dato", "de alquiler: SERPAVI solo publica municipios con suficientes contratos"]);
    if (m.trans) { const a = Math.max(...Object.keys(m.trans).map(Number)); it.push([num(m.trans[a], 0), `compraventas de vivienda escrituradas en ${a}`]); }
    if (m.censo) it.push([pct(m.censo.pct_vacias), `viviendas vacías en el censo de 2021 (y ${pct(m.censo.pct_esporadico)} de uso esporádico)`]);
    cifras($("#mun-cifras"), it.slice(0, 4));
    const ref = m.cod === "26089" ? [] : [{nombre: "Logroño", color: GRIS, datos: desdeDict(LOG.alq)}];
    if (m.alq) lineas($("#g-mun-alq"), {titulo: "Alquiler mediano de los pisos", sub: "€/m² al mes (SERPAVI)", tipoX: "a", fmt: v => num(v, 2) + NBSP + "€",
      series: [{nombre: m.nombre, color: ROJO, datos: desdeDict(m.alq)}, ...ref], fuente: "MIVAU (SERPAVI)."});
    else $("#g-mun-alq").replaceChildren(el("p", {class: "titulo-g", text: "Alquiler mediano de los pisos"}), el("p", {class: "recuento", text: "SERPAVI no publica este municipio: tiene menos contratos declarados de los necesarios."}));
    lineas($("#g-mun-renta"), {titulo: "Renta media por unidad de consumo", sub: "Euros al año (ADRH)", tipoX: "a", fmt: v => eur(v),
      series: [{nombre: m.nombre, color: ROJO, datos: desdeDict(m.renta)}, ...(m.cod === "26089" ? [] : [{nombre: "Logroño", color: GRIS, datos: desdeDict(LOG.renta)}])], fuente: "INE (ADRH)."});
    const at = Object.keys(m.trans || {}).sort();
    if (at.length) columnas($("#g-mun-trans"), {titulo: "Compraventas escrituradas por año", sub: `Viviendas, de ${at[0]} a ${at[at.length - 1]}`, categorias: at, series: [{nombre: m.nombre, color: ROJO, valores: at.map(a => m.trans[a])}], fuente: "MIVAU (transacciones inmobiliarias)."});
    else $("#g-mun-trans").replaceChildren(el("p", {class: "titulo-g", text: "Compraventas escrituradas por año"}), el("p", {class: "recuento", text: "Sin dato para este municipio."}));
    const vut = desdeDict(m.vut, k => k.replace(/(\d{4})M(\d{2})/, "$1-$2"));
    if (vut.length) lineas($("#g-mun-vut"), {titulo: "Viviendas turísticas", sub: "Número (estadística experimental del INE)", tipoX: "m", cero: true, fmt: v => num(v, 0),
      series: [{nombre: m.nombre, color: ROJO, datos: vut}], fuente: "INE (viviendas turísticas, experimental)."});
    else $("#g-mun-vut").replaceChildren(el("p", {class: "titulo-g", text: "Viviendas turísticas"}), el("p", {class: "recuento", text: "Sin dato para este municipio."}));
    const conAlq = DATOS.municipios.filter(x => x.alq && x.alq[ultAlq]).sort((a, b) => b.alq[ultAlq] - a.alq[ultAlq]);
    barrasH($("#g-rank-alq"), {titulo: `Alquiler mediano por municipio, ${ultAlq}`, sub: "€/m² al mes, pisos. Pulsa un municipio para ver su ficha", fmt: v => num(v, 2) + NBSP + "€",
      datos: conAlq.map(x => ({k: x.cod, etq: x.nombre, v: x.alq[ultAlq]})), destacar: new Set([m.cod]), alPulsar: k => MUN.set(k), fila: 19, margenIzq: 170, fuente: "MIVAU (SERPAVI)."});
    const rr = conCenso.concat(conCenso.includes(m) || !m.renta ? [] : [m]).filter(x => x.renta && x.renta[ultRenta]).sort((a, b) => b.renta[ultRenta] - a.renta[ultRenta]);
    barrasH($("#g-rank-renta"), {titulo: `Renta media por unidad de consumo, ${ultRenta}`, sub: "Municipios de más de 1.000 habitantes y el seleccionado", fmt: v => eur(v),
      datos: rr.map(x => ({k: x.cod, etq: x.nombre, v: x.renta[ultRenta]})), destacar: new Set([m.cod]), alPulsar: k => MUN.set(k), fila: 19, margenIzq: 170, fuente: "INE (ADRH)."});
    const vv = conCenso.filter(x => x.cod !== "26999").sort((a, b) => b.censo.pct_vacias - a.censo.pct_vacias);
    barrasH($("#g-rank-vacias"), {titulo: "Viviendas vacías en 2021", sub: "Porcentaje del total de viviendas, municipios de más de 1.000 habitantes", fmt: v => pct(v),
      datos: vv.map(x => ({k: x.cod, etq: x.nombre, v: x.censo.pct_vacias, nota: `Uso esporádico: ${pct(x.censo.pct_esporadico)}`})), destacar: new Set([m.cod]), alPulsar: k => MUN.set(k), fila: 19, margenIzq: 170,
      fuente: "INE (Censo de Población y Viviendas 2021)."});
  };
  MUN.pinta();
  lineas($("#g-ipc-alq"), {titulo: "España: alquiler de vivienda en el IPC", sub: "Variación anual (%)", tipoX: "m", ref: 0, fmt: v => num(v, 1) + NBSP + "%",
    series: [{nombre: "Alquiler de vivienda (IPC)", color: ROJO, datos: R.ipc_alq}], fuente: "INE (IPC)."});
  lineas($("#g-vut-rioja"), {titulo: "La Rioja: viviendas turísticas", sub: "Número de viviendas (estadística experimental)", tipoX: "m", fmt: v => num(v, 0),
    series: [{nombre: "La Rioja", color: ROJO, datos: R.vut_rioja.map(([p, v]) => [p.replace(/(\d{4})M(\d{2})/, "$1-$2"), v])}], fuente: "INE (viviendas turísticas, experimental)."});
  galerias("alquilar"); siguiente("alquilar");
};

/* ---------------------------------------------------- Logroño */
const SP = SECC.map(f => f.properties);
function ols(xs, ys) {
  const mx = d3.mean(xs), my = d3.mean(ys);
  const b = d3.sum(xs.map((x, i) => (x - mx) * (ys[i] - my))) / d3.sum(xs.map(x => (x - mx) ** 2));
  return [my - b * mx, b];
}
function correl(xs, ys) {
  const mx = d3.mean(xs), my = d3.mean(ys);
  return d3.sum(xs.map((x, i) => (x - mx) * (ys[i] - my))) / Math.sqrt(d3.sum(xs.map(x => (x - mx) ** 2)) * d3.sum(ys.map(y => (y - my) ** 2)));
}
function tipSeccion(p, filas) {
  return el("div", {}, el("div", {class: "tt", text: `Sección ${p.num} (${p.sec})`}), el("div", {class: "nota", text: p.zona, style: {marginTop: 0, marginBottom: "4px"}}),
    ...filas.map(([k, v]) => tipFila(k, v, null)), el("div", {class: "nota", text: "Pulsa para seleccionarla"}));
}
const resaltaSel = p => new Set(miembros(ESTADO.sel)).has(p.num);

INICIO.renta = () => {
  new Mapa($("#mapa-renta"), {indicadores: ["renta_uc", "alquiler_m2", "renta_hogar"]});
  new Mapa($("#mapa-lisa"), {indicadores: ["lisa_r", "lisa_a"], niveles: false});
  const nLR = SP.filter(p => p.lisa_r > 0).length, nLA = SP.filter(p => p.lisa_a > 0).length;
  cifras($("#cifras-lisa"), [[String(nLR), "secciones en agrupaciones significativas de la renta"], [String(nLA), "secciones en agrupaciones significativas del alquiler"], ["unas 5", "podrían salir por puro azar con 109 pruebas"]]);
  ficha($("#ficha-renta"), {filas: ["renta_uc", "renta_hogar", "alquiler_m2", "renta_relativa", "lisa_r", "lisa_a"], series: true,
    lectura: (sel, p) => {
      if (!sel || sel.tipo !== "s") return null;
      const r = LISA[p.lisa_r][0].toLowerCase(), a = LISA[p.lisa_a][0].toLowerCase();
      return `En renta, esta sección está ${p.renta_relativa >= 100 ? num(p.renta_relativa - 100, 0) + " puntos por encima" : num(100 - p.renta_relativa, 0) + " puntos por debajo"} de la media de Logroño. En el mapa de agrupaciones de la renta aparece como «${r}», y en el del alquiler, como «${a}».`;
    }});
  const I = DATOS.moran.renta_uc;
  const dm = dispersion($("#g-moran"), {titulo: "Cada sección frente a sus vecinas", sub: `Renta por unidad de consumo de 2023, valores tipificados. Pendiente (I de Moran): ${num(I, 2)}`,
    puntos: SP.map(p => ({x: p.zr, y: p.lr, num: p.num, p})), recta: [0, I], ceros: true, etqX: "Renta de la sección", etqY: "Media de las vecinas",
    cuadrantes: [{x: "d", y: "a", t: "Alto rodeado de alto"}, {x: "i", y: "b", t: "Bajo rodeado de bajo"}],
    tip: q => tipSeccion(q.p, [["Renta u. c.", eur(q.p.renta_uc)], ["Agrupación", LISA[q.p.lisa_r][0]]]), alPulsar: q => seleccionar({tipo: "s", id: q.num}),
    resaltar: q => resaltaSel(q.p), color: ROJO, fuente: "elaboración propia a partir de INE (ADRH), 2023. Vecinas: secciones que comparten algún punto del borde."});
  const xs = SP.map(p => p.renta_hogar), ys = SP.map(p => p.alquiler_m2);
  const dr = dispersion($("#g-renta-alq"), {titulo: "Renta y alquiler van juntos, pero poco", sub: `Cada punto es una sección, con datos de 2023. Correlación: ${num(correl(xs, ys), 2)}`,
    puntos: SP.map(p => ({x: p.renta_hogar, y: p.alquiler_m2, num: p.num, p})), recta: ols(xs, ys), etqX: "Renta neta media por hogar (€)", etqY: "Alquiler (€/m²)",
    fmtEjeX: v => num(v / 1000, 0) + " mil", fmtEjeY: v => num(v, 1),
    tip: q => tipSeccion(q.p, [["Renta por hogar", eur(q.p.renta_hogar)], ["Alquiler", num(q.p.alquiler_m2, 2) + " €/m²"]]), alPulsar: q => seleccionar({tipo: "s", id: q.num}),
    resaltar: q => resaltaSel(q.p), fuente: "elaboración propia a partir de INE (ADRH) y MIVAU (SERPAVI), 2023."});
  alSeleccionar(() => { dm.refrescar(); dr.refrescar(); });
  galerias("renta"); siguiente("renta");
};

const IND_POB = ["poblacion", "edad_media", "pct_65", "pct_menores", "pct_extranjera", "tam_hogar", "pct_unipersonal", "gini", "anio_medio", "pct_antes_1980", "viv_por_edificio", "densidad_300", "pct_no_principal", "viviendas_cat"];
INICIO.poblacion = () => {
  new Mapa($("#mapa-poblacion"), {indicadores: IND_POB, ind: "pct_65"});
  ficha($("#ficha-poblacion"), {filas: ["poblacion", "edad_media", "pct_65", "pct_menores", "pct_extranjera", "tam_hogar", "pct_unipersonal", "anio_medio", "pct_antes_1980", "viv_por_edificio", "densidad_300", "pct_no_principal"]});
  tiras($("#tiras-poblacion"), ["edad_media", "pct_65", "pct_extranjera", "tam_hogar", "anio_medio", "pct_antes_1980", "densidad_300", "pct_no_principal"]);
  galerias("poblacion"); siguiente("poblacion");
};

INICIO.servicios = () => {
  new Mapa($("#mapa-servicios"), {indicadores: ["d_basicos", "servicios_500m", "d_centro_salud", "d_supermercado", "d_colegio", "d_farmacia", "d_parada_bus", "d_parque", "arbolado_300"]});
  ficha($("#ficha-servicios"), {filas: ["d_basicos", "servicios_500m", "d_supermercado", "d_centro_salud", "d_colegio", "d_farmacia", "d_parada_bus", "d_parque", "arbolado_300"],
    lectura: (sel, p) => sel && sel.tipo === "s" ? `Esta sección está en el ${p.q}.º quintil de renta de Logroño (1.º, el 20 % de la población con menos renta).` : null});
  // acceso: barras anidadas
  const cont = $("#g-acceso");
  const lienzo = marcoGrafico(cont, {titulo: "Viviendas con cada servicio cerca", sub: "Porcentaje de las viviendas de Logroño. Servicios, calles y edificios con datos de " + ANIO_GEO, fuente: "elaboración propia a partir de la Dirección General del Catastro y © colaboradores de OpenStreetMap (datos obtenidos en " + FECHA_GEO + "). Distancias a pie por la red peatonal.",
    leyenda: [{nombre: "a menos de 300 m", color: "#5c1020", tipo: "caja"}, {nombre: "a menos de 500 m (umbral del trabajo)", color: "#d9687c", tipo: "caja"}, {nombre: "a menos de 1 km (referencia de 15 minutos)", color: "#f3cbd3", tipo: "caja"}]});
  alRedimensionar(lienzo, ancho => {
    lienzo.replaceChildren();
    const estrecho = ancho < 520;
    const datos = DATOS.acceso, fila = estrecho ? 48 : 34, m = estrecho ? {t: 4, r: 104, b: 22, l: 4} : {t: 4, r: 112, b: 22, l: Math.min(170, ancho * .32)};
    const nt = ancho - m.l - m.r < 220 ? 3 : 5;
    const alto = m.t + m.b + datos.length * fila;
    const svg = d3.select(lienzo).append("svg").attr("viewBox", `0 0 ${ancho} ${alto}`).attr("role", "img").attr("aria-label", "Viviendas con cada servicio cerca");
    const x = d3.scaleLinear().domain([0, 100]).range([m.l, ancho - m.r]);
    svg.append("g").attr("class", "rejilla-g").attr("transform", `translate(0,${alto - m.b})`).call(d3.axisBottom(x).ticks(nt).tickSize(-(alto - m.t - m.b)).tickFormat(""));
    svg.append("g").attr("class", "eje").attr("transform", `translate(0,${alto - m.b})`).call(d3.axisBottom(x).ticks(nt).tickSizeOuter(0).tickFormat(v => v + " %"));
    datos.forEach((d, i) => {
      const y = m.t + i * fila + (estrecho ? 21 : 7), h = 18;
      const g = svg.append("g").style("cursor", "default")
        .on("pointermove", ev => tipMostrar(ev, el("div", {}, el("div", {class: "tt", text: d[0]}), tipFila("Distancia mediana", num(d[1], 0) + " m", null),
          tipFila("A menos de 300 m", pct(d[2]), "#5c1020", false), tipFila("A menos de 500 m", pct(d[3]), "#d9687c", false), tipFila("A menos de 1 km", pct(d[4]), "#f3cbd3", false))))
        .on("pointerleave", tipOcultar);
      g.append("rect").attr("x", m.l).attr("y", y).attr("width", x(d[4]) - m.l).attr("height", h).attr("rx", 3).attr("fill", "#f3cbd3");
      g.append("rect").attr("x", m.l).attr("y", y).attr("width", x(d[3]) - m.l).attr("height", h).attr("rx", 3).attr("fill", "#d9687c");
      g.append("rect").attr("x", m.l).attr("y", y).attr("width", x(d[2]) - m.l).attr("height", h).attr("rx", 3).attr("fill", "#5c1020");
      g.append("text").attr("class", "etq-dato").attr("x", estrecho ? m.l : m.l - 8).attr("y", estrecho ? y - 6 : y + 13).attr("text-anchor", estrecho ? "start" : "end").style("fill", "#1d2127").text(d[0]);
      g.append("text").attr("class", "etq-dato").attr("x", x(d[4]) + 6).attr("y", y + 13).text("mediana " + num(d[1], 0) + " m");
      if (x(d[3]) - x(d[2]) > 40) g.append("text").attr("class", "etq-dato").attr("x", x(d[3]) - 5).attr("y", y + 13).attr("text-anchor", "end").style("fill", "#fff").text(num(d[3], 0) + " %");
    });
  });
  // quintiles
  const contQ = $("#g-quintiles");
  const colQ = ["#f3cbd3", "#e79aa8", "#d9687c", "#9e1b32", "#5c1020"];
  const lienzoQ = marcoGrafico(contQ, {titulo: "Viviendas cerca de cada servicio según la renta de su sección", sub: "Porcentaje de las viviendas de cada quintil de renta. Renta de 2023; servicios y parques, " + ANIO_GEO + "; arbolado, 2021 (satélite)",
    leyenda: [1, 2, 3, 4, 5].map(q => ({nombre: q === 1 ? "1.º quintil (menor renta)" : q === 5 ? "5.º (mayor renta)" : q + ".º", color: colQ[q - 1], tipo: "caja"})),
    fuente: "elaboración propia a partir de INE (ADRH), Dirección General del Catastro, ESA WorldCover y © colaboradores de OpenStreetMap."});
  function dibujaQ(ancho) {
    lienzoQ.replaceChildren();
    const sel = ESTADO.sel, qSel = sel && sel.tipo === "s" ? POR_NUM.get(sel.id).properties.q : null;
    const estrecho = ancho < 520;
    const filas = DATOS.acceso_q.filas, banda = estrecho ? 86 : 70, m = estrecho ? {t: 4, r: 40, b: 22, l: 4} : {t: 4, r: 40, b: 22, l: Math.min(190, ancho * .36)};
    const nt = ancho - m.l - m.r < 220 ? 3 : 5;
    const alto = m.t + m.b + filas.length * banda;
    const svg = d3.select(lienzoQ).append("svg").attr("viewBox", `0 0 ${ancho} ${alto}`).attr("role", "img").attr("aria-label", "Viviendas cerca de cada servicio según la renta");
    const x = d3.scaleLinear().domain([0, 100]).range([m.l, ancho - m.r]);
    svg.append("g").attr("class", "rejilla-g").attr("transform", `translate(0,${alto - m.b})`).call(d3.axisBottom(x).ticks(nt).tickSize(-(alto - m.t - m.b)).tickFormat(""));
    svg.append("g").attr("class", "eje").attr("transform", `translate(0,${alto - m.b})`).call(d3.axisBottom(x).ticks(nt).tickSizeOuter(0).tickFormat(v => v + " %"));
    filas.forEach(([nombre, vals], i) => {
      const y0 = m.t + i * banda + (estrecho ? 20 : 4);
      const partes = nombre.match(/^(.*?)\s+(a menos de .*|en 300 m.*)$/) || [null, nombre, ""];
      if (estrecho) {
        const t = svg.append("text").attr("class", "etq-dato").attr("x", m.l).attr("y", y0 - 6).style("fill", "#1d2127");
        t.append("tspan").text(partes[1]);
        if (partes[2]) t.append("tspan").style("fill", "#6f7680").text(" " + partes[2]);
      } else {
        const t = svg.append("text").attr("class", "etq-dato").attr("x", m.l - 8).attr("y", y0 + 26).attr("text-anchor", "end").style("fill", "#1d2127");
        t.append("tspan").attr("x", m.l - 8).text(partes[1]);
        if (partes[2]) t.append("tspan").attr("x", m.l - 8).attr("dy", "1.2em").style("fill", "#6f7680").text(partes[2]);
      }
      vals.forEach((v, q) => {
        const y = y0 + q * 12;
        svg.append("rect").attr("x", m.l).attr("y", y).attr("width", Math.max(1, x(v) - m.l)).attr("height", 10).attr("rx", 2).attr("fill", colQ[q])
          .attr("stroke", qSel === q + 1 ? "#d39b00" : null).attr("stroke-width", qSel === q + 1 ? 2.5 : null)
          .on("pointermove", ev => tipMostrar(ev, el("div", {}, el("div", {class: "tt", text: nombre}), tipFila(`${q + 1}.º quintil de renta`, pct(v), colQ[q], false),
            el("div", {class: "nota", text: `Renta media del quintil: ${eur(DATOS.acceso_q.renta[q])}`}))))
          .on("pointerleave", tipOcultar);
        if (q === 0 || q === 4 || qSel === q + 1) svg.append("text").attr("class", "etq-dato").attr("x", x(v) + 4).attr("y", y + 9).style("font-size", "11px").text(pct(v, 0));
      });
    });
  }
  alRedimensionar(lienzoQ, dibujaQ);
  alSeleccionar(() => dibujaQ(lienzoQ.clientWidth));
  cifras($("#cifras-3030"), [["85 %", "de las viviendas tiene un parque de al menos una hectárea a menos de 300 m"], ["2 %", "tiene un 30 % de arbolado en 300 m según el satélite, que no ve bien los árboles de las calles: es un mínimo"], ["0,05", "correlación entre la renta y el arbolado medido por satélite"]]);
  galerias("servicios"); siguiente("servicios");
};

INICIO.tipos = () => {
  new Mapa($("#mapa-tipos"), {indicadores: ["perfil", "densidad_300", "anio_medio", "viv_por_edificio", "arbolado_300", "d_basicos"]});
  ficha($("#ficha-tipos"), {filas: ["perfil", "densidad_300", "anio_medio", "viv_por_edificio", "arbolado_300", "d_basicos", "renta_uc", "gini", "pct_extranjera", "pct_65", "alquiler_m2"],
    lectura: (sel, p) => sel && sel.tipo === "s" ? `Tipo de barrio: ${PERFIL[p.perfil][0].toLowerCase()}. Las medianas de su tipo están en la tabla de abajo.` : null});
  const pm = DATOS.perf_med;
  const filas = [
    ["Número de secciones", 1, v => num(v, 0), "n"], ["Población total", 1, v => num(v, 0), "poblacion"],
    ["Viviendas por ha en 300 m", 1, v => num(v, 0), "densidad_300"], ["Año medio de construcción", 1, v => anio(v), "anio_medio"],
    ["Viviendas por edificio", 1, v => num(v, 1), "viv_por_edificio"], ["Arbolado en 300 m (%)", 1, v => num(v, 1), "arbolado_300"],
    ["Distancia a servicios básicos (m)", 1, v => num(v, 0), "d_basicos"]];
  const kw = DATOS.kw;
  const rows = [
    ...filas.map(([t, , f, k]) => ({t, a: f(pm[1][k]), b: f(pm[3][k]), c: f(pm[2][k]), eta: null, grupo: "Entorno (lo que define los tipos)"})),
    ...kw.map(r => { const dec = r[0].includes("m²") ? 2 : r[0].includes("€") ? 0 : 1;
      return {t: r[0], a: num(r[1], dec), b: num(r[3], dec), c: num(r[2], dec), eta: r[4], p: r[5], grupo: "Población, renta y alquiler"}; }),
  ];
  const etaBarra = r => {
    if (r.eta === null) return el("span", {class: "recuento", text: "—"});
    const s = d3.create("svg").attr("viewBox", "0 0 120 14").attr("width", 120).attr("height", 14);
    s.append("rect").attr("x", 0).attr("y", 3).attr("width", 120).attr("height", 8).attr("rx", 2).attr("fill", "#eceef1");
    s.append("rect").attr("x", 0).attr("y", 3).attr("width", Math.max(2, 120 * r.eta / 0.4)).attr("height", 8).attr("rx", 2).attr("fill", r.p < 0.05 ? ROJO : "#c9cdd2");
    return el("span", {style: {display: "inline-flex", gap: "8px", alignItems: "center"}}, s.node(), num(r.eta, 2) + (r.p >= 0.05 ? " (no significativa)" : ""));
  };
  tablaOrdenable($("#tabla-kw"), {filas: rows, columnas: [
    {k: "t", t: "Indicador (mediana de las secciones)"},
    {k: "a", t: "Ciudad compacta", n: true}, {k: "b", t: "Ensanches recientes", n: true}, {k: "c", t: "Casco antiguo y periferia", n: true},
    {k: "eta", t: "Cuánto separa a los tipos (η²)", f: etaBarra, ayuda: "η² de Kruskal-Wallis: de 0 (nada) a 1 (todo). Se calcula por separado para cada indicador."}]});
  galerias("tipos"); siguiente("tipos");
};

INICIO.desigualdad = () => {
  const d = DATOS.desig;
  cifras($("#cifras-desig"), [[num(d.gini, 3), "índice de Gini de la renta entre secciones en 2023 (0 sería igualdad total)"],
    [num(d.cociente, 2) + " veces", "la renta del 20 % de la población de las secciones de más renta frente al 20 % de las de menos renta"],
    [num(100 - d.entre_distritos, 0) + " %", "de la desigualdad entre secciones está dentro de los distritos"],
    [eur(d.media_ciudad), "renta media por unidad de consumo de Logroño (2023)"]]);
  // Lorenz
  const contL = $("#g-lorenz");
  const lienzoL = marcoGrafico(contL, {titulo: "Curva de Lorenz", sub: "Porcentaje acumulado de la renta frente al de la población, ordenada por la renta de su sección (2023)",
    fuente: "elaboración propia a partir de INE (ADRH), 2023."});
  alRedimensionar(lienzoL, ancho => {
    lienzoL.replaceChildren();
    const lado = Math.min(ancho, 360), m = {t: 10, r: 10, b: 34, l: 44};
    const svg = d3.select(lienzoL).append("svg").attr("viewBox", `0 0 ${lado} ${lado}`).style("max-width", lado + "px").attr("role", "img").attr("aria-label", "Curva de Lorenz");
    const x = d3.scaleLinear().domain([0, 100]).range([m.l, lado - m.r]), y = d3.scaleLinear().domain([0, 100]).range([lado - m.b, m.t]);
    svg.append("g").attr("class", "rejilla-g").attr("transform", `translate(${m.l},0)`).call(d3.axisLeft(y).ticks(5).tickSize(-(lado - m.l - m.r)).tickFormat(""));
    svg.append("g").attr("class", "eje").attr("transform", `translate(${m.l},0)`).call(d3.axisLeft(y).ticks(5).tickSize(0).tickPadding(6).tickFormat(v => v + " %")).call(g => g.select(".domain").remove());
    svg.append("g").attr("class", "eje").attr("transform", `translate(0,${lado - m.b})`).call(d3.axisBottom(x).ticks(5).tickSizeOuter(0).tickFormat(v => v + " %"));
    svg.append("text").attr("class", "etq-dato").attr("x", lado - m.r).attr("y", lado - 4).attr("text-anchor", "end").text("población");
    svg.append("line").attr("x1", x(0)).attr("y1", y(0)).attr("x2", x(100)).attr("y2", y(100)).attr("stroke", "#9aa0a8").attr("stroke-width", 1);
    svg.append("text").attr("class", "etq-dato").attr("x", x(54)).attr("y", y(62)).attr("transform", `rotate(-45 ${x(54)} ${y(62)})`).text("igualdad total");
    const pts = d.lorenz.map(([p, l]) => [100 * p, 100 * l]);
    svg.append("path").datum(pts).attr("fill", "#9e1b32").attr("fill-opacity", .1).attr("d", d3.area().x(q => x(q[0])).y0(q => y(q[0])).y1(q => y(q[1])));
    svg.append("path").datum(pts).attr("fill", "none").attr("stroke", ROJO).attr("stroke-width", 2).attr("d", d3.line().x(q => x(q[0])).y(q => y(q[1])));
    const marca = svg.append("circle").attr("r", 5).attr("fill", ROJO).attr("stroke", "#fff").attr("stroke-width", 2).style("opacity", 0);
    svg.append("rect").attr("x", m.l).attr("y", m.t).attr("width", lado - m.l - m.r).attr("height", lado - m.t - m.b).attr("fill", "transparent")
      .on("pointermove", ev => {
        const px = Math.max(0, Math.min(100, x.invert(d3.pointer(ev)[0])));
        const ly = d3.scaleLinear().domain(pts.map(q => q[0])).range(pts.map(q => q[1]))(px);
        marca.attr("cx", x(px)).attr("cy", y(ly)).style("opacity", 1);
        tipMostrar(ev, el("div", {}, el("div", {class: "tt", text: `El ${num(px, 0)} % de la población con menos renta`}), tipFila("tiene", `el ${num(ly, 1)} % de la renta`, null)));
      }).on("pointerleave", () => { marca.style("opacity", 0); tipOcultar(); });
  });
  // Theil
  const contT = $("#g-theil");
  const lienzoT = marcoGrafico(contT, {titulo: "¿A qué escala está la desigualdad?", sub: "Reparto del índice de Theil entre secciones según la agrupación, con la renta de 2023",
    leyenda: [{nombre: "entre los grupos", color: ROJO, tipo: "caja"}, {nombre: "dentro de los grupos", color: "#f0b7c1", tipo: "caja"}],
    fuente: "elaboración propia a partir de INE (ADRH), 2023. La fila de barrios es un cálculo añadido en este panel; no figura en la memoria."});
  alRedimensionar(lienzoT, ancho => {
    lienzoT.replaceChildren();
    const filas = [["6 distritos censales", d.entre_distritos], ["3 tipos de barrio", d.entre_perfiles], ["28 barrios (añadido)", d.entre_barrios]];
    const fila = 46, m = {t: 4, r: 8, b: 4, l: Math.min(170, ancho * .34)}, alto = m.t + m.b + filas.length * fila;
    const svg = d3.select(lienzoT).append("svg").attr("viewBox", `0 0 ${ancho} ${alto}`).attr("role", "img").attr("aria-label", "Reparto del índice de Theil");
    const x = d3.scaleLinear().domain([0, 100]).range([m.l, ancho - m.r]);
    filas.forEach(([t, e], i) => {
      const y = m.t + i * fila + 8, h = 24;
      svg.append("text").attr("class", "etq-dato").attr("x", m.l - 8).attr("y", y + 16).attr("text-anchor", "end").style("fill", "#1d2127").text(t);
      svg.append("rect").attr("x", m.l).attr("y", y).attr("width", x(e) - m.l).attr("height", h).attr("rx", 3).attr("fill", ROJO);
      svg.append("rect").attr("x", x(e) + 2).attr("y", y).attr("width", Math.max(0, x(100) - x(e) - 2)).attr("height", h).attr("rx", 3).attr("fill", "#f0b7c1");
      const tE = num(e, 1) + " %", tD = num(100 - e, 1) + " %";
      if (x(e) - m.l > 50) svg.append("text").attr("class", "etq-dato").attr("x", m.l + 6).attr("y", y + 16).style("fill", "#fff").text(tE);
      else svg.append("text").attr("class", "etq-dato").attr("x", x(e) + 6).attr("y", y + 16).style("fill", "#1d2127").text(tE);
      svg.append("text").attr("class", "etq-dato").attr("x", x(100) - 6).attr("y", y + 16).attr("text-anchor", "end").style("fill", "#4a0d19").text(tD);
    });
  });
  new Mapa($("#mapa-desig"), {indicadores: ["renta_relativa", "gini", "p80p20"]});
  const xs = SP.map(p => p.anio_medio), ys = SP.map(p => p.gini);
  const dg = dispersion($("#g-gini-antig"), {titulo: "La desigualdad interna sigue a la antigüedad del barrio", sub: `Gini dentro de cada sección (2023) y año medio de construcción (Catastro, ${ANIO_GEO}). Correlación: ${num(correl(xs, ys), 2)}`,
    puntos: SP.map(p => ({x: p.anio_medio, y: p.gini, num: p.num, p})), recta: ols(xs, ys), etqX: "Año medio de construcción", etqY: "Gini dentro de la sección",
    fmtEjeX: v => String(Math.round(v)), fmtEjeY: v => num(v, 0),
    tip: q => tipSeccion(q.p, [["Gini", num(q.p.gini, 1)], ["Año medio", anio(q.p.anio_medio)], ["Renta u. c.", eur(q.p.renta_uc)]]), alPulsar: q => seleccionar({tipo: "s", id: q.num}),
    resaltar: q => resaltaSel(q.p), fuente: "elaboración propia a partir de INE (ADRH) y Dirección General del Catastro (datos obtenidos en " + FECHA_GEO + ")."});
  alSeleccionar(() => dg.refrescar());
  galerias("desigualdad"); siguiente("desigualdad");
};

/* ---------------------------------------------------- explorador */
INICIO.explorador = () => {
  const GRUPOS = {
    "Renta y alquiler": ["renta_uc", "renta_hogar", "renta_relativa", "alquiler_m2", "gini", "p80p20"],
    "Población": ["poblacion", "edad_media", "pct_65", "pct_menores", "pct_extranjera", "tam_hogar", "pct_unipersonal"],
    "Viviendas y edificios": ["viviendas_cat", "anio_medio", "pct_antes_1980", "viv_por_edificio", "densidad_300", "pct_no_principal"],
    "Servicios y verde": ["d_basicos", "servicios_500m", "d_centro_salud", "d_supermercado", "d_colegio", "d_farmacia", "d_parada_bus", "d_parque", "arbolado_300"],
  };
  let nivel = "s", grupo = "Renta y alquiler";
  const ctl = $("#ctl-explorador");
  const seg = el("div", {class: "segmentado", role: "group", "aria-label": "Unidad de la tabla"});
  for (const [n, t] of [["s", "Secciones (109)"], ["b", "Barrios (28)"], ["d", "Distritos (6)"]]) seg.append(el("button", {"data-n": n, "aria-pressed": n === nivel ? "true" : "false", text: t,
    onclick: () => { nivel = n; $$("button", seg).forEach(b => b.setAttribute("aria-pressed", b.dataset.n === n ? "true" : "false")); fDis.disabled = fPer.disabled = fBar.disabled = n !== "s"; pinta(); }}));
  const sGr = el("select", {class: "sel", id: "x-grupo"}, ...Object.keys(GRUPOS).map(g => el("option", {value: g, text: g})));
  const fTx = el("input", {type: "search", class: "sel", id: "x-texto", placeholder: "Buscar por número, código o barrio", style: {background: "#fff", minWidth: "220px", paddingRight: "10px"}});
  const fDis = el("select", {class: "sel", id: "x-dis"}, el("option", {value: "", text: "Todos los distritos"}), ...DIST.map(f => el("option", {value: f.properties.id, text: f.properties.nombre})));
  const fPer = el("select", {class: "sel", id: "x-per"}, el("option", {value: "", text: "Todos los tipos de barrio"}), ...[1, 3, 2].map(k => el("option", {value: k, text: PERFIL[k][0]})));
  const fBar = el("select", {class: "sel", id: "x-bar"}, el("option", {value: "", text: "Todos los barrios"}), ...BARR.map(f => f.properties.nombre).sort((a, b) => a.localeCompare(b, "es")).map(b => el("option", {value: b, text: b})));
  ctl.append(seg, el("label", {for: "x-grupo", text: "Columnas"}), sGr, el("label", {class: "oculto", for: "x-texto", text: "Buscar"}), fTx,
    el("label", {class: "oculto", for: "x-dis", text: "Distrito"}), fDis, el("label", {class: "oculto", for: "x-per", text: "Tipo de barrio"}), fPer, el("label", {class: "oculto", for: "x-bar", text: "Barrio"}), fBar);
  const quita = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  let tabla = null;
  function pinta() {
    const cols = GRUPOS[grupo];
    const base = nivel === "s" ? SP : (nivel === "b" ? BARR : DIST).map(f => f.properties);
    const q = quita(fTx.value.trim());
    const filas = base.filter(p => {
      if (nivel === "s") {
        if (fDis.value && p.dis !== fDis.value) return false;
        if (fPer.value && String(p.perfil) !== fPer.value) return false;
        if (fBar.value && p.barrio !== fBar.value) return false;
        return !q || quita(`${p.num} ${p.sec} ${p.cod} ${p.zona}`).includes(q);
      }
      return !q || quita(p.nombre).includes(q);
    });
    const ident = nivel === "s"
      ? [{k: "num", t: "N.º", n: true}, {k: "sec", t: "Sección"}, {k: "zona", t: "Barrio o zona"}, {k: "dis", t: "Distrito", f: r => String(+r.dis)},
        {k: "perfil", t: "Tipo de barrio", f: r => el("span", {}, el("span", {class: "pastilla", style: {background: PERFIL[r.perfil][1]}}), PERFIL[r.perfil][0])}]
      : [{k: "nombre", t: nivel === "b" ? "Barrio" : "Distrito"}, {k: "n", t: "Secciones", n: true}, {k: "nums", t: "N.º de las secciones", f: r => r.nums.join(", ")}];
    const columnasT = [...ident, ...cols.map(k => ({k, t: IND[k].c, n: true, ayuda: IND[k].a, f: r => r[k] === null || r[k] === undefined ? "" : IND[k].f(r[k]).replace(/ (hab\.|personas|años|viv\.\/ha|m|de 4)$/, "").replace(NBSP + "€/m²", "")}))];
    const marcada = r => {
      const s = ESTADO.sel;
      if (!s) return false;
      if (nivel === "s") return new Set(miembros(s)).has(r.num);
      return (s.tipo === nivel && s.id === r.id) || (s.tipo === "s" && padre(s.id, nivel) === r.id);
    };
    const alPulsar = r => seleccionar(nivel === "s" ? {tipo: "s", id: r.num} : {tipo: nivel, id: r.id});
    tabla = tablaOrdenable($("#tabla-explorador"), {filas, columnas: columnasT, alPulsar, marcada, orden: {col: nivel === "s" ? "num" : "nombre", asc: true}});
    $("#recuento-explorador").textContent = `${filas.length} ${nivel === "s" ? "secciones" : nivel === "b" ? "barrios" : "distritos"}. Unidades: € al año, €/m² al mes, %, metros o viviendas por hectárea, según la columna. Fechas: renta, población y alquiler de 2023; edificios, servicios y parques de ${ANIO_GEO}; arbolado de 2021 (satélite).`;
  }
  sGr.addEventListener("change", () => { grupo = sGr.value; pinta(); });
  for (const f of [fTx, fDis, fPer, fBar]) f.addEventListener(f === fTx ? "input" : "change", pinta);
  alSeleccionar(() => tabla && tabla.pinta());
  pinta();
  siguiente("explorador");
};

INICIO.conclusiones = () => {
  for (const [id, lista] of [["hall-fuentes", HALLAZGOS.fuentes], ["hall-logrono", HALLAZGOS.logrono], ["hall-impl", HALLAZGOS.impl]]) {
    $("#" + id).replaceChildren(...lista.map(([f, d, h]) => {
      const boton = el("button", {class: "copiar", type: "button", text: "Copiar"});
      boton.addEventListener("click", async () => {
        const texto = `${f} ${d}\n${CITA}`;
        try { await navigator.clipboard.writeText(texto); boton.textContent = "Copiado"; boton.classList.add("ok"); }
        catch (e) { boton.textContent = "No se pudo copiar"; }
        setTimeout(() => { boton.textContent = "Copiar"; boton.classList.remove("ok"); }, 1800);
      });
      return el("li", {}, el("div", {}, el("p", {class: "frase", text: f}), el("p", {class: "dato", text: d}), el("a", {class: "ir", href: "#" + h, "data-ir": h, text: "Ver en " + NOMBRE_HOJA[h].toLowerCase()})), boton);
    }));
  }
  siguiente("conclusiones");
};

INICIO.metodo = () => {
  $("#glosario").replaceChildren(...GLOSARIO.flatMap(([t, d]) => [el("dt", {text: t}), el("dd", {text: d})]));
  const rb = DATOS.robustez;
  const etqM = m => m === "Reina" ? "Contigüidad" : m.replace(" vecinos", "");
  const matrices = Array.from(new Set(rb.moran.map(r => r.Matriz)));
  const serieMoran = v => matrices.map(mz => ({m: mz, v: rb.moran.find(r => r.Matriz === mz && r.Variable === v).I}));
  const sR = serieMoran("renta_uc"), sA = serieMoran("alquiler_m2");
  columnas($("#g-rob-moran"), {titulo: "I de Moran según cómo se definen las vecinas", sub: "Contigüidad o número de vecinas más próximas; todos con p = 0,001. Renta y alquiler de 2023",
    categorias: matrices.map(etqM), series: [{nombre: "Renta", color: ROJO, valores: sR.map(d => d.v)}, {nombre: "Alquiler", color: EBRO, valores: sA.map(d => d.v)}],
    fmt: v => num(v, 2), fuente: "elaboración propia (cuaderno complementario de robustez)."});
  const lv = rb.lisa_vecinos;
  const varR = lv.filter(r => r.Variable.startsWith("Renta")), varA = lv.filter(r => r.Variable.startsWith("Alquiler"));
  columnas($("#g-rob-lisa"), {titulo: "Secciones en agrupaciones LISA según la vecindad", sub: "Número de secciones significativas (p < 0,05). Renta y alquiler de 2023",
    categorias: varR.map(r => etqM(r.Matriz)), series: [{nombre: "Renta", color: ROJO, valores: varR.map(r => r["Significativas (p < 0,05)"])},
      {nombre: "Alquiler", color: EBRO, valores: varR.map(r => (varA.find(a => a.Matriz === r.Matriz) || {})["Significativas (p < 0,05)"] ?? null)}],
    fmt: v => num(v, 0), fuente: "elaboración propia (cuaderno complementario de robustez)."});
  const rangoI = v => d3.extent(rb.moran.filter(r => r.Variable === v), r => r.I);
  const mismo = varR.filter(r => r.Matriz !== "Reina").map(r => r["Misma clase que reina (%)"]);
  const comp = rb.comparacion.filter(r => /Jerárquico, (ward|completo)|Mezcla de normales \(completa\)/.test(r["Método"])).map(r => r["Coincidencia (%)"]);
  const items = [
    `La autocorrelación global se mantiene con cualquier definición de vecindad: el I de Moran de la renta va de ${num(rangoI("renta_uc")[0], 2)} a ${num(rangoI("renta_uc")[1], 2)} y el del alquiler de ${num(rangoI("alquiler_m2")[0], 2)} a ${num(rangoI("alquiler_m2")[1], 2)}, siempre significativo. Que la renta y el alquiler se agrupan en el espacio es un resultado sólido.`,
    `Los mapas LISA cambian en los bordes: con otras vecindades, entre el ${num(d3.min(mismo), 0)} % y el ${num(d3.max(mismo), 0)} % de las secciones conserva su clase. Hay un núcleo estable de 8 secciones de renta alta en el sur y 17 de renta baja en el este. Las agrupaciones existen; su contorno exacto depende del método.`,
    `Los tipos de barrio dependen más del método. k-medias da siempre la misma partición, pero con otros métodos que forman grupos de tamaño razonable (Ward, enlace completo, mezcla de normales) la coincidencia va del ${num(d3.min(comp), 0)} % al ${num(d3.max(comp), 0)} %. La idea de tres entornos se mantiene; la frontera entre ellos, no.`,
    "Las secciones atípicas no deciden el resultado: al quitar las que marcan los métodos de detección (LOF, Isolation Forest, Mahalanobis) y repetir k-medias, entre el 76 % y el 79 % de las secciones mantiene su tipo.",
  ];
  $("#rob-texto").replaceChildren(...items.map(t => el("li", {text: t, style: {marginBottom: "8px"}})));
  tablaOrdenable($("#tabla-licencias"), {filas: LICENCIAS.map(([a, b, c]) => ({a, b, c})), columnas: [{k: "a", t: "Fuente"}, {k: "b", t: "Licencia o marco"}, {k: "c", t: "Condiciones y atribución"}]});
  for (const td of $$("#tabla-licencias td")) td.style.whiteSpace = "normal";
  galerias("metodo");
};

/* tablas más anchas que la pantalla: pista discreta y sombra en el borde */
function preparaDeslizables() {
  for (const t of $$(".tabla-cont")) {
    if (t.closest(".desliza-marco")) continue;
    const marco = el("div", {class: "desliza-marco"}), caja = el("div", {class: "desliza-caja"});
    const pista = el("div", {class: "desliza-pista", "aria-hidden": "true"}, "Desliza para ver más columnas", el("span", {class: "flecha", text: "→"}));
    t.before(marco);
    marco.append(pista, caja);
    caja.append(t);
    const mira = () => {
      const sobra = t.scrollWidth - t.clientWidth;
      marco.classList.toggle("desliza", sobra > 4);
      marco.classList.toggle("hay-izq", sobra > 4 && t.scrollLeft > 4);
      marco.classList.toggle("hay-der", sobra > 4 && t.scrollLeft < sobra - 4);
    };
    t.addEventListener("scroll", () => { if (t.scrollLeft > 12) marco.classList.add("movido"); mira(); }, {passive: true});
    const ro = new ResizeObserver(mira);
    ro.observe(t);
    new MutationObserver(() => { if (t.firstElementChild) ro.observe(t.firstElementChild); mira(); }).observe(t, {childList: true});
    mira();
  }
}

/* ===================================================================== arranque */
preparaDeslizables();
construyeCarril();
construyeBuscador();
const H0 = leeHash();
if (H0.sel) { ESTADO.sel = H0.sel; $("#chip-sel").classList.add("activo"); $("#chip-texto").textContent = nombreSel(H0.sel); }
irA(H0.h, {desplazar: false});
setTimeout(muestraPista, 700);

