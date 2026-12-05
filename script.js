
document.addEventListener('DOMContentLoaded', function(){
 const btn=document.querySelector('.menu-button'), nav=document.querySelector('.nav-inner');
 if(btn&&nav) btn.addEventListener('click',()=>{nav.classList.toggle('open');btn.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false')});
 const current=location.pathname.split('/').pop()||'index.html';
 document.querySelectorAll('.nav-inner a').forEach(a=>{if(a.getAttribute('href')===current)a.classList.add('active')});
});
