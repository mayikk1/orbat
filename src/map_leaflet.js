// ---------- mapa (Leaflet) ----------
const map=L.map('map',{zoomControl:true,preferCanvas:false}).setView([40.2,-3.7],6);
const ignWMTS=(layer,fmt)=>`https://www.ign.es/wmts/${layer}?request=GetTile&service=WMTS&VERSION=1.0.0&Layer=${fmt}&Style=default&Format=image/jpeg&TileMatrixSet=GoogleMapsCompatible&TileMatrix={z}&TileRow={y}&TileCol={x}`;
const capas={
  'Satélite (PNOA, IGN)':L.tileLayer(ignWMTS('pnoa-ma','OI.OrthoimageCoverage'),{maxZoom:19,attribution:'PNOA cedido por © <a href="https://www.scne.es/">Instituto Geográfico Nacional</a>'}),
  'Mapa base (IGN)':L.tileLayer(ignWMTS('ign-base','IGNBaseTodo'),{maxZoom:17,attribution:'© <a href="https://www.ign.es/">Instituto Geográfico Nacional</a>'}),
  'Satélite mundial (Esri)':L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxZoom:18,attribution:'Imágenes © Esri, Maxar, Earthstar Geographics'}),
  'Callejero (OpenStreetMap)':L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}),
};
capas['Mapa base (IGN)'].addTo(map);
L.control.layers(capas,null,{position:'topright'}).addTo(map);
L.control.scale({imperial:false}).addTo(map);
document.getElementById('zcan').onclick=()=>map.setView([28.3,-15.6],7);
document.getElementById('zesp').onclick=()=>map.setView([40.2,-3.7],6);

const cities={};U.forEach(u=>{if(u.c&&CITY[u.c])(cities[u.c]=cities[u.c]||[]).push(u)});
const unitsAt=c=>cities[c].filter(u=>!S.off.has(u.b)&&match(u));
const selCity=()=>S.sel&&byId[S.sel].c;
const layer=L.layerGroup().addTo(map);
function drawDots(){
  layer.clearLayers();
  Object.entries(cities).forEach(([c,all])=>{
    const vis=unitsAt(c);if(!vis.length)return;
    const bs=[...new Set(vis.map(u=>u.b))],col=bs.length===1?css(BR[bs[0]][1]):'#18202a';
    const sz=Math.round(18+Math.min(16,Math.sqrt(vis.length)*4)),on=c===selCity()||c===S.city;
    const icon=L.divIcon({className:'pin'+(on?' on':''),iconSize:[sz,sz],html:`<span style="background:${col};width:${sz}px;height:${sz}px">${vis.length>1?vis.length:''}</span>`});
    L.marker(CITY[c],{icon,title:`${c}: ${vis.length}`,riseOnHover:true,zIndexOffset:on?1000:0}).on('click',()=>{S.city=c;S.sel=null;drawTree();drawDots();drawCity()}).addTo(layer);
  });
}
function drawMap(){drawDots()}
function flyTo(u){if(u.c&&CITY[u.c]&&!map.getBounds().pad(-0.1).contains(CITY[u.c]))map.flyTo(CITY[u.c],Math.max(map.getZoom(),7),{duration:.6})}

function mapShown(){map.invalidateSize()}
const coordEl=document.getElementById('coord');
const dms=(v,p,n)=>{const a=Math.abs(v),d=Math.floor(a),mi=Math.floor((a-d)*60),s=Math.round(((a-d)*60-mi)*60);return `${d}°${String(mi).padStart(2,'0')}'${String(s).padStart(2,'0')}"${v>=0?p:n}`};
map.on('mousemove',e=>{coordEl.textContent=`${dms(e.latlng.lat,'N','S')}  ${dms(e.latlng.lng,'E','W')}`});
map.on('mouseout',()=>{coordEl.textContent=''});
