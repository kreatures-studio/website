/* KREA.TURES v4.0 — interacciones sin dependencias. */
(function(){
"use strict";
var header=document.getElementById("siteHeader");
var burger=document.getElementById("burger");
var mobileMenu=document.getElementById("mobileMenu");
var navLinks=Array.prototype.slice.call(document.querySelectorAll(".nav__link"));
function onScroll(){
if(window.scrollY>24){header.classList.add("is-stuck");}
else{header.classList.remove("is-stuck");}
}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();
function setMenu(open){
document.body.classList.toggle("menu-open",open);
burger.setAttribute("aria-expanded",String(open));
burger.setAttribute("aria-label",open?"Cerrar menú":"Abrir menú");
mobileMenu.hidden=!open;
}
burger.addEventListener("click",function(){
setMenu(mobileMenu.hidden);
});
Array.prototype.forEach.call(document.querySelectorAll(".mobile-menu__link"),function(l){
l.addEventListener("click",function(){setMenu(false);});
});
document.addEventListener("keydown",function(e){
if(e.key==="Escape"&&!mobileMenu.hidden){setMenu(false);}
});
var sections=Array.prototype.slice.call(document.querySelectorAll("section[id]"));
var map={};navLinks.forEach(function(a){map[a.getAttribute("href").slice(1)]=a;});
if("IntersectionObserver" in window){
var navObs=new IntersectionObserver(function(entries){
entries.forEach(function(en){
if(en.isIntersecting){
navLinks.forEach(function(a){a.classList.remove("is-active");});
var link=map[en.target.id];if(link){link.classList.add("is-active");}
}
});
},{rootMargin:"0px 0px -70% 0px",threshold:.05});
sections.forEach(function(s){navObs.observe(s);});
var revObs=new IntersectionObserver(function(entries){
entries.forEach(function(en){
if(en.isIntersecting){en.target.classList.add("is-in");revObs.unobserve(en.target);}
});
},{rootMargin:"0px 0px -8% 0px",threshold:.08});
Array.prototype.forEach.call(document.querySelectorAll(".reveal"),function(el){revObs.observe(el);});
}else{
Array.prototype.forEach.call(document.querySelectorAll(".reveal"),function(el){el.classList.add("is-in");});
}
var tags=Array.prototype.slice.call(document.querySelectorAll(".tag"));
var groups=Array.prototype.slice.call(document.querySelectorAll(".work-group"));
var count=document.getElementById("count");
var topBg=document.querySelector("#portfolioBand .band__bg");
var topBgDefault=topBg?topBg.style.backgroundImage:"";
function setBandBg(f){
if(!topBg)return;
var g=groups.filter(function(x){return x.getAttribute("data-cat")===f})[0];
var next=g?"url("+g.getAttribute("data-bg")+")":topBgDefault;
if(topBg.style.backgroundImage===next)return;
topBg.style.opacity=0;
setTimeout(function(){topBg.style.backgroundImage=next;topBg.style.opacity=1;},220);
}
var search=document.getElementById("workSearch");
var currentFilter="production";
function applyFilter(f){
currentFilter=f;
var q=search?search.value.trim().toLowerCase():"";
var total=0,vis=0;
groups.forEach(function(g){
var show=(g.getAttribute("data-cat")===f);
g.classList.toggle("is-hidden",!show);
Array.prototype.forEach.call(g.querySelectorAll(".shot"),function(sh){
var ok=!q||sh.textContent.toLowerCase().indexOf(q)>-1;
sh.classList.toggle("is-hidden",!ok);
if(show){total++;if(ok)vis++;}
});
});
tags.forEach(function(t){t.classList.toggle("is-active",t.getAttribute("data-filter")===f);});
setBandBg(f);
if(count){count.textContent=(q?vis+" / "+total:total)+" trabajos";}
}
if(search){search.addEventListener("input",function(){applyFilter(currentFilter);});}
tags.forEach(function(t){
t.addEventListener("click",function(){
applyFilter(t.getAttribute("data-filter"));
if(!t.closest("#trabajos")){
var dest=document.getElementById("trabajos");
if(dest){dest.scrollIntoView({behavior:"smooth"});}
}
});
});
applyFilter("production");
var box=document.getElementById("lightbox");
var boxImg=document.getElementById("lightboxImg");
var boxCap=document.getElementById("lightboxCap");
var boxClose=document.getElementById("lightboxClose");
function openBox(src,alt){
boxImg.src=src;boxImg.alt=alt||"";boxCap.textContent=alt||"";
box.hidden=false;document.body.style.overflow="hidden";boxClose.focus();
}
function closeBox(){box.hidden=true;boxImg.removeAttribute("src");document.body.style.overflow="";}
Array.prototype.forEach.call(document.querySelectorAll(".work-grid .shot"),function(sh){
var img=sh.querySelector("img");
sh.addEventListener("click",function(){openBox(img.currentSrc||img.src,img.alt);});
});
boxClose.addEventListener("click",closeBox);
box.addEventListener("click",function(e){if(e.target===box){closeBox();}});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!box.hidden){closeBox();}});
var reel=document.getElementById("reel");
var reelPlay=document.getElementById("reelPlay");
if(reel&&reelPlay){
var reelSrc=reel.getAttribute("data-src");
var reelEmbed=reel.getAttribute("data-embed");
if(!reelSrc&&!reelEmbed){reel.classList.add("is-empty");reelPlay.setAttribute("aria-label","Reel disponible próximamente");}
reelPlay.addEventListener("click",function(){
if(!reelSrc&&!reelEmbed){return;}
var el;
if(reelEmbed){
el=document.createElement("iframe");
el.src=reelEmbed+(reelEmbed.indexOf("?")>-1?"&":"?")+"autoplay=1";
el.allow="autoplay; fullscreen; picture-in-picture";
el.allowFullscreen=true;
el.title="Reel de KREA.TURES";
}else{
el=document.createElement("video");
el.src=reelSrc;el.controls=true;el.autoplay=true;el.playsInline=true;
}
el.className="reel__media";
reel.classList.add("is-playing");
reel.appendChild(el);
});
}
var form=document.getElementById("contactForm");
var note=document.getElementById("formNote");
if(form){
form.addEventListener("submit",function(){
if(note){note.textContent="Abriendo tu email para enviar el mensaje…";}
});
}
})();



/* Logo principal: en pantallas táctiles, tocar voltea la tarjeta */
(function(){var f=document.getElementById('logoFlip');if(!f)return;
f.addEventListener('click',function(){if(window.matchMedia('(hover:none)').matches)f.classList.toggle('is-flipped')});})();

/* Bandas del portfolio: parallax suave del fondo */
(function(){var bgs=Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
if(!bgs.length||window.matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var tick=false;
function upd(){tick=false;var vh=window.innerHeight;
bgs.forEach(function(b){var r=b.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;
var p=(r.top+r.height/2-vh/2);b.style.transform='translate3d(0,'+(p*-0.22).toFixed(1)+'px,0)'})}
function req(){if(!tick){tick=true;requestAnimationFrame(upd)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);upd();})();

/* Tags de Servicios: a la izquierda, y si hay salto de línea la última fila se centra */
(function(){var box=document.querySelector("#servicios .tags");if(!box)return;
var chips=Array.prototype.slice.call(box.querySelectorAll(".tag"));
function layout(){chips.forEach(function(c){c.style.marginLeft="";});
var rows=[],top=null;chips.forEach(function(c){var t=c.offsetTop;if(t!==top){rows.push([]);top=t;}rows[rows.length-1].push(c);});
if(rows.length<2)return;
var last=rows[rows.length-1],first=last[0],end=last[last.length-1];
var w=end.offsetLeft+end.offsetWidth-first.offsetLeft;
var m=(box.clientWidth-w)/2-first.offsetLeft+box.offsetLeft*0;
first.style.marginLeft=Math.max(0,m)+"px";}
layout();addEventListener("resize",layout);
if(document.fonts&&document.fonts.ready){document.fonts.ready.then(layout);}
addEventListener("load",layout);})();
