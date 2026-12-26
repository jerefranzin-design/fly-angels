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
 let i=0;$("#grade").innerHTML=Object.entries(H[cidade]).map(([d,hs])=>`<div class="dia"><h3>${d}</h3><div>${hs.map(h=>`<a class="pena" style="--i:${i++}" data-d="${d}" data-h="${h}" aria-label="${d}, ${h}, em ${cidade}"><svg class="ouro" viewBox="258 136 41 25" aria-hidden="true"><path d="M262 155.5C273.5 158.6 286.6 155 294.8 139.6"/></svg>${h}</a>`).join("")}</div></div>`).join("");
 $$(".pena").forEach(a=>{const s=a.dataset.d=="Sábado"?"no sábado":"na "+a.dataset.d.toLowerCase();zap(a,`Olá! Vi o site da Fly Angels e quero agendar uma aula em ${cidade}, ${s}, às ${a.dataset.h}.`)});
}
$$("[data-cidade]").forEach(b=>b.addEventListener("click",()=>{cidade=b.dataset.cidade;const g=$("#grade"),v=g.classList.contains("v");g.classList.remove("v");mostra();if(v){g.offsetWidth;g.classList.add("v")}}));
mostra();

const ob=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");ob.unobserve(e.target)}}),{threshold:.15});
$$(".sobe,.corte,#grade").forEach(e=>ob.observe(e));
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
/* barra do topo: logo pequena depois da logo grande e menu de tela cheia no celular */
;(()=>{const b=document.querySelector(".bx"),h=b.querySelector(".bx__h"),m=document.getElementById("bx-menu"),t=document.querySelector(".topo"),a=v=>{m.hidden=!v;h.setAttribute("aria-expanded",v);h.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";r()},r=()=>b.classList.toggle("on",!m.hidden||scrollY>t.offsetHeight*.6);h.addEventListener("click",()=>a(m.hidden));m.querySelectorAll("a").forEach(x=>x.addEventListener("click",()=>a(false)));addEventListener("keydown",e=>{if(e.key=="Escape"&&!m.hidden){a(false);h.focus()}});matchMedia("(min-width:901px)").addEventListener("change",e=>{if(e.matches&&!m.hidden)a(false)});addEventListener("scroll",r,{passive:true});r()})();
