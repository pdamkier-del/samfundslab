export function gini(xs){if(!xs.length||xs.some(x=>!Number.isFinite(x)||x<0))return null;const a=[...xs].sort((a,b)=>a-b), s=a.reduce((a,b)=>a+b,0);return s===0?null:a.reduce((v,x,i)=>v+(2*(i+1)-a.length-1)*x,0)/(a.length*s);}
export function frontArea(r){if(r.length!==18||r.some(x=>!Number.isFinite(x)||x<0))throw Error("18 nonnegative radii required");return Math.PI/18*r.reduce((s,x)=>s+x*x,0);}
