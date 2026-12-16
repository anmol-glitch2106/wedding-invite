const {useState,useRef,useEffect}=React;
const {motion:m,AnimatePresence:AP,useInView,useScroll,useTransform}=Motion;
const h=(t,p,...c)=>{if(p&&p.class){p={...p,className:p.class};delete p.class}return React.createElement(t,p,...c)};
const html=htm.bind(h);
const E=[
{n:"Mehendi",d:"Tuesday 2 • 11:00 AM",v:"Gopal Sadan",t:"Henna and lunch on the lawn",c:["#0e6f68","#2cb3a4"],s:"20270302T110000"},
{n:"Sangeet",d:"Tuesday 2 • 6:00 PM",v:"Gopal Sadan",t:"Family performances, dinner and dancing",c:["#4b2182","#8256c2"],s:"20270302T180000"},
{n:"Haldi",d:"Tuesday 2 • 1:00 PM",v:"Gopal Sadan",t:"A splash of sunshine, turmeric and marigolds",c:["#d98f00","#f6c93a"],s:"20270302T130000"},
{n:"Pheras",d:"Wednesday 3 • 2:00 AM",v:"Sashi Suraj Palace",t:"Dinner follows the ceremony",c:["#8a1c5c","#cc4a95"],s:"20270303T020000"}];
const NAV=[["invite","Our Invitation"],["date","Save the Date"],["celebrations","Celebrations"],["moments","Little Moments"],["wear","Dress Code"],["venue","Venue"],["rsvp","RSVP"]];
const go=id=>document.getElementById(id)&&document.getElementById(id).scrollIntoView({behavior:"smooth"});
const fmt=d=>d.toISOString().replace(/[-:]/g,"").slice(0,15);
async function addCal(t,s,loc){
 const all=s.length==8,Y=+s.slice(0,4),M=+s.slice(4,6)-1,D=+s.slice(6,8);let a,b;
 if(all){a="DTSTART;VALUE=DATE:"+s;b="DTEND;VALUE=DATE:"+fmt(new Date(Date.UTC(Y,M,D+1))).slice(0,8)}
 else{a="DTSTART;TZID=Asia/Kolkata:"+s;b="DTEND;TZID=Asia/Kolkata:"+fmt(new Date(Date.UTC(Y,M,D,+s.slice(9,11)+2,+s.slice(11,13))))}
 const body=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Anjali and Om//Wedding//EN","BEGIN:VEVENT","UID:"+s+"-"+t.replace(/\W/g,"")+"@anjali-om","DTSTAMP:"+fmt(new Date())+"Z",a,b,"SUMMARY:"+t,"LOCATION:"+loc,"END:VEVENT","END:VCALENDAR"].join("\r\n");
 const fn=t.replace(/\W+/g,"-")+".ics";
 try{const d=window.claude&&await window.claude.use("downloads");if(d){await d.save({filename:fn,data:body});return}}catch(e){return}
 const el=document.createElement("a");el.href=URL.createObjectURL(new Blob([body],{type:"text/calendar"}));el.download=fn;document.body.appendChild(el);el.click();el.remove();
}
const useOpen=a=>{const ref=useRef(),v=useInView(ref,{amount:a,once:true}),[t,setT]=useState(null),o=t===null?v:t;return[ref,o,()=>setT(!o)]};

const Lotus=({s=90,c="#f4a9c4"})=>html`<svg width=${s} height=${s*.7} viewBox="0 0 100 70">${[-56,-28,0,28,56].map(a=>html`<ellipse key=${a} cx="50" cy="40" rx="11" ry="30" fill=${c} stroke="#C5A059" stroke-width=".8" transform=${"rotate("+a+" 50 66)"} opacity=${.6+.4*(1-Math.abs(a)/70)}/>`)}<circle cx="50" cy="63" r="5" fill="#C5A059"/></svg>`;
const Peacock=({s=70})=>html`<svg width=${s} height=${s} viewBox="0 0 100 100">${[...Array(7)].map((_,i)=>html`<g key=${i} transform=${"rotate("+(-66+i*22)+" 38 82)"}><ellipse cx="38" cy="32" rx="7" ry="14" fill="#25a99c" stroke="#C5A059" stroke-width=".7"/><circle cx="38" cy="25" r="3.5" fill="#7D2257"/></g>`)}<ellipse cx="66" cy="74" rx="15" ry="9" fill="#0e6f68"/><circle cx="78" cy="58" r="6" fill="#25a99c"/><path d="M83 56l8-2-7 6" fill="#C5A059"/></svg>`;
const Corners=({top=1})=>html`${["tl","tr","bl","br"].map(p=>html`<div key=${p} class=${"cn "+p}><${Lotus} s=${p[0]=="t"?84:70}/><${Peacock} s=${58}/></div>`)}`;
const Bow=({s=1})=>html`<svg width=${300*s} height=${130*s} viewBox="0 0 320 130"><defs><radialGradient id="pg" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e6d7e6"/></radialGradient></defs>
${["M0 52Q55 104 112 68","M0 70Q55 116 112 76","M320 52Q265 104 208 68","M320 70Q265 116 208 76"].map(d=>html`<path key=${d} d=${d} fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="0.1 9" stroke-linecap="round"/>`)}
<path d="M160 66C112 8 66 30 88 66C66 102 112 124 160 66z" fill="#c98aa8" stroke="#b57394"/><path d="M160 66C208 8 254 30 232 66C254 102 208 124 160 66z" fill="#c98aa8" stroke="#b57394"/>
<path d="M150 74L124 126L148 114L162 124z" fill="#b57394"/><path d="M170 74L196 126L172 114L158 124z" fill="#b57394"/>
<ellipse cx="160" cy="66" rx="17" ry="21" fill="#b57394"/><circle cx="160" cy="66" r="14" fill="url(#pg)" stroke="#C5A059" stroke-width="2.5"/></svg>`;
const H=({a,b,cap})=>html`<${m.h2} class="h2" initial=${{opacity:0,y:24}} whileInView=${{opacity:1,y:0}} viewport=${{once:true}} transition=${{duration:.8}}>${a} <span class=${cap?"caps":"sc"}>${b}</span><//>`;
const R=({children,d=0,...p})=>html`<${m.div} initial=${{opacity:0,y:36}} whileInView=${{opacity:1,y:0}} viewport=${{once:true,amount:.2}} transition=${{duration:.9,delay:d,ease:[.2,.7,.2,1]}} ...${p}>${children}<//>`;

function Music(){
 const r=useRef({}),[on,setOn]=useState(false);
 const tog=()=>{const s=r.current;
  if(!s.c){const c=new(window.AudioContext||window.webkitAudioContext)(),g=c.createGain(),f=c.createBiquadFilter();g.gain.value=.15;f.type="lowpass";f.frequency.value=1800;f.connect(g);g.connect(c.destination);
   const nt=(fr,t,d,ty,v)=>{const o=c.createOscillator(),e=c.createGain();o.type=ty;o.frequency.value=fr;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+.06);e.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(e);e.connect(f);o.start(t);o.stop(t+d+.1)};
   const sc=[261.6,293.7,329.6,392,440,523.3,587.3,659.3];let n=0,k=4;
   setInterval(()=>{if(c.state!="running")return;const t=c.currentTime+.05;if(n%8==0){nt(130.8,t,6,"triangle",.5);nt(196,t,6,"sine",.3)}
    k=Math.max(0,Math.min(7,k+[-2,-1,-1,0,1,1,2][Math.random()*7|0]));nt(sc[k],t,1.7,"sine",.5);if(n%2==0)nt(sc[k]*2,t+.02,.9,"triangle",.1);n++},650);s.c=c}
  on?s.c.suspend():s.c.resume();setOn(!on)};
 return html`<${m.button} class="fab" style=${{left:16}} aria-label="Music" onClick=${tog} whileTap=${{scale:.9}} animate=${on?{boxShadow:["0 0 0 0 rgba(158,49,110,.45)","0 0 0 16px rgba(158,49,110,0)"]}:{}} transition=${{duration:1.6,repeat:Infinity}}>${on?"♪":"♪̸"}<//>`;
}
function Nav(){
 const[o,setO]=useState(false);
 return html`${o&&html`<div style=${{position:"absolute",inset:0,pointerEvents:"auto",zIndex:2}} onClick=${()=>setO(false)}/>`}
 <${AP}>${o&&html`<${m.div} key="mn" class="menu" initial=${{opacity:0,scale:.85,y:20}} animate=${{opacity:1,scale:1,y:0}} exit=${{opacity:0,scale:.9,y:10}} style=${{transformOrigin:"bottom right"}}>${NAV.map(([id,l],i)=>html`<${m.button} key=${id} initial=${{opacity:0,x:16}} animate=${{opacity:1,x:0}} transition=${{delay:i*.04}} onClick=${()=>{setO(false);go(id)}}>${l}<//>`)}<//>`}<//>
 <${m.button} class="fab" style=${{right:16}} aria-label="Menu" onClick=${()=>setO(!o)} whileTap=${{scale:.9}}>${o?"✕":"≡"}<//>`;
}
function Fx(){return html`${[...Array(9)].map((_,i)=>html`<${m.i} key=${i} class="pt" style=${{left:(i*37%100)+"%"}} animate=${{y:["-5vh","108vh"],x:[0,28,-20,10],rotate:[0,200,380]}} transition=${{duration:15+i%5*3,repeat:Infinity,delay:-i*2.3,ease:"linear"}}/>`)}
${[0,1,2].map(i=>html`<${m.span} key=${"b"+i} class="bf" style=${{left:(18+i*30)+"%",top:(25+i*20)+"%"}} animate=${{x:[0,40,-30,20,0],y:[0,-30,20,-40,0],rotate:[0,10,-10,5,0]}} transition=${{duration:9+i*2,repeat:Infinity,ease:"easeInOut"}}>🦋<//>`)}`}

function Splash({done}){
 const[o,setO]=useState(false);
 useEffect(()=>{document.body.style.overflow="hidden";return()=>{document.body.style.overflow=""}},[]);
 const open=()=>{if(o)return;setO(true);setTimeout(done,3700)};
 const cur=(s)=>html`<${m.div} class="cur silk" style=${{[s]:0}} animate=${{x:o?(s=="left"?"-104%":"104%"):0}} transition=${{delay:.8,duration:1.5,ease:[.65,0,.35,1]}}/>`;
 return html`<${m.div} class="splash" exit=${{opacity:0}} transition=${{duration:.5}}>
 <${m.div} class="veil" animate=${{y:o?"-105%":0}} transition=${{delay:2.3,duration:1.3,ease:[.7,0,.3,1]}}/>
 ${cur("left")}${cur("right")}
 <${m.div} style=${{position:"absolute",inset:0}} animate=${{opacity:o?0:1}} transition=${{duration:.7}}>
  <${Corners}/>
  <div style=${{position:"absolute",top:70,left:0,right:0,textAlign:"center"}}><${Lotus} s=${44} c="#e6c77d"/><div class="dv" style=${{fontSize:26,color:"var(--plum)",margin:"6px 0"}}>शुभ विवाह</div><div class="serif" style=${{fontSize:30,letterSpacing:".16em",color:"var(--plum)",fontWeight:600}}>ANJALI & OM</div><div class="mo" style=${{marginTop:8,color:"var(--gold)"}}>03/03/2027 • Satna</div></div>
  <${m.div} class="bow" drag="y" dragConstraints=${{top:0,bottom:0}} dragElastic=${.5} onDragEnd=${(e,i)=>Math.abs(i.offset.y)>45&&open()} onClick=${open} animate=${{scale:[1,1.04,1]}} transition=${{duration:2.4,repeat:Infinity}} whileTap=${{scale:.95}}>
   <${Bow}/><div class="mo" style=${{color:"var(--plum)",marginTop:4}}>Pull the pearls</div><div style=${{color:"var(--gold)",fontSize:18}}>⌄</div>
  <//>
  <button class="mo" onClick=${done} style=${{position:"absolute",right:14,bottom:"calc(18px + env(safe-area-inset-bottom,0px))",background:"rgba(255,255,255,.5)",border:"1px solid #fff",borderRadius:99,padding:"9px 14px",color:"var(--plum)",cursor:"pointer",fontSize:9}}>Skip opening</button>
 <//><//>`;
}

function Hero(){
 const fl=[...Array(10)].map((_,i)=>{const y=340+i*i*4.6,dx=(y-335)*.506;return[205-dx-14,225+dx+14,y,2.5+(y-335)/45,i%2?"#f4a9c4":"#cdb2e6"]});
 return html`<section id="hero" class="hero"><${m.svg} class="hsvg" viewBox="0 0 430 760" preserveAspectRatio="xMidYMid slice" initial=${{scale:1.12}} animate=${{scale:1}} transition=${{duration:4}}>
 <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cbb5e6"/><stop offset=".55" stop-color="#f6d9e6"/><stop offset="1" stop-color="#fbeedd"/></linearGradient><linearGradient id="ai" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe3ec"/><stop offset="1" stop-color="#f1c6da"/></linearGradient></defs>
 <rect width="430" height="760" fill="url(#sk)"/><circle cx="330" cy="190" r="48" fill="#fff6e6" opacity=".65"/>
 <path d="M0 360Q80 285 170 335T330 315T430 345V480H0z" fill="#cdb8e0" opacity=".85"/><path d="M0 392Q120 330 230 380T430 366V490H0z" fill="#b59ad0"/>
 <rect x="0" y="372" width="430" height="400" fill="#d8c3e8" opacity=".6"/>
 <g transform="translate(215 336)"><rect x="-36" y="-62" width="5" height="62" fill="#C5A059"/><rect x="31" y="-62" width="5" height="62" fill="#C5A059"/><path d="M-44 -60Q0 -124 44 -60z" fill="#f4a9c4" stroke="#C5A059"/>${[-30,-15,0,15,30].map(x=>html`<circle key=${x} cx=${x} cy=${-62+Math.abs(x)/4} r="5" fill=${x%2?"#fff":"#e56fa0"}/>`)}<circle cy="-86" r="4" fill="#C5A059"/><path d="M-36 -52Q0 -30 36 -52" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="0.1 6" stroke-linecap="round"/></g>
 <path d="M205 336L225 336L450 760L-20 760z" fill="url(#ai)"/><path d="M215 336L215 760" stroke="#C5A059" stroke-width="1" stroke-dasharray="3 7" opacity=".6"/>
 ${fl.map(([l,r,y,s,c],i)=>html`<g key=${i}><circle cx=${l} cy=${y} r=${s} fill=${c}/><circle cx=${r} cy=${y} r=${s} fill=${c}/></g>`)}
 <${m.g} animate=${{y:[0,-3,0]}} transition=${{duration:3.5,repeat:Infinity}}>
 <path d="M188 570q-46 90-60 170h120q-12-80-50-170z" fill="#ec9bbd" stroke="#C5A059" stroke-width="1.5"/><path d="M130 736h118" stroke="#C5A059" stroke-width="3"/><path d="M174 512q14-10 28 0l6 62h-42z" fill="#f4b3cc"/><path d="M204 514q24 44 12 124" stroke="#fff" stroke-width="9" opacity=".6" fill="none"/>
 <circle cx="188" cy="498" r="14" fill="#2a1722"/><path d="M188 510q-8 52-2 92" stroke="#2a1722" stroke-width="6" fill="none"/>
 <path d="M264 516q-28 6-30 70l-6 154h68l-6-154q-2-64-26-70z" fill="#cbb2e8" stroke="#C5A059" stroke-width="1.5"/><circle cx="264" cy="498" r="13" fill="#2a1722"/><ellipse cx="264" cy="489" rx="16" ry="9" fill="#f0a5b9"/><path d="M262 506v30" stroke="#C5A059" stroke-width="2"/>
 <path d="M226 604q16 8 22 0" stroke="#e8b99a" stroke-width="6" fill="none" stroke-linecap="round"/><//>
 <//>
 <div class="ov"><${Lotus} s=${46} c="#e6c77d"/><div class="dv" style=${{fontSize:17,color:"var(--plum)",margin:"8px 0 14px"}}>॥ श्री गणेशाय नमः ॥</div>
 <h1 style=${{margin:0,fontFamily:"'Playfair Display'",fontWeight:500,fontSize:40,lineHeight:1.05,color:"var(--plum)"}}>Anjali Dwivedi<div class="sc" style=${{fontSize:46}}>&</div>Om Pathak</h1><div class="mo" style=${{marginTop:14,color:"var(--ink)"}}>03/03/2027 • Satna</div></div>
 <${m.button} class="pill mo" onClick=${()=>go("invite")} animate=${{y:[0,6,0]}} transition=${{duration:2.2,repeat:Infinity}}>Our invitation ⌄<//></section>`;
}

function Invite(){
 const[o,setO]=useState(false);
 return html`<section id="invite" class="sec silk"><${H} a="Our" b="invitation"/>
 <${R} class="bk" onClick=${()=>setO(!o)}>
  <div class="page serif" style=${{textAlign:"center"}}>
   ${[0,1,2].map(i=>html`<${m.span} key=${i} class="bf" style=${{left:(15+i*32)+"%",top:(8+i*5)+"%"}} animate=${{x:[0,14,-10,0],y:[0,-12,8,0]}} transition=${{duration:5+i,repeat:Infinity}}>🦋<//>`)}
   <p style=${{fontSize:20,lineHeight:1.35,margin:"6px 0 18px",fontStyle:"italic"}}><span class="sc" style=${{fontSize:34}}>Dear family and friends,</span><br/>Come spend a weekend in Satna with us. We’d love your blessings as we take our seven steps together.</p>
   <div style=${{display:"grid",gridTemplateColumns:"1fr auto 1fr",gap:8,alignItems:"center"}}>
    <div><div style=${{fontSize:24,fontWeight:600,color:"var(--plum)"}}>Anjali Dwivedi</div><div class="mo" style=${{fontSize:8,margin:"8px 0 4px",color:"var(--gold)"}}>Daughter of</div><div style=${{fontSize:17}}>Bride’s Mother & Bride’s Father</div></div>
    <div class="sc" style=${{fontSize:44}}>&</div>
    <div><div style=${{fontSize:24,fontWeight:600,color:"var(--plum)"}}>Om Pathak</div><div class="mo" style=${{fontSize:8,margin:"8px 0 4px",color:"var(--gold)"}}>Son of</div><div style=${{fontSize:17}}>Smt. Shailja Pathak & Sri. Shiv Das Pathak</div></div></div>
   <div style=${{position:"absolute",bottom:30,left:0,right:0}}><div class="sc" style=${{fontSize:26}}>With love,</div><div style=${{fontSize:18,fontStyle:"italic"}}>Both our families</div></div>
  </div>
  <${m.div} class="cover silk" animate=${{rotateY:o?-172:0}} transition=${{type:"spring",stiffness:48,damping:15}} style=${{transformOrigin:"left center",backfaceVisibility:"hidden",WebkitBackfaceVisibility:"hidden",pointerEvents:o?"none":"auto"}}>
   <${Corners}/><div style=${{textAlign:"center",position:"relative"}}><div class="sc" style=${{fontSize:44,marginBottom:18}}>Anjali & Om</div>
   <${m.div} class="clasp" style=${{margin:"0 auto"}} animate=${{scale:[1,1.07,1]}} transition=${{duration:2.2,repeat:Infinity}}><${Lotus} s=${54} c="#fff"/><//><div class="mo" style=${{marginTop:20,color:"var(--plum)"}}>Tap to open</div></div>
  <//>
 <//></section>`;
}

function SaveDate(){
 const ref=useRef(),v=useInView(ref,{amount:.55,once:true}),[on,setOn]=useState(false);
 const hops=[17,9,24,12,28,3],L=d=>(d%7)*100/7+"%",T=d=>Math.floor(d/7)*38;
 useEffect(()=>{if(v){const t=setTimeout(()=>setOn(true),3600);return()=>clearTimeout(t)}},[v]);
 return html`<section id="date" class="sec"><${H} a="Save the" b="date"/>
 <${R}><div class="arch" ref=${ref}><div class="seal">A&O</div>
 <div style=${{fontSize:30,fontWeight:600,color:"var(--plum)",marginBottom:6}}>March 2027</div>
 <div class="dow">${"Su Mo Tu We Th Fr Sa".split(" ").map(d=>html`<b key=${d}>${d}</b>`)}</div>
 <div class="grid">${[...Array(31)].map((_,i)=>html`<span key=${i} class="dy" style=${{gridColumnStart:i==0?2:undefined,color:i==2&&on?"#fff":"var(--ink)",zIndex:1,position:"relative"}}>${i+1}</span>`)}
  <${m.div} style=${{position:"absolute",width:"14.28%",height:38,display:"grid",placeItems:"center",zIndex:0}} initial=${{opacity:0,left:L(17),top:T(17)}} animate=${v?{opacity:[0,1,1,1,1,1],left:hops.map(L),top:hops.map(T)}:{}} transition=${{duration:3.6,times:[0,.15,.38,.6,.8,1],ease:"easeInOut"}}>
   <${m.svg} width="38" height="38" viewBox="0 0 24 24" animate=${on?{scale:[1,1.4,1,1.25,1]}:{}} transition=${{duration:1.2,repeat:2}}><path d="M12 21.5C3 14.5 1 9.500 4 5.700 7 2.700 11 4 12 7c1-3 5-4.300 8-1.300 3 3.800 1 8.800-8 15.800z" fill=${on?"#7D2257":"rgba(125,34,87,.08)"} stroke="#7D2257" stroke-width="1.4"/><path d="M12 19C5 13.500 3.500 9.500 5.500 7" fill="none" stroke="#C5A059" stroke-width=".8"/><//>
  <//></div>
 <div class="sc" style=${{fontSize:34,marginTop:16}}>Wednesday 3 March</div>
 <button class="btn" style=${{marginTop:14}} onClick=${()=>addCal("Anjali & Om’s Wedding","20270303","Satna")}>Add to calendar</button></div><//></section>`;
}

function Fan({e,i}){
 const[ref,o,tg]=useOpen(.6),n=9;
 return html`<${R} class="serif" style=${{margin:"0 0 30px"}}><div ref=${ref} onClick=${tg} style=${{cursor:"pointer"}}>
 <div class="fanbox">${[...Array(n)].map((_,k)=>html`<${m.div} key=${k} class="bl" style=${{background:"linear-gradient(to top,"+e.c[k%2?1:0]+","+e.c[k%2?0:1]+")"}} animate=${{rotate:o?-88+k*22:-16+k*4}} transition=${{type:"spring",stiffness:70,damping:12,delay:k*.04}}><div style=${{position:"absolute",top:"8%",left:"46%",width:6,height:6,borderRadius:"50%",background:"#e8cd8a"}}/><//>`)}
 <div class="emb">✿</div><div style=${{position:"absolute",left:"50%",bottom:-34,width:1,height:22,background:"var(--gold)"}}/><div style=${{position:"absolute",left:"calc(50% - 4px)",bottom:-42,width:9,height:9,borderRadius:"50%",background:"radial-gradient(circle at 35% 30%,#fff,#e0cfe0)"}}/></div>
 <${m.div} style=${{marginTop:44,minHeight:150}} animate=${{opacity:o?1:0,y:o?0:14}} transition=${{delay:o?.5:0,duration:.7}}>
  <div style=${{fontSize:36,fontWeight:600,color:e.c[0],lineHeight:1}}>${e.n}</div><div class="mo" style=${{margin:"10px 0 4px",color:"var(--plum)"}}>${e.d}</div>
  <div style=${{fontSize:22,fontWeight:600}}>${e.v}</div><div style=${{fontSize:18,fontStyle:"italic",margin:"2px 0 12px"}}>${e.t}</div>
  <button class="btn o" onClick=${ev=>{ev.stopPropagation();addCal(e.n+" — Anjali & Om",e.s,e.v+", Satna")}}>Add to calendar</button><//></div><//>`;
}
const Cel=()=>html`<section id="celebrations" class="sec silk"><${H} a="The" b="celebrations"/>${E.map((e,i)=>html`<${Fan} key=${e.n} e=${e} i=${i}/>`)}</section>`;

const Art=({k})=>html`<svg viewBox="0 0 250 330" width="100%" height="100%"><rect width="250" height="330" fill=${["#f8dfe9","#f4e9d2","#e6d9f3"][k]}/>
${k==0&&html`<g fill="#f2c9a8" stroke="#d8a885"><path d="M40 330C40 220 60 160 90 150c14-4 16 12 14 30l-4 150z"/><path d="M210 330C210 220 190 160 160 150c-14-4-16 12-14 30l4 150z"/></g>`}
${k==0&&[...Array(26)].map((_,i)=>html`<circle key=${i} cx=${72+(i%5)*9} cy=${190+Math.floor(i/5)*16} r="2.200" fill="#8a3a1c"/>`)}
${k==1&&html`<g fill="none" stroke="#C5A059" stroke-width="3"><path d="M40 90Q125 300 210 90"/><path d="M60 80Q125 240 190 80" stroke-dasharray="1 7" stroke-linecap="round" stroke-width="7"/></g>`}
${k==1&&[0,1,2,3,4].map(i=>html`<circle key=${i} cx=${70+i*27.5} cy=${[205,235,248,235,205][i]} r="9" fill=${i%2?"#c2478f":"#25a99c"} stroke="#C5A059" stroke-width="2"/>`)}
${k==2&&html`<g><path d="M92 330v-120q-4-60 14-64h20q18 4 14 64v120z" fill="#ec9bbd"/><circle cx="116" cy="124" r="22" fill="#e9bf9f"/><path d="M96 118q20-30 40 0" fill="#2a1722"/><path d="M146 330v-110q-2-50 14-56h22q16 4 14 56v110z" fill="#cbb2e8"/><circle cx="170" cy="130" r="20" fill="#e9bf9f"/><path d="M150 124q20-26 40 0z" fill="#2a1722"/><path d="M134 232q8 8 16 0" stroke="#e9bf9f" stroke-width="8" fill="none" stroke-linecap="round"/></g>`}</svg>`;
function Photo({k,cap}){
 const[ref,o,tg]=useOpen(.7);
 return html`<${R} style=${{marginBottom:34}}><div ref=${ref} class="ph" onClick=${tg}><${Art} k=${k}/>
 <${m.div} class="lace" animate=${{y:o?"-104%":0}} transition=${{duration:1.8,ease:[.65,0,.35,1]}}><svg width="30" height="48" viewBox="0 0 30 48" style=${{position:"absolute",bottom:14,left:110}}><line x1="15" y1="0" x2="15" y2="12" stroke="#C5A059" stroke-width="2"/><path d="M4 40Q4 14 15 12Q26 14 26 40z" fill="#C5A059"/><circle cx="15" cy="44" r="3" fill="#fff3d6"/></svg><//></div>
 <p style=${{fontSize:21,fontStyle:"italic",margin:"14px 0 0"}}>${cap}</p><//>`;
}
const Mom=()=>html`<section id="moments" class="sec"><${H} a="Little" b="moments"/>${["The first lines of mehendi","Bridal finery","Tied together"].map((c,k)=>html`<${Photo} key=${k} k=${k} cap=${c}/>`)}</section>`;

function Wear(){
 const[o,setO]=useState(false),cs=["#f4a9c4","#DFCFEB","#FAF6F8","#C5A059","#e58bb0","#c9a8e0","#e8d27a"];
 return html`<section id="wear" class="sec silk"><${H} a="What to" b="wear"/>
 <div class="bg" onMouseEnter=${()=>setO(true)} onMouseLeave=${()=>setO(false)} onClick=${()=>setO(!o)}>${cs.map((c,i)=>html`<${m.div} key=${i} class="bangle" style=${{borderColor:c,animationDelay:i*.3+"s"}} animate=${{x:o?(i-3)*50:(i-3)*6,y:o?(i%2?20:-20):0,rotate:o?(i-3)*8:0}} transition=${{type:"spring",stiffness:90,damping:11}}/>`)}</div>
 <${m.div} animate=${{opacity:o?1:.55,y:o?0:6}}><div class="mo" style=${{color:"var(--gold)",margin:"14px 0 10px"}}>${o?"The palette":"Tap the bangles"}</div>
 <div style=${{fontSize:25,fontStyle:"italic",color:"var(--plum)",maxWidth:280,margin:"0 auto"}}>Pastels, florals & traditional Indian festive wear</div>
 <div style=${{display:"flex",gap:8,justifyContent:"center",marginTop:16}}>${cs.map(c=>html`<span key=${c} style=${{width:22,height:22,borderRadius:"50%",background:c,border:"1px solid var(--gold)"}}/>`)}</div><//></section>`;
}

function Venue(){
 const ref=useRef(),{scrollYProgress:p}=useScroll({target:ref,offset:["start 0.95","start 0.3"]});
 const ht=useTransform(p,[0,1],[84,430]),br=useTransform(p,[0,1],["42px 42px 24px 24px","215px 215px 24px 24px"]),op=useTransform(p,[.45,1],[0,1]),lb=useTransform(p,[0,.4],[1,0]);
 return html`<section id="venue" class="sec"><${H} a="Meet us in" b="SATNA" cap=${1}/>
 <${m.div} ref=${ref} class="vc" style=${{height:ht,borderRadius:br}}>
  <${m.div} style=${{position:"absolute",inset:0,opacity:op}}><svg viewBox="0 0 340 430" width="100%" height="100%" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="vs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4c0ea"/><stop offset="1" stop-color="#fde9ee"/></linearGradient></defs><rect width="340" height="430" fill="url(#vs)"/><path d="M0 250Q90 190 170 240T340 220V430H0z" fill="#c4acdc"/>
  <g fill="#fff8ee" stroke="#C5A059"><rect x="70" y="250" width="200" height="110"/><rect x="140" y="215" width="60" height="145"/><path d="M135 215Q170 150 205 215z"/><path d="M70 250Q95 215 120 250z"/><path d="M220 250Q245 215 270 250z"/></g><circle cx="170" cy="152" r="4" fill="#C5A059"/>
  ${[0,1,2,3,4].map(i=>html`<path key=${i} d=${"M"+(88+i*36)+" 360v-34q0-14 10-14t10 14v34z"} fill="#9E316E" opacity=".7"/>`)}
  <rect y="360" width="340" height="70" fill="#9bc79a"/>${[...Array(18)].map((_,i)=>html`<circle key=${i} cx=${(i*47)%340} cy=${372+(i*29)%50} r=${6+i%3*2} fill=${["#f4a9c4","#fff","#c9a8e0","#e56fa0"][i%4]}/>`)}</svg><//>
  <${m.div} class="mo" style=${{position:"absolute",inset:0,display:"grid",placeItems:"center",opacity:lb,color:"var(--plum)"}}>Sashi Suraj Palace<//>
 <//>
 <${R} d=${.1}><div style=${{marginTop:26}}><div class="mo" style=${{color:"var(--plum)",fontSize:12}}>SASHI SURAJ PALACE</div><div style=${{fontSize:24,margin:"8px 0"}}>Aber, Kotar, Satna</div><p style=${{fontSize:21,fontStyle:"italic",maxWidth:270,margin:"0 auto 18px"}}>Please join us at the mandap by 11:00 AM on 1/3/2027.</p>
 <a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=Sashi+Suraj+Palace+Kotar+Satna">Get directions</a></div><//></section>`;
}

function Rsvp(){
 const K="rsvp-anjali-om",[f,setF]=useState({name:"",go:"yes",n:1,ev:E.map(e=>e.n),wish:""}),[sent,setSent]=useState(false);
 useEffect(()=>{try{const s=JSON.parse(localStorage.getItem(K));if(s){setF(s);setSent(true)}}catch(e){}},[]);
 const set=o=>setF({...f,...o}),send=()=>{if(!f.name.trim())return set({err:1});try{localStorage.setItem(K,JSON.stringify({...f,err:0}))}catch(e){}setSent(true)};
 return html`<section id="rsvp" class="sec silk"><${R}><div class="rs"><div class="lat"/>
 <div style=${{position:"absolute",top:0,left:"50%",width:1,height:50,background:"var(--gold)"}}/><div style=${{position:"absolute",top:48,left:"calc(50% - 6px)",width:12,height:30,borderRadius:"4px 4px 8px 8px",background:"var(--mag)"}}/>
 <div class="rb"><div class="mo" style=${{fontSize:9}}>Kindly reply by 1/2/2027</div><div class="serif" style=${{fontSize:24,fontStyle:"italic"}}>Dear Anjali & Om</div></div>
 <${AP} mode="wait">${sent?html`<${m.div} key="ok" initial=${{opacity:0,scale:.92}} animate=${{opacity:1,scale:1}} style=${{textAlign:"center"}}><div class="sc" style=${{fontSize:42}}>Thank you, ${f.name}</div>
  <p style=${{fontSize:21,margin:"6px 0"}}>${f.go=="yes"?"We can’t wait to celebrate with you!":"You will be missed, and held with love."}</p>
  <div style=${{border:"1px solid var(--gold)",borderRadius:16,padding:14,fontSize:19,background:"#fff"}}><div class="mo" style=${{fontSize:9,color:"var(--gold)",marginBottom:6}}>Your RSVP</div>${f.go=="yes"?html`<div><b>${f.n}</b> ${f.n>1?"guests":"guest"} • ${f.ev.join(", ")||"no events selected"}</div>`:html`<div>Sending love from afar</div>`}${f.wish&&html`<div style=${{fontStyle:"italic",marginTop:6}}>“${f.wish}”</div>`}</div>
  <button class="btn o" style=${{marginTop:16}} onClick=${()=>setSent(false)}>Edit response</button><//>`:
 html`<${m.div} key="fm"><label class="l" style=${{marginTop:0}}>Your name</label><input type="text" value=${f.name} onInput=${e=>set({name:e.target.value,err:0})} style=${f.err?{borderColor:"#c0392b"}:{}}/>
 <label class="l">Will you join us?</label><div class="tg">${[["yes","Yes, gladly"],["no","No, with love"]].map(([v,l])=>html`<button key=${v} class=${f.go==v?"on":""} onClick=${()=>set({go:v})}>${l}</button>`)}</div>
 ${f.go=="yes"&&html`<label class="l">Guests (including you)</label><div class="st"><button onClick=${()=>set({n:Math.max(1,f.n-1)})}>−</button><span style=${{fontSize:28,minWidth:30,textAlign:"center",fontWeight:600}}>${f.n}</span><button onClick=${()=>set({n:Math.min(10,f.n+1)})}>+</button></div>
 <label class="l">Which celebrations?</label>${E.map(e=>html`<button key=${e.n} class=${"ck"+(f.ev.includes(e.n)?" on":"")} onClick=${()=>set({ev:f.ev.includes(e.n)?f.ev.filter(x=>x!=e.n):[...f.ev,e.n]})}>${f.ev.includes(e.n)?"✓ ":"○ "}${e.n} <span style=${{opacity:.75,fontSize:15}}>— ${e.d}</span></button>`)}`}
 <label class="l">A wish for us (optional)</label><textarea rows="3" value=${f.wish} onInput=${e=>set({wish:e.target.value})}/>
 ${f.err&&html`<div style=${{color:"#c0392b",fontSize:16,marginTop:8}}>Please add your name.</div>`}
 <div style=${{textAlign:"center",marginTop:20}}><button class="btn" onClick=${send}>Send RSVP</button></div><//>`}<//></div><//></section>`;
}

const Foot=()=>html`<footer class="ft"><${R}><${Bow} s=${.8}/><div class="serif" style=${{fontSize:26,fontStyle:"italic",margin:"10px 0"}}>See you in Kotar, Satna</div><div class="sc" style=${{fontSize:60,color:"#fff"}}>Anjali & Om</div>
 <button class="btn" style=${{marginTop:20,background:"rgba(255,255,255,.18)"}} onClick=${()=>window.scrollTo({top:0,behavior:"smooth"})}>Back to the beginning</button><//>
 <div style=${{position:"absolute",bottom:0,left:0,right:0,height:110}}><${Corners}/><div style=${{position:"absolute",bottom:0,left:"50%",transform:"translateX(-50%)",display:"flex",gap:6}}><${Lotus} s=${70}/><${Lotus} s=${70} c="#DFCFEB"/><${Lotus} s=${70}/></div></div></footer>`;

function App(){
 const[ready,setReady]=useState(false);
 return html`<main class="frame"><${Hero}/><${Invite}/><${SaveDate}/><${Cel}/><${Mom}/><${Wear}/><${Venue}/><${Rsvp}/><${Foot}/></main>
 <div class="dock"><${Fx}/>${ready&&html`<${m.div} initial=${{opacity:0}} animate=${{opacity:1}}><${Music}/><${Nav}/><//>`}<${AP}>${!ready&&html`<${Splash} key="s" done=${()=>setReady(true)}/>`}<//></div>`;
}
ReactDOM.createRoot(document.getElementById("root")).render(html`<${App}/>`);
