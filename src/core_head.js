{
// ---------- lectura del ORBAT ----------
const U=[], stack=[]; let rama='conj';
ORBAT.split('\n').forEach(line=>{
  if(!line.trim()) return;
  if(line.startsWith('#')){ rama=line.slice(1).trim(); return; }
  const ind=line.match(/^ */)[0].length/2;
  const [n,s,f,e,c,src,note,items]=line.trim().split(';').map(x=>(x||'').trim());
  const u={id:'u'+U.length,n,s,f,e:e||'-',c,src,note:note.replace(/^!/,''),dud:note.startsWith('!'),items:items?items.split('|'):[],b:rama,kids:[],p:null};
  u.ok=/✓/.test(src); u.src=src.replace('✓','').trim();
  stack.length=ind; u.p=ind?stack[ind-1].id:null; stack[ind]=u;
  if(u.p) byIdTmp(u.p).kids.push(u);
  U.push(u);
});
function byIdTmp(id){return U[+id.slice(1)]}
const byId=Object.fromEntries(U.map(u=>[u.id,u]));
const roots=U.filter(u=>!u.p);
const BR={conj:['Conjunto','--conj'],et:['Tierra','--et'],arm:['Armada','--arm'],ea:['Aire y Espacio','--ea'],ume:['UME','--ume']};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const estado=u=>u.dud?['dudoso','d']:u.ok?['verificado','v']:['a verificar','a'];

// ---------- proyección ----------
const K=62,C=Math.cos(40*Math.PI/180);
const P=(lon,lat)=>{ if(lat<30&&lon<-12){lon+=8.5;lat+=4.0} return [(lon+9.9)*K*C,(44.2-lat)*K] };

// ---------- símbolos APP-6 ----------
const FN={hq:['G','U-----'],inf:['G','UCI---'],mec:['G','UCIZ--'],acor:['G','UCA---'],cab:['G','UCR---'],art:['G','UCF---'],aaa:['G','UCD---'],ing:['G','UCE---'],trans:['G','UUS---'],ge:['G','UUM---'],int:['G','UUM---'],nbq:['G','UUA---'],log:['G','US----'],san:['G','USM---'],transp:['G','UST---'],heli:['G','UCVR--'],sof:['F','G-----'],pm:['G','UUL---'],im:['G','UCI---'],naval:['S','C-----'],anf:['S','CA----'],mcm:['S','CM----'],sub:['U','S-----'],aero:['A','MF----'],aerorot:['A','MH----'],uav:['A','MFQ---'],ala:['A','MF----'],radar:['G','UUMR--'],space:['G','U-----'],edu:['G','U-----'],mant:['G','USX---']};
function sidc(u){const [d,c]=FN[u.f]||FN.hq;const hq=(u.f==='hq'&&d==='G')?'A':'-';return ('SF'+d+'P'+c+hq+(u.e==='-'?'-':u.e)+'ES-').slice(0,15)}
const symCache={};
function sym(u,size){
  const k=u.id+size+document.documentElement.dataset.theme+matchMedia('(prefers-color-scheme: dark)').matches;
  if(symCache[k]) return symCache[k];
  let s; try{ s=new ms.Symbol(sidc(u),{size,uniqueDesignation:size>30?u.s:'',fill:true,fillColor:css(BR[u.b][1])}).asSVG(); }
  catch(e){ s=`<svg width="34" height="22"><rect x="1" y="1" width="32" height="20" fill="${css(BR[u.b][1])}"/></svg>`; }
  return symCache[k]=s;
}

// ---------- estado ----------
const S={open:new Set([roots[0].id,U[1].id]),sel:null,city:null,q:'',off:new Set()};
roots.forEach(r=>S.open.add(r.id)); U.filter(u=>['EME','AJEMA','CGEA','ALFLOT','FUTER'].includes(u.s)).forEach(u=>S.open.add(u.id));

// ---------- filtros ----------
const match=u=>!S.q||(u.n+' '+u.s+' '+u.c+' '+u.items.join(' ')).toLowerCase().includes(S.q);
const visible=u=>!S.off.has(u.b)||u.kids.some(visible);
function drawTree(){}

