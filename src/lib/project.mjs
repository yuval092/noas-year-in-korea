import maps from '../data/maps.json';
export const M=maps;export const xy=(c,[lat,lng])=>{const m=maps[c];const r=Math.PI/180;return[m.t[0]+m.scale*lng*r,m.t[1]-m.scale*Math.log(Math.tan(Math.PI/4+lat*r/2))]};
