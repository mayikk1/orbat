#!/bin/sh
# Genera index.html a partir de src/. Los datos del ORBAT están en src/data.js.
# Los colores NO pasan por aquí: están en tema.css, que la página carga directamente.
cd "$(dirname "$0")"
{ cat src/head_web.html
  echo '<link rel="stylesheet" href="tema.css">'
  echo '<script src="ubicaciones.js"></script>'
  echo '<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"></script>'
  echo '<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet.markercluster/1.5.3/leaflet.markercluster.min.js"></script>'
  echo '<script src="https://cdn.jsdelivr.net/npm/milsymbol@2.2.0/dist/milsymbol.js"></script>'
  echo '<script>'; cat src/data.js src/esc.js src/core_head.js src/map_leaflet.js src/core_rest.js; echo '</script>'
  echo '<script>'; cat src/editor.js; echo '</script>'
  echo '</body></html>'; } > index.html
