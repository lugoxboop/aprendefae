const hex=h=>h.match(/\w\w/g).map(x=>parseInt(x,16)/255).map(c=>c<=0.03928?c/12.92:((c+0.055)/1.055)**2.4);
const L=h=>{const[r,g,b]=hex(h.replace('#',''));return 0.2126*r+0.7152*g+0.0722*b};
const cr=(a,b)=>{const[x,y]=[L(a),L(b)].sort((p,q)=>q-p);return ((x+0.05)/(y+0.05)).toFixed(2)};
const dark={x2:'#B9A4FF',x:'#4FC9E0',c:'#F2C14E',fc:'#F592CF',ink:'#F4F5F7'};
const light={x2:'#5B3FC4',x:'#0B6E80',c:'#8A5A00',fc:'#A3236F',ink:'#121418'};
for(const[k,v]of Object.entries(dark))console.log('oscuro',k,v,'vs #121418',cr(v,'#121418'),'vs #1b1e24',cr(v,'#1b1e24'));
for(const[k,v]of Object.entries(light))console.log('claro',k,v,'vs #ffffff',cr(v,'#ffffff'),'vs #f1f2f4',cr(v,'#f1f2f4'));
