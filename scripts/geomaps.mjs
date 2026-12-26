// Builds the drawn country maps (static SVG paths) once. Outlines: Natural Earth (public domain).
import fs from 'fs';import * as topo from 'topojson-client';import {geoMercator,geoPath} from 'd3-geo';
const w=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-10m.json'));const F=n=>topo.feature(w,w.objects.countries.geometries.find(g=>g.properties.name===n));
const crop=(f,b)=>({...f,geometry:{type:'MultiPolygon',coordinates:(f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates).filter(p=>{const [x,y]=p[0][0];return x>=b[0]&&y>=b[1]&&x<=b[2]&&y<=b[3]})}});
const cfg={kr:['South Korea',[124.5,32.9,131.95,38.7],420,520],jp:['Japan',[128,30,146,46],420,560],tw:['Taiwan',[119.9,21.7,122.2,25.5],420,560]};const out={};
for(const[c,[n,b,W,H]]of Object.entries(cfg)){const f=crop(F(n),b);const fit={type:'MultiPoint',coordinates:[[b[0],b[1]],[b[2],b[3]]]};const p=geoMercator().fitExtent([[14,14],[W-14,H-14]],c==='kr'?{type:'MultiPoint',coordinates:[[125.6,33.05],[131.0,38.7]]}:f);const path=geoPath(p).digits(1);
 out[c]={w:W,h:H,d:path(f),scale:p.scale(),t:p.translate(),north:c==='kr'?path(crop(F('North Korea'),[124,37,131,43.1])):null}}
fs.writeFileSync('src/data/maps.json',JSON.stringify(out));console.log(Object.entries(out).map(([k,v])=>k+' '+v.d.length));
