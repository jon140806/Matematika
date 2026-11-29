// Small, static sketches for the worked examples in the theory reader.
function exampleSketch(id){
 const purple='#694596',green='#266d58',muted='#70697a',axis='#a69cae';
 const n=v=>Number(v.toFixed(2));
 const path=(coords,color=purple,width=2.5,fill='none',dash='')=>'<path d="'+coords+'" fill="'+fill+'" stroke="'+color+'" stroke-width="'+width+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
 const label=(x,y,t,anchor='start',color=muted)=>'<text x="'+n(x)+'" y="'+n(y)+'" text-anchor="'+anchor+'" fill="'+color+'">'+escapeGraph(t)+'</text>';
 const dot=(x,y,color=purple,hollow=false)=>'<circle cx="'+n(x)+'" cy="'+n(y)+'" r="3.8" stroke="'+color+'" stroke-width="1.8" fill="'+(hollow?'white':color)+'"/>';
 const svg=(alt,art)=>'<svg class="exampleSketch" role="img" aria-label="'+escapeGraph(alt)+'" viewBox="0 0 300 150">'+art+'</svg>';
 if(id==='leib'){
  let art=path('M82 20V132',axis,1);
  for(const [i,name,v,txt] of [[0,'višina',1.5,'+1,5'],[1,'desni rob',3,'+3'],[2,'levi rob',-.75,'−0,75']]){
   const x=82+34*v,y=38+i*35;
   art+=path('M82 '+y+'H'+x,v<0?purple:green,9)+label(200,y+4,name+'  '+txt);
  }
  return svg('Dvig višine in desni rob dodata 1,5 in 3. Levi rob odvzame 0,75.',art);
 }
 if(id==='radius'){
  const art=path('M22 79H278',axis,1)+path('M55 79H245',green,4)+dot(55,79,green)+dot(245,79,purple,true)+dot(197.5,79,green)+label(55,104,'−1','middle')+label(197.5,104,'½','middle')+label(245,104,'1','middle')+label(144,59,'konvergira','middle',green)+label(245,126,'divergira','middle',purple);
  return svg('Interval konvergence od −1 do 1. Levi rob je vključen, točka ½ leži znotraj, desni rob je izključen.',art);
 }
 if(id==='bessel'){
  const art='<ellipse cx="102" cy="80" rx="66" ry="44" fill="#f1ebf7" stroke="'+purple+'" stroke-width="2"/>'+path('M102 80L152 53',axis,1.5)+dot(102,80,green)+path('M106 83L165 103H185',green,1)+label(174,47,'opna')+label(182,99,'središče','start',green)+label(182,121,'odmik = 0','start',green);
  return svg('Skica krožne opne. V središču je odmik pri opisanem načinu nihanja enak nič.',art);
 }
 // All remaining sketches draw their curves, markers and areas in data coordinates.
 let xs,ys,X,Y,art='';
 function frame(xRange,yRange,xName,yName,xTicks,yTicks){
  xs=xRange;ys=yRange;
  X=x=>36+(x-xs[0])/(xs[1]-xs[0])*232;
  Y=y=>111-(y-ys[0])/(ys[1]-ys[0])*83;
  art+=label(8,15,yName)+label(289,146,xName,'end');
  art+=path('M36 25V111H273',axis,1);
  for(const [x,t] of xTicks)art+=path('M'+n(X(x))+' 111v4',axis,1)+label(X(x),129,t,'middle');
  for(const [y,t] of yTicks)art+=path('M32 '+n(Y(y))+'h4',axis,1)+label(28,Y(y)+4,t,'end');
 }
 function trace(fn,lo=xs[0],hi=xs[1]){
  return Array.from({length:81},(_,i)=>{const x=lo+(hi-lo)*i/80;return n(X(x))+' '+n(Y(fn(x)))}).join(' L');
 }
 function curve(fn,color=purple,lo=xs[0],hi=xs[1]){art+=path('M'+trace(fn,lo,hi),color)}
 function band(fn,lo,hi,base=()=>0){art+=path('M'+trace(fn,lo,hi)+' L'+trace(base,hi,lo)+' Z','none',0,'#d8c9ea')}
 function mark(x,y,c=purple){art+=dot(X(x),Y(y),c)}
 function guide(x1,y1,x2,y2,c=muted){art+=path('M'+n(X(x1))+' '+n(Y(y1))+' L'+n(X(x2))+' '+n(Y(y2)),c,1,'none','4 3')}
 function note(x,y,t,c=muted,anchor='start'){art+=label(X(x),Y(y),t,anchor,c)}
 let alt;
 switch(id){
 case 'area':{
  const old=()=>1,next=x=>1+.3*x*x;
  frame([0,2],[0,2.5],'x (m)','višina (m)',[[0,'0'],[2,'2']],[[1,'1']]);
  band(next,0,2,old);curve(next);curve(old,green);note(1.86,1.2,'+0,8 m²',purple,'end');
  alt='Pri spremembi a od 0 do 0,3 osenčeni pas med robovoma meri 0,8 kvadratnega metra.';break}
 case 'tail':{
  const f=x=>x*Math.exp(-x*x);
  frame([0,3.2],[0,.5],'x','meja za velikost odvoda',[[0,'0'],[2,'2']],[]);
  band(f,2,3.2);curve(f);guide(2,0,2,.21);note(2.03,.24,'rep ≤ 0,0092',purple);
  alt='Prikazani del repa pod krivuljo x exp(−x²) se začne pri 2. Celoten rep meri približno 0,0092.';break}
 case 'gamma':{
  const f=t=>t*t*Math.exp(-t);
  frame([0,9],[0,.62],'čas (min)','dotok (L/min)',[[0,'0'],[2,'2'],[8,'8']],[]);
  band(f,0,9);curve(f);note(3.4,.49,'skupaj 2 L',purple);
  alt='Dotok najprej narašča, po drugi minuti upada. Celotna ploščina do neskončnosti pomeni 2 litra.';break}
 case 'beta':{
  const f=u=>6*u*(1-u);
  frame([0,1],[0,1.7],'delež u','gostota',[[0,'0'],[.5,'½'],[1,'1']],[]);
  band(f,0,1);curve(f);note(.5,.51,'ploščina = 1',purple,'middle');
  alt='Ploščina pod gostoto 6u(1−u) med 0 in 1 je enaka ena.';break}
 case 'betasub':{
  const f=x=>x*x*Math.sqrt(Math.max(0,4-x*x));
  frame([0,2],[0,3.4],'x','rob šablone',[[0,'0'],[2,'2']],[]);
  band(f,0,2);curve(f);note(1.43,1.04,'π',purple,'middle');
  alt='Šablona med osjo x in robom x²√(4−x²) od nič do dva ima ploščino π.';break}
 case 'lap':{
  const f=t=>20+10*Math.exp(-t);
  frame([0,3],[18,32],'čas (min)','temperatura (°C)',[[0,'0'],[1,'1'],[3,'3']],[[20,'20'],[30,'30']]);
  guide(0,20,3,20,green);curve(f);mark(0,30);mark(1,f(1));guide(1,18,1,f(1));note(1.07,24.4,'čaj 23,7 °C',purple);note(2.95,18.55,'soba 20 °C',green,'end');
  alt='Čaj se ohlaja s 30 °C proti sobni temperaturi 20 °C. Po eni minuti ima približno 23,7 °C.';break}
 case 'deriv':{
  const f=t=>3+2*t;
  frame([0,4],[0,12.5],'čas (min)','količina (L)',[[0,'0'],[4,'4']],[[3,'3'],[11,'11']]);
  curve(f);mark(0,3);mark(4,11);guide(0,11,4,11);note(2.4,4,'+2 L/min',purple);
  alt='Prostornina začne pri 3 litrih in vsako minuto zraste za 2 litra, do 11 litrov po štirih minutah.';break}
 case 'system':{
  frame([0,1],[0,1.8],'čas t','lega in hitrost',[[0,'0'],[1,'1']],[[0,'0'],[1,'1']]);
  curve(Math.cosh);curve(Math.sinh,green);mark(1,Math.cosh(1));mark(1,Math.sinh(1),green);
  note(.96,1.67,'lega 1,54',purple,'end');note(.97,.48,'hitrost 1,18',green,'end');
  alt='Lega začne pri 1 in hitrost pri 0. Ob času 1 sta vrednosti 1,54 in 1,18.';break}
 case 'gaussTheory':{
  const f=a=>Math.exp(-a*a/4);
  frame([0,3],[0,1.12],'frekvenca a','odziv glede na I(0)',[[0,'0'],[2,'2']],[[1,'1']]);
  curve(f);mark(2,f(2));guide(2,0,2,f(2));note(2.02,.48,'37 %',purple);
  alt='Relativni odziv pade s 100 odstotkov pri frekvenci 0 na približno 37 odstotkov pri frekvenci 2.';break}
 case 'shift':{
  frame([0,5],[0,4],'čas (min)','pretok (L/min)',[[0,'0'],[2,'2'],[5,'5']],[[3,'3']]);
  band(()=>3,2,5);curve(()=>0,purple,0,2);curve(()=>3,purple,2,5);guide(2,0,2,3);note(3.5,1.3,'9 L',purple,'middle');
  alt='Od druge do pete minute teče po 3 litre na minuto. Osenčeni pravokotnik pomeni 9 litrov.';break}
 case 'conv':{
  frame([0,2],[0,2.4],'čas (min)','dotok (L/min)',[[0,'0'],[2,'2']],[[2,'2']]);
  band(u=>u,0,2);curve(u=>u);guide(2,0,2,2);note(1.4,.47,'2 L',purple,'middle');
  alt='Trikotnik z osnovnico dve minuti in višino dva litra na minuto ima ploščino dva litra.';break}
 case 'impulse':{
  frame([0,4],[0,.7],'čas (s)','hitrost (m/s)',[[0,'0'],[2,'2'],[4,'4']],[[0,'0'],[.5,'0,5']]);
  curve(()=>0,purple,0,2);curve(()=>.5,green,2,4);guide(2,0,2,.5);note(1.91,.27,'sunek',purple,'end');
  alt='Ob udarcu po dveh sekundah hitrost skoči z nič na 0,5 metra na sekundo.';break}
 case 'series':{
  frame([1,4],[.45,.74],'število členov','približek za ln 2',[[1,'1'],[2,'2'],[3,'3'],[4,'4']],[[.5,'½']]);
  guide(1,Math.log(2),4,Math.log(2),green);note(3.96,.712,'ln 2',green,'end');
  let total=0;for(let k=1;k<=4;k++){total+=.5**k/k;mark(k,total)}
  note(3,.605,'⅔',purple,'middle');
  alt='Vsak dodani pozitivni člen približek zviša. Po treh členih doseže 2/3, še vedno pod ln 2.';break}
 case 'uniform':{
  const f=x=>Math.abs(x**21/(1-x));
  frame([-.8,.8],[0,.062],'x','napaka po 21 členih',[[-.8,'−0,8'],[0,'0'],[.8,'0,8']],[]);
  curve(f);guide(-.8,.05,.8,.05,green);note(-.77,.052,'dovoljena napaka 0,05',green);mark(.8,f(.8));note(.66,.033,'0,0461',purple,'end');
  alt='Napaka na celotnem intervalu ostane pod dovoljeno mejo 0,05. Največja je na desnem robu.';break}
 case 'leg':{
  const f=x=>(3*x*x-1)/2,r=1/Math.sqrt(3);
  frame([-1,1],[-.65,1.15],'x','P₂(x)',[[-1,'−1'],[0,'0'],[1,'1']],[[0,'0'],[1,'1']]);
  guide(-1,0,1,0);curve(f);mark(-r,0);mark(r,0);note(-r,.16,'−0,577',purple,'middle');note(r,.16,'0,577',purple,'middle');
  alt='Parabola P₂ seka ničlo pri približno −0,577 in 0,577. Med ničlama leži pod osjo.';break}
 case 'ortho':{
  const f=x=>2+3*x*x;
  frame([-1,1],[1,5.6],'x','višina profila',[[-1,'−1'],[0,'0'],[1,'1']],[[3,'3']]);
  band(f,-1,1,()=>3);curve(f);guide(-1,3,1,3,green);note(0,3.24,'povprečje 3',green,'middle');
  alt='Sredina profila leži pod višino 3, robova nad njo. Ploščini nad in pod višino 3 sta enaki.';break}
 case 'pde':{
  const f=x=>2*Math.cosh(x);
  frame([-1.25,1.25],[0,4.2],'x','višina pri y = 2',[[-1,'−1'],[0,'0'],[1,'1']],[[2,'2']]);
  curve(f);mark(0,2);mark(1,f(1));guide(1,0,1,f(1));note(.96,3.42,'3,09',purple,'end');
  alt='Prerez pri y = 2 ima v sredini višino 2. Pri x = 1 višina zraste na približno 3,09.';break}
 default:throw Error('Manjka skica za '+id);
 }
 return svg(alt,art);
}
