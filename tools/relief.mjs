// Optional offline cartography bake. The resulting WebP is already in dist.
// Regenerate with Node.js and sharp after editing the elevation grid.
import fs from 'node:fs'
import {gunzipSync} from 'node:zlib'
import sharp from 'sharp'
import {Valley,clamp,smooth,lerp} from '../src/data.js'
const asset=s=>new URL('../dist/assets/'+s,import.meta.url);
const read=s=>fs.readFileSync(asset(s));
const terrain=new Valley(JSON.parse(read('valley.json')),...['ridges','valley','shores'].map(k=>gunzipSync(read(k+'.bin'))));
const width=2048,height=3584,stride=16,n=width*height;
const alt=new Float32Array(n),rgb=new Uint8Array(n*3);
for(let y=0;y<height;y++){
 for(let x=0;x<width;x++)alt[y*width+x]=terrain.floor(-16384+(x+.5)*stride,-24576+(y+.5)*stride);
}
const stops=[
 [1750,17,48,47],[2170,21,66,59],[2560,31,74,66],
 [3030,51,86,73],[3390,75,96,78],[3730,97,110,94],
 [4110,128,137,129],[4470,166,176,166],[5810,203,213,210]
];
for(let z=0;z<height;z++)for(let x=0;x<width;x++){
 const i=z*width+x,a=alt[i],t=stops.findIndex(r=>r[0]>a),lo=stops[Math.max(0,t-1)],hi=stops[Math.max(1,t)];
 const slope=(j,k)=>(alt[j]-alt[k])/(2*stride);
 let shade=0,relief=0;
 for(let d of [1,4,12]){
   const left=i-Math.min(d,x),right=i+Math.min(width-x-1,d);
   const up=i-width*Math.min(z,d),down=i+width*Math.min(height-z-1,d);
   const dx=slope(right,left)/d,dz=slope(down,up)/d;
   // Lambert from NW, combined with a three-scale convexity estimate.
   const angle=(.75*dx+.5*dz+.72)/Math.sqrt(1+dx*dx+dz*dz);
   const weight=d===1?.51:d===4?.33:.16;
   shade+=weight*(angle-.52);
   relief+=weight*clamp((a*4-alt[left]-alt[right]-alt[up]-alt[down])/(d*stride),-.57,.57);
 }
 const light=clamp(shade*.72+relief*.32,-.6,.65);
 for(let k=0;k<3;k++){
   const v=lerp(lo[k+1],hi[k+1],clamp((a-lo[0])/(hi[0]-lo[0])));
   rgb[3*i+k]=clamp(v*(1+light)+(light<0?[2,5,9][k]:[15,12,6][k])*Math.abs(light),0,255)
 }
}
const result=await sharp(rgb,{raw:{width,height,channels:3}}).webp({quality:85,effort:5}).toBuffer();
fs.writeFileSync(asset('relief.webp'),result)
console.log(width,height,result.length,'bytes')
