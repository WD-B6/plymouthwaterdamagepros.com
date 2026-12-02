(function(){
var d=document,root=d.documentElement,t=d.querySelector('.nav-toggle'),dr=d.querySelector('.mob-drawer'),ov=d.querySelector('.mob-overlay');
function open(){dr.classList.add('open');ov.classList.add('open');root.style.overflow='hidden';t.setAttribute('aria-expanded','true');dr.setAttribute('aria-hidden','false')}
function close(){dr.classList.remove('open');ov.classList.remove('open');root.style.overflow='';t.setAttribute('aria-expanded','false');dr.setAttribute('aria-hidden','true')}
if(t&&dr&&ov){
t.addEventListener('click',open);
ov.addEventListener('click',close);
d.querySelector('.mclose').addEventListener('click',close);
dr.addEventListener('click',function(e){if(e.target.closest('a'))close()});
d.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
window.addEventListener('resize',function(){if(window.innerWidth>768)close()});
}
})();
