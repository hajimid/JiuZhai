import * as T from 'three';
export const C=(hex,lum=1)=>[((hex>>>16)&255)*lum/255,((hex>>>8)&255)*lum/255,(hex&255)*lum/255];
export const scale=(col,n)=>[col[0]*n,col[1]*n,col[2]*n];
export const V=(x,y,z)=>new T.Vector3(x,y,z);
