(function(){
var SB='https://gxpwemtafortpwaxhhsy.supabase.co/rest/v1/games?select=*&order=sort_order.asc,name.asc',KEY='sb_publishable_tYddfYjXG7XQ22rj0-sO3g_pLlq60pP';
var $=function(i){return document.getElementById(i)};
var games=[],cat='الكل',q='',sel=[];
var NUMS=[{label:'يوسف',n:'201555371568'},{label:'ميدو',n:'201026797229'}];
try{sel=JSON.parse(localStorage.getItem('ys_sel')||'[]')}catch(e){}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var snap={};
function norm(r){var im=r.image||'';if(im.indexOf('http')!==0){var k=snap[r.id]||snap[String(r.name||'').trim().toLowerCase()];im=k||im}return{id:String(r.id),name:r.name,image:im,category:r.category||'أخرى',platform:r.platform||'PS4',vis:r.is_visible!==false&&r.vis!==false}}
function save(){try{localStorage.setItem('ys_sel',JSON.stringify(sel))}catch(e){}}
function byId(id){return games.find(function(g){return g.id===id})}
function chips(){var cs=['الكل'].concat(Array.from(new Set(games.map(function(g){return g.category}))));
  $('chips').innerHTML=cs.map(function(c){return '<button class="chip'+(c===cat?' on':'')+'" data-c="'+esc(c)+'">'+esc(c)+'</button>'}).join('')}
function render(){
  var list=games.filter(function(g){return cat==='الكل'||g.category===cat});
  $('count').textContent=list.length+' لعبة';$('empty').hidden=list.length>0;
  $('grid').innerHTML=list.map(function(g,i){return '<button class="card'+(sel.indexOf(g.id)>-1?' on':'')+'" data-id="'+g.id+'"><div class="cover"><img src="'+esc(g.image)+'" alt="'+esc(g.name)+'" '+(i<30?'':'loading="lazy"')+'><span class="tick"></span></div><div class="t">'+esc(g.name)+'</div></button>'}).join('');
  cart();
}
function cart(){
  sel=sel.filter(function(id){return byId(id)});
  $('cartBar').hidden=!sel.length;$('cn').textContent=sel.length;
}
var tt;function toast(m){var t=$('toast');t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(function(){t.hidden=true},1400)}
function toggle(id){var i=sel.indexOf(id);var g=byId(id);if(i>-1){sel.splice(i,1);toast('تم الحذف: '+g.name)}else{sel.push(id);toast('تمت الإضافة: '+g.name)}save();
  document.querySelectorAll('.card[data-id="'+id+'"]').forEach(function(c){c.classList.toggle('on',sel.indexOf(id)>-1)});cart();}
function results(){
  var s=q.trim().toLowerCase();
  var box=$('sRes');if(!s){box.className='s-res';box.innerHTML='';return}
  var l=games.filter(function(g){return g.name.toLowerCase().indexOf(s)>-1}).slice(0,30);
  box.className='s-res has';
  box.innerHTML=l.length?l.map(function(g){var on=sel.indexOf(g.id)>-1;return '<button class="row'+(on?' on':'')+'" data-id="'+g.id+'"><img src="'+esc(g.image)+'" alt=""><span>'+esc(g.name)+'</span><i>'+(on?'تمت الإضافة ✓':'إضافة +')+'</i></button>'}).join(''):'<p class="empty">مفيش لعبة بالاسم ده.</p>';
}
function msg(){return 'السلام عليكم، عايز أطلب الألعاب دي من Yousef Store:\n'+sel.map(function(id,i){return (i+1)+'. '+byId(id).name}).join('\n')+'\n\nالإجمالي: '+sel.length+' لعبة'}
function openCart(){
  $('cList').innerHTML=sel.map(function(id){var g=byId(id);return '<li><img src="'+esc(g.image)+'" alt=""><span>'+esc(g.name)+'</span><button data-r="'+id+'" aria-label="حذف">&times;</button></li>'}).join('');
  var t=encodeURIComponent(msg());
  $('cBtns').innerHTML=NUMS.map(function(o,i){return '<a class="wbtn'+(i?' alt':'')+'" target="_blank" rel="noopener" href="https://wa.me/'+o.n+'?text='+t+'">اطلب '+sel.length+' لعبة من '+o.label+' على WhatsApp</a>'}).join('');
  $('cartOv').hidden=false;document.body.style.overflow='hidden';
}
function closeAll(){$('cartOv').hidden=true;$('searchOv').hidden=true;document.body.style.overflow=''}
function set(list){list.forEach(function(r){if(r.image&&r.image.indexOf('img/')===0||r.image&&r.image.indexOf('/img/')===0){var p=r.image.replace(/^\//,'');snap[r.id]=p;snap[String(r.name).trim().toLowerCase()]=p}});
  games=list.map(norm).filter(function(g){return g.vis&&g.image});$('statCount').textContent=games.length+'+';chips();render()}
$('chips').addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;cat=b.dataset.c;chips();render()});
$('grid').addEventListener('click',function(e){var c=e.target.closest('.card');if(c)toggle(c.dataset.id)});
$('fab').onclick=function(){$('searchOv').hidden=false;$('q').focus()};
$('q').addEventListener('input',function(e){q=e.target.value;results()});
$('sRes').addEventListener('click',function(e){var r=e.target.closest('.row');if(!r)return;toggle(r.dataset.id);results()});
$('sClose').onclick=closeAll;$('cClose').onclick=closeAll;
$('searchOv').addEventListener('click',function(e){if(e.target===this)closeAll()});
$('cartOv').addEventListener('click',function(e){if(e.target===this)closeAll()});
$('openCart').onclick=openCart;
$('cList').addEventListener('click',function(e){var b=e.target.closest('[data-r]');if(!b)return;toggle(b.dataset.r);if(!sel.length){closeAll()}else openCart()});
$('clear').onclick=function(){sel=[];save();render();closeAll()};
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll()});
$('yr').textContent=new Date().getFullYear();
Promise.resolve().then(function(){if(window.GAMES)set(window.GAMES)}).then(function(){
  return fetch(SB,{headers:{apikey:KEY,Authorization:'Bearer '+KEY}}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){if(d&&d.length)set(d)});
}).catch(function(){});
})();
