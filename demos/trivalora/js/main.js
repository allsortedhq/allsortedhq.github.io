(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded',false)}});
document.getElementById('qform').addEventListener('submit',function(e){
 e.preventDefault();var f=e.target,v=function(k){return (f.elements[k].value||'').trim()};
 var t='Hola TriValora, quiero cotizar.\n';
 if(v('n'))t+='Nombre: '+v('n')+'\n';
 t+='Me interesa: '+v('p')+'\n';
 if(v('c'))t+='Comuna/localidad: '+v('c')+'\n';
 if(v('m'))t+='Detalle: '+v('m');
 window.open('https://wa.me/56992211072?text='+encodeURIComponent(t),'_blank','noopener');
});
})();
