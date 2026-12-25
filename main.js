// WhatsApp do estúdio (o mesmo do Linktree e da TotalPass). Vazio = os botões abrem o Instagram.
const ZAP="5515996002776",INSTA="https://www.instagram.com/flyangelspoledance/";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const zap=(a,m)=>{a.href=ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(m)}`:INSTA;a.target="_blank";a.rel="noopener"};
$$("[data-zap]").forEach(a=>zap(a,a.dataset.zap));

// horários publicados no Wellhub por cidade (minutos quebrados arredondados: 19:01 = 19h)
const H={Itu:{Segunda:["18h","19h","20h"],"Terça":["8h","12h30","13h30","17h","18h","19h","20h"],Quarta:["18h30","19h30"]},
Sorocaba:{Segunda:["19h","20h"],"Terça":["19h","20h"],Quarta:["15h","16h","17h","18h","19h"],Quinta:["19h","20h"],Sexta:["8h30"],"Sábado":["9h","10h"]}};
let cidade="Itu",voou=false;
function mostra(){
 $$("[data-cidade]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.cidade==cidade));
 const b=$("#bt-voo");b.textContent="Quero voar em "+cidade;zap(b,`Olá! Vi o site da Fly Angels${voou?", bati as asas até o topo":""} e quero agendar uma aula em ${cidade}.`);
 let i=0;$("#grade").innerHTML=Object.entries(H[cidade]).map(([d,hs])=>`<div class="dia"><h3>${d}</h3><div>${hs.map(h=>`<a class="pena" style="--i:${i++}" data-d="${d}" data-h="${h}" aria-label="${d}, ${h}, em ${cidade}"><svg class="ouro" viewBox="258 136 41 25" aria-hidden="true"><path d="M262 155.5C273.5 158.6 286.6 155 294.8 139.6"/></svg>${h}</a>`).join("")}</div></div>`).join("");
 $$(".pena").forEach(a=>{const s=a.dataset.d=="Sábado"?"no sábado":"na "+a.dataset.d.toLowerCase();zap(a,`Olá! Vi o site da Fly Angels e quero agendar uma aula em ${cidade}, ${s}, às ${a.dataset.h}.`)});
}
$$("[data-cidade]").forEach(b=>b.addEventListener("click",()=>{cidade=b.dataset.cidade;const g=$("#grade"),v=g.classList.contains("v");g.classList.remove("v");mostra();if(v){g.offsetWidth;g.classList.add("v")}}));
mostra();

// o voo: cada toque é uma batida de asa; sem bater, desce devagar
const palco=$("#palco"),par=$("#par"),dir=$("#dir"),esq=$("#esq"),niveis=$$(".nivel"),ajuda=$("#ajuda"),dica=$("#dica");
const V=window.__voo={h:0,v:0,abriu:0,topo:false,batidas:0};let tb=9,ant=0,roda=false;
const curvas=[...esq.children];curvas.forEach(p=>{p.style.strokeDasharray="1 1";p.style.strokeDashoffset=1;p.style.opacity=0});
function desenha(){
 const curso=palco.clientHeight*.92-par.clientHeight,a=calmo?0:tb<.5?34*Math.sin(Math.PI*Math.pow(tb/.5,.7)):V.topo?5*Math.sin(ant/420):0;
 par.style.transform=`translate(-50%,${(-V.h*curso).toFixed(1)}px)`;
 dir.setAttribute("transform",`rotate(${a.toFixed(2)} 202 141)`);esq.setAttribute("transform",`matrix(-1 0 0 1 374 0) rotate(${a.toFixed(2)} 202 141)`);
 curvas.forEach((p,i)=>{const z=Math.max(0,Math.min(1,V.abriu*1.6-i*.3));p.style.opacity=z?1:0;p.style.strokeDashoffset=1-z;if(z==1)p.style.strokeDasharray="none"});
 niveis.forEach((n,i)=>n.classList.toggle("on",V.h>=[.3,.62,.95][i]));
}
const h2=$(".voar h2"),antes=ajuda.textContent;
function chegou(){if(V.topo)return;V.topo=true;palco.classList.add("voou");h2.textContent="Voou.";V.v=0;V.h=1;voou=true;mostraBotao();ajuda.textContent="You can fly: é o que está escrito na parede da recepção de Itu. Escolha a cidade e agende a sua aula.";dica.textContent="Voar de novo";dica.style.opacity=1}
function mostraBotao(){zap($("#bt-voo"),`Olá! Vi o site da Fly Angels, bati as asas até o topo e quero agendar uma aula em ${cidade}.`)}
function quadro(n){
 const dt=Math.max(0,Math.min(.033,(n-ant)/1000));ant=n;tb+=dt;V.abriu=Math.min(1,V.abriu+(V.batidas?dt/.6:0));
 if(!V.topo){V.v-=.62*dt;V.v=Math.max(-.22,V.v);V.h+=V.v*dt;if(V.h<=0){V.h=0;V.v=Math.max(0,V.v)}if(V.h>=1)chegou()}
 desenha();if(V.topo||V.h>0||tb<.6||V.abriu<1)requestAnimationFrame(quadro);else roda=false;
}
function solta(){ // uma pena se solta e cai
 if(calmo||palco.querySelectorAll(".solta").length>9)return;const s=document.createElementNS("http://www.w3.org/2000/svg","svg"),r=par.getBoundingClientRect(),q=palco.getBoundingClientRect(),l=Math.random()<.5?-1:1;
 s.setAttribute("viewBox","258 136 41 25");s.setAttribute("class","ouro solta");s.innerHTML='<path stroke-width="3" d="M262 155.5C273.5 158.6 286.6 155 294.8 139.6"/>';
 s.style.left=r.left-q.left+r.width*(.5+l*(.22+.16*Math.random()))-22+"px";s.style.top=r.top-q.top+r.height*.7+"px";palco.append(s);
 s.animate([0,1,2,3,4].map(i=>({transform:`translate(${(i%2?26:-20)*l}px,${i*62}px) rotate(${(i%2?24:-24)*l}deg)`,opacity:i==4?0:1,easing:"ease-in-out"})),{duration:2600}).onfinish=()=>s.remove();
}
palco.addEventListener("click",()=>{
 if(V.topo){V.topo=false;palco.classList.remove("voou");h2.textContent="Falta uma asa.";ajuda.textContent=antes;if(!calmo&&!roda){roda=true;requestAnimationFrame(quadro)}V.h=calmo?0:.98;V.v=-.2;V.batidas=0;dica.style.opacity=0;if(calmo)desenha();return}
 V.batidas++;tb=0;
 if(calmo){V.abriu=1;V.h=Math.min(1,V.h+.2);if(V.h>.99)chegou();desenha();return}
 V.v=Math.min(.55,Math.max(V.v,0)+.34);dica.textContent="Continue batendo";dica.style.opacity=V.batidas<4?1:0;solta();
 if(!roda){roda=true;ant=performance.now();requestAnimationFrame(quadro)}
});
desenha();addEventListener("resize",desenha);

const ob=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");ob.unobserve(e.target)}}),{threshold:.15});
$$(".sobe,.corte,#grade").forEach(e=>ob.observe(e));
