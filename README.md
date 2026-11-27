# Vivienda en Logroño y La Rioja

Panel de datos públicos sobre el mercado de la vivienda en La Rioja y sobre Logroño por secciones censales. Resume el Trabajo de Fin de Máster *Fuentes de datos sobre el mercado de la vivienda en España y La Rioja: revisión y aplicación empírica* (Millán Zalduendo Lafuente, Máster Universitario en Ciencia de Datos y Aprendizaje Automático, Universidad de La Rioja; tutor: Ángel Luis Rubio García).

Es un trabajo académico personal. No es una publicación oficial de la Universidad de La Rioja ni de ninguno de los organismos cuyos datos utiliza, y ninguno de ellos lo respalda.

## Contenido

| Fichero o carpeta | Qué es |
|---|---|
| `index.html` | Página del panel |
| `assets/app.js`, `assets/inicio.js` | Código del panel |
| `assets/estilo.css` | Estilos |
| `assets/datos.json` | Tabla de datos que usa el panel (agregados por sección censal, barrio, distrito, municipio y territorio) |
| `assets/img/` | Figuras de los cuadernos del trabajo |
| `assets/d3.min.js` | Librería d3 7.9.0 |
| `assets/fuentes/` | Tipografías Archivo y Sora |
| `licencias/` | Textos completos de las licencias |

El panel es una página estática: no usa servidor, cookies, analítica ni formularios, y no carga nada de otros sitios. Para verlo en el ordenador hay que servir la carpeta (por ejemplo, `python -m http.server` y abrir `http://localhost:8000`), porque el navegador no deja leer `assets/datos.json` si se abre `index.html` con doble clic.

## Alcance

El análisis por secciones censales (renta, alquiler, población, edificios, servicios, arbolado, tipos de barrio y desigualdad) se ha hecho solo para Logroño. Del resto de La Rioja el panel muestra datos por municipio y por comunidad autónoma.

## Diferencias con la memoria del TFM

Este panel es una versión divulgativa revisada después de la defensa del trabajo. Las cifras son las mismas que en la memoria, pero algunas conclusiones se han redactado con más matices:

- La memoria dice que Logroño es una ciudad de proximidad «salvo en la atención primaria y en el verde», con un umbral de 500 m. Aquí se distingue entre la referencia de la ciudad de los 15 minutos (1 km), que se cumple en todos los servicios, y ese umbral más exigente.
- Se insiste más en que el arbolado medido por satélite es un mínimo, porque no recoge los árboles de las calles.
- No se muestran las cifras de portales inmobiliarios ni de sociedades de tasación que la memoria cita de sus informes públicos.
- El análisis de robustez de la hoja de metodología es un complemento hecho aparte de la memoria. Amplía las comprobaciones que la memoria ya incluye (dos definiciones de vecindad, un umbral más estricto en los mapas LISA, 200 remuestreos y el método de Ward en los tipos de barrio) y confirma sus conclusiones principales, aunque precisa que el contorno de las agrupaciones y la frontera entre tipos de barrio dependen del método.
- Otras frases se han reescrito para un público no especializado.

## Datos y fuentes

Todas las cifras son agregados publicados por organismos públicos o calculados a partir de ellos. No hay datos de personas ni de hogares concretos, y el panel no estima los datos que las fuentes no publican. Las cifras municipales se reproducen tal como las publican el INE y el Ministerio, que aplican sus propias reglas de secreto estadístico.

| Fuente | Condiciones | Atribución |
|---|---|---|
| Instituto Nacional de Estadística (IPV, ETDP, hipotecas, IPVA, IPC, censo 2021, ADRH, viviendas turísticas, cartografía de secciones) | CC BY 4.0 | Elaboración propia con datos extraídos del sitio web del INE: www.ine.es |
| Ministerio de Vivienda y Agenda Urbana (valor tasado, transacciones, suelo, SERPAVI) | Ley 37/2007 y Real Decreto 1495/2011 | Origen de los datos: Ministerio de Vivienda y Agenda Urbana |
| Dirección General del Catastro (edificios INSPIRE) | Licencia de descarga de productos catastrales | Fuente: Dirección General del Catastro (datos obtenidos en octubre de 2026). Solo se publican productos elaborados; no son información catastral oficial y no se incluyen los ficheros originales |
| Banco de España y Banco Central Europeo | Reutilización citando la fuente | Fuentes: Banco de España y estadísticas del BCE |
| Eurostat | Decisión 2011/833/UE | Fuente: Eurostat |
| ESA WorldCover 2021 | CC BY 4.0 | © ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium |
| OpenStreetMap | ODbL 1.0 | © colaboradores de OpenStreetMap, https://www.openstreetmap.org/copyright |

De los portales inmobiliarios, las sociedades de tasación privadas y el portal del Notariado no se muestra ninguna cifra, porque no ofrecen una licencia de reutilización. Solo se describen como fuentes.

Cada gráfico y cada mapa indica su fuente y la fecha de sus datos. La renta, la población y el alquiler por sección son de 2023; el arbolado, de 2021 (satélite); los edificios del Catastro y los servicios de OpenStreetMap, de octubre de 2026. Las series regionales llegan hasta el último dato publicado en septiembre de 2026. Las fuentes pueden haberse actualizado después.

El arbolado se mide con imágenes de satélite de 10 m que apenas detectan los árboles de las calles: las cifras de arbolado son un mínimo.

## Licencias

- Textos y gráficos propios: Creative Commons Reconocimiento 4.0 (`licencias/CC-BY-4.0.txt`).
- Tabla de datos `assets/datos.json`: Open Database License 1.0 (`licencias/ODbL-1.0.txt`), porque incluye información derivada de OpenStreetMap. Quien la reutilice debe citar las fuentes y publicar con la misma licencia las bases de datos que derive de ella. Los datos de cada organismo mantienen además sus propias condiciones (cuadro anterior).
- Código del panel: MIT (`licencias/MIT.txt`).
- d3: licencia ISC (`licencias/d3-ISC.txt`).
- Tipografías Archivo y Sora: SIL Open Font License 1.1 (`licencias/OFL-Archivo.txt` y `licencias/OFL-Sora.txt`).

Ver también `LICENCIAS.md`.

## Aviso

El panel se ha hecho con cuidado, pero puede contener errores. El autor no se hace responsable del uso que terceros hagan de sus cifras, mapas o conclusiones. Los resultados no deben usarse para valorar viviendas concretas, ni para decisiones de compra, alquiler, inversión o crédito, ni para señalar a barrios o a sus vecinos. Para sacar conclusiones hay que leer la memoria completa del trabajo.

GitHub, que aloja el sitio, puede registrar la dirección IP de las visitas por motivos de seguridad, según su propia declaración de privacidad.

## Cómo citar

Zalduendo Lafuente, M. (2026). *Fuentes de datos sobre el mercado de la vivienda en España y La Rioja: revisión y aplicación empírica* [Trabajo de Fin de Máster, Universidad de La Rioja]. Tutor: Ángel Luis Rubio García.
