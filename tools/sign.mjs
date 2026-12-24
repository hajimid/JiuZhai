// The hand-drawn outlines used on the HUD also supply the red 3D sign.
import {readFileSync,writeFileSync} from 'node:fs'
import {Path,ShapeUtils} from 'three'
const source=readFileSync(new URL('../dist/wordmark.svg',import.meta.url),'utf8');
const letters=[...source.matchAll(/<path id="(.*?)" d="(.*?)"/gs)].map(([,id,svg])=>{
 const paths=svg.trim().split(/\s*Z\s*/).filter(Boolean).map(item=>{
  const path=new Path(),parts=item.trim().split(/\s+/);
  const step=()=>Number(parts.shift());
  while(parts.length){
   const word=parts.shift();
   switch(word){
    case 'M':path.moveTo(step(),step());break;
    case 'L':path.lineTo(step(),step());break;
    case 'Q':path.quadraticCurveTo(step(),step(),step(),step());break;
    case 'C':path.bezierCurveTo(step(),step(),step(),step(),step(),step());break;
    default: throw Error(word);
   }
  }
  const pts=path.getPoints(5);
  if(pts[0].distanceTo(pts.at(-1))<.001)pts.pop();
  return pts;
 });
 const faces=ShapeUtils.triangulateShape(paths[0],paths.slice(1)).flat();
 let off=0;
 const lines=paths.map(path=>{const a=path.map(()=>off++);return a.concat(a[0])});
 const xy=paths.flat().map(v=>[Math.round((v.x-728)*10),Math.round((390-v.y)*10)]);
 console.log(id,xy.length,faces.length/3);
 return [xy,faces,lines];
});
writeFileSync(new URL('../src/sign.js',import.meta.url),'// Generated from dist/wordmark.svg with tools/sign.mjs.\nexport const signMesh='+JSON.stringify(letters)+';\n')
