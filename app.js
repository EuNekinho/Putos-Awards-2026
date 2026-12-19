
const $=id=>document.getElementById(id), demo=new URLSearchParams(location.search).get('demo')==='1';
let expanded=false,selected=null,data;
const days=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
$('week').innerHTML=days.map(s=>'<div>'+s.slice(0,2)+'</div>').join('');
function render(d, connected=true){
 data=d;
 const rows=d.votes.map((v,i)=>{
 const n=i<11?21+i:i-10,m=i<11?'dic':'ene',label=days[i%7]+' '+n+' '+m;
 return {i,v,label,n,m,p:d.total?Math.round(v*100/d.total):0}});
 const sorted=[...rows].sort((a,b)=>b.v-a.v),max=sorted[0].v,top=sorted.filter(r=>r.v===max);
 $('leader').textContent=!max?'Aún no hay fechas con votos':(top.length===1?'Favorita · '+top[0].label:top.length+' fechas empatadas en cabeza')+' · '+max+(max===1?' voto':' votos');
 $('summary').textContent=d.total+(d.total===1?' respuesta':' respuestas')+'  ·  21 días  ·  3 semanas';
 $('grid').replaceChildren(...rows.map(r=>{
 const b=document.createElement('button');
 b.style.setProperty('--alpha',.05+r.p*.006);
 if(max&&r.v===max)b.className='best';
 b.innerHTML=r.n+'<span>'+r.m+'</span>'+(connected?'<strong>'+r.v+'/'+d.total+'</strong>':'');
 b.setAttribute('aria-label',connected?r.label+', '+r.v+' de '+d.total+' respuestas':r.label);
 b.onclick=()=>show(r);return b;
 }));
 function show(r){selected=r.i;Array.from($('grid').children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));$('detail').textContent=!connected?r.label+(r.i<11?' de 2026':' de 2027'):r.label+' · '+r.v+' de '+d.total+' respuestas'+(d.total?' ('+r.p+' %)':'')}
 if(selected!==null)show(rows[selected]);else $('detail').textContent=connected?'Selecciona un día para ver su porcentaje. El rosa claro indica las fechas más votadas.':'Selecciona un día para consultar la fecha completa.';
 if(!connected){
   $('leader').textContent=$('summary').textContent='';
   return;
 }
 $('more').hidden=false;
 $('more').setAttribute('aria-expanded',String(expanded));
 $('list').innerHTML=sorted.slice(0,expanded?21:5).map(r=>'<div class="row"><em>'+ (r.v?sorted.findIndex(x=>x.v===r.v)+1:'–')+'</em><div>'+r.label+'<i><u style="width:'+r.p+'%"></u></i></div><b>'+r.v+'/'+d.total+'</b></div>').join('');
 $('more').textContent=expanded?'Ver solo los 5 primeros ↑':'Ver los 21 días ↓';
}
$('more').onclick=()=>{if(data){expanded=!expanded;render(data)}};
async function refresh(){
  try {
    const response=await fetch(RESULTS_URL,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(15000)});
    if(!response.ok) throw Error();
    const d=await response.json();
    if(!Number.isSafeInteger(d.total)||d.total<0||!Array.isArray(d.votes)||d.votes.length!==21||
       !d.votes.every(n=>Number.isSafeInteger(n)&&n>=0&&n<=d.total)) throw Error();
    if($('more').hidden||JSON.stringify(data)!==JSON.stringify(d))render(d);
    $('status').textContent='Resultados de la votación';
    $('stamp').textContent='Actualizado a las '+new Date().toLocaleTimeString('es-ES')+' · Cada 30 s';
  }catch{
    $('status').textContent='Sin conexión al recuento · Reintentando en 30 s';
  }
  setTimeout(refresh,30000);
}
if(demo){
  $('status').textContent='Demo · Datos ficticios';
  render({total:14,votes:[3,7,9,1,4,13,10,8,7,11,2,6,12,9,4,8,3,6,8,11,6]});
}else{
  render({total:0,votes:Array(21).fill(0)},false);
  if(RESULTS_URL){
    $('status').textContent='Consultando votos…';
    refresh();
  }else $('status').textContent='21 de diciembre de 2026 — 10 de enero de 2027';
}
