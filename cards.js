(function(){var g=document.getElementById('grid'),d=document.getElementById('dlg');if(!g)return;
var items=[].slice.call(g.children);
g.addEventListener('click',function(ev){var c=ev.target.closest('.cd-card,.cd-tile');if(!c)return;d.querySelector('.cd-dbody').innerHTML=c.querySelector('template').innerHTML;d.showModal();d.scrollTop=0});
d.addEventListener('click',function(ev){if(ev.target===d||ev.target.closest('.cd-x'))d.close()});
var chips=[].slice.call(document.querySelectorAll('.cd-chip[data-f]'));
chips.forEach(function(b){b.addEventListener('click',function(){chips.forEach(function(x){x.classList.remove('is-on')});b.classList.add('is-on');var f=b.dataset.f;items.forEach(function(c){var ok=f==='all'||(c.dataset.cat?c.dataset.cat===f:(' '+c.dataset.tags+' ').indexOf(' '+f+' ')>-1);c.hidden=!ok;if(ok){c.style.animation='none';c.offsetHeight;c.style.animation=''}})})});
var s=document.querySelector('.cd-sort');if(s){var by=false;s.addEventListener('click',function(){by=!by;s.textContent=by?'Sort: campaign order':'Sort: most impressions';items.slice().sort(function(a,b){return by?b.dataset.v-a.dataset.v:a.dataset.n-b.dataset.n}).forEach(function(c){g.appendChild(c)});s.classList.toggle('is-on',by)})}
})();