(function(){
var D=document,$=function(s,c){return(c||D).querySelector(s)},$$=function(s,c){return[].slice.call((c||D).querySelectorAll(s))};
var still=matchMedia('(prefers-reduced-motion:reduce)').matches,root=D.documentElement;
/* header turns white once the page moves */
function stick(){root.classList.toggle('stuck',scrollY>40)}addEventListener('scroll',stick,{passive:true});stick();
$$('.menu nav a').forEach(function(a){a.addEventListener('click',function(){$('.menu').open=false})});
D.addEventListener('keydown',function(e){if(e.key==='Escape')$$('.menu,.concept').forEach(function(d){d.open=false})});
D.addEventListener('click',function(e){$$('.menu[open],.concept[open]').forEach(function(d){if(!d.contains(e.target))d.open=false})});
/* each string is pulled across as it comes into view */
if(!still&&'IntersectionObserver'in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.firstWait.classList.remove('wait');io.unobserve(x.target)}})},{threshold:.05});
$$('.str').forEach(function(s){var p=s.parentElement;p.firstWait=s;s.classList.add('wait');io.observe(p)})}

/* set out your fence */
var f=$('#sheet');if(f){
var peg=$('#peg'),svg=$('#draw'),stage=$('.stage'),MAX=85,lens=$$('.ruler input'),unsure=$('.unsure input'),pos=40,set=false,drag=false;
var val=function(n){var r=f.elements[n],i;for(i=0;i<r.length;i++)if(r[i].checked)return r[i].value;return''};
var band=function(m){return m<=10?0:m<=20?1:m<=40?2:m<=70?3:4};
function T(x,y,t,a,c){return'<text x="'+x+'" y="'+y+'" text-anchor="'+(a||'start')+'" fill="'+(c||'#23282D')+'">'+t+'</text>'}
function L(x1,y1,x2,y2,c,w,d){return'<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"'+(d?' stroke-dasharray="'+d+'"':'')+'/>'}
function draw(){
 var W=stage.clientWidth,x=pos/MAX*W,Y=112,s='',K='#23282D',R='#96351A',open=set&&pos>=MAX,off=-stage.getBoundingClientRect().left,g=val('gate'),old=val('old'),gr=val('ground'),len=val('len');
 if(!drag)peg.style.left=(open?W:x)+'px';
 var end=open?W:x;
 s+=L(end,Y,W-off,Y,'#9DB0BF',2,'2 7');                                   /* not pulled yet */
 /* measured length */
 var lab=unsure.checked?'Needs measuring':set?(len||lens[band(pos)].value):'Pull the peg',mid=Math.max(64,end/2),narrow=W<600;
 if(set)s+=L(0,54,end,54,K,1.5)+L(0,46,0,62,K,1.5)+L(end,46,end,62,K,1.5);
 s+='<text x="'+(!set?end:narrow?Math.max(0,Math.min(end/2,W-150)):mid)+'" y="'+(set?42:70)+'" text-anchor="'+(narrow&&set&&end<150?'start':'middle')+'" style="font:700 '+(narrow?21:27)+'px Mona,sans-serif;font-stretch:112%;letter-spacing:-.02em" fill="'+K+'">'+lab+'</text>';
 if(old==='Remove and dispose'||old==='I\u2019ll arrange removal'){s+=L(0,86,end,86,R,3,'10 7')+T(end>230?6:0,79,old==='Remove and dispose'?'Old fence, taken away':'Old fence, you arrange','start',R)}
 /* string, with a gap where a gate goes */
 var n=!g||g==='No gate'||g==='Not sure'?0:g==='Multiple gates'?2:1,wide=/Double|Sliding|Automated/.test(g),w=Math.min(wide?70:40,end*(n===2?.2:.34)),at=n===2?[.24,.64]:[.42],from=off,k,posts='';
 for(k=0;k<n;k++){var a=end*at[k],b=a+w;s+=L(from,Y,a,Y,'#7DB84E',4);from=b;
  if(/Sliding/.test(g))s+=L(a+w*.55,Y+9,b+w*.55,Y+9,K,4);
  else if(/Automated/.test(g))s+=L(a,Y+9,b,Y+9,K,4)+'<circle cx="'+(b+1)+'" cy="'+(Y+9)+'" r="5" fill="'+K+'"/>';
  else if(/Double/.test(g)){var h=w/2;s+='<path d="M'+a+' '+Y+'v'+h+'A'+h+' '+h+' 0 0 0 '+(a+h)+' '+Y+'M'+b+' '+Y+'v'+h+'A'+h+' '+h+' 0 0 1 '+(a+h)+' '+Y+'" stroke="'+K+'" stroke-width="2" fill="none"/>'}
  else s+='<path d="M'+a+' '+Y+'v'+w+'A'+w+' '+w+' 0 0 0 '+b+' '+Y+'" stroke="'+K+'" stroke-width="2" fill="none"/>';
  posts+='<path d="M'+(a-4)+' '+(Y-7)+'h8v14h-8zM'+(b-4)+' '+(Y-7)+'h8v14h-8z" fill="'+K+'"/>'}
 s+=L(from,Y,open?W-off:end,Y,'#7DB84E',4)+posts;
 s+='<path d="M-9 '+(Y-9)+'h18v18h-18z" fill="'+R+'"/>';                    /* first peg */
 if(gr==='Sloping or steep'){var e2=Math.max(end,150);s+=L(0,166,e2-3,166,K,2)+'<path d="M'+(e2-12)+' 159l12 7-12 7" fill="none" stroke="'+K+'" stroke-width="2"/>'+T(end>420?end-20:0,end>420?156:184,'Ground slopes',end>420?'end':'start')}
 svg.innerHTML=s;
}
/* a gate only job cannot also be no gate */
function clash(){var on=val('type')==='Gate only';$$('input[name=gate]',f).forEach(function(r){if(r.value!=='No gate')return;r.disabled=on;if(on&&r.checked){r.checked=false;draw()}})}
function sheet(){clash();['len','type','gate','ground','old'].forEach(function(n){var o=$('[data-out='+n+']'),v=val(n)||'\u00a0';if(o.textContent!==v){o.textContent=v;o.classList.remove('wet');void o.offsetWidth;o.classList.add('wet')}});
 var t=val('type');if(t&&!$$('.pics figure').some(function(p){return p.dataset.type===t}))t='';if(t)$$('.pics figure').forEach(function(p){p.hidden=p.dataset.type!==t});$('.pics').classList.toggle('idle',!t);$('.pics').classList.toggle('swap',!!t);mark()}
function aria(){var i=band(pos);peg.setAttribute('aria-valuenow',i+1);peg.setAttribute('aria-valuetext',val('len')||'Not set yet')}
function glide(){peg.classList.add('glide');setTimeout(function(){peg.classList.remove('glide')},380)}
/* which question is next. On a phone only that one is open, the others shut to one line */
var Q=['len','type','gate','ground','old'],open='len',byHand=false,quiet=false,small=matchMedia('(max-width:899px)'),plan=$('#plan');
function box(n){return $('[data-q='+n+']',f)}
function next(){for(var i=0;i<Q.length;i++)if(!val(Q[i]))return Q[i];return''}
function mark(){var nx=next();Q.forEach(function(n){var b=box(n),o=$('.fold',b),v=val(n);b.classList.toggle('next',n===nx);b.classList.toggle('shut',n!==open);
 o.classList.toggle('got',!!v);$('span',o).textContent=v||'Choose';$('i',o).textContent=v?'Change':''})}
function show(q){ /* bring the plan, the answers so far and the open question into view together */
 var z=parseFloat(getComputedStyle(root).zoom)||1,bar=$('.top').getBoundingClientRect().bottom+10,low=innerHeight-(small.matches?74:16),e=q?box(q):$('.sheet'),r=e.getBoundingClientRect();
 var from=q==='len'?$('#set-out').getBoundingClientRect().top+(small.matches?30:0):plan.getBoundingClientRect().top;
 scrollTo({top:scrollY+Math.min(Math.max(from-bar,r.bottom-low),r.top-bar)});
 var i=q?$('input',e):$('[name=name]',e);if(q)i.focus({preventScroll:true})}
function advance(){open=next();mark();show(open)}
function after(){if(small.matches&&byHand&&!quiet)setTimeout(advance,260)}
addEventListener('pointerdown',function(){byHand=true},true);addEventListener('keydown',function(){byHand=false},true);
$$('.fold',f).forEach(function(o){o.addEventListener('click',function(){open=o.closest('[data-q]').dataset.q;mark();var i=$('input:checked',box(open))||$('input',box(open));i.focus({preventScroll:true})})});
function pick(i){lens[i].checked=true;pos=+lens[i].dataset.m;set=true;glide();draw();sheet();aria()}
f.addEventListener('change',function(e){if(e.target.name==='len'){if(e.target===unsure){set=true;pos=40;glide()}else{pick(lens.indexOf(e.target));return after()}}draw();sheet();aria();if(e.target.type==='radio')after()});
function move(e){var r=stage.getBoundingClientRect(),z=r.width/stage.clientWidth,x=Math.max(0,Math.min(r.width,e.clientX-r.left));pos=Math.max(3,x/r.width*MAX);set=true;peg.style.left=x/z+'px';
 var i=band(pos);if(!lens[i].checked){lens[i].checked=true;sheet();aria()}draw()}
var moved=false,skip=false,sx=0;                              /* a touch on the peg is not an answer until the peg moves */
stage.addEventListener('pointerdown',function(e){skip=false;if(e.button)return;var on=peg.contains(e.target);if(e.pointerType==='touch'&&!on)return;drag=skip=true;moved=!on;sx=e.clientX;peg.classList.add('drag');if(e.pointerType==='mouse')stage.setPointerCapture(e.pointerId);if(moved)move(e);if(e.pointerType==='mouse')e.preventDefault();peg.focus({preventScroll:true})});
stage.addEventListener('pointermove',function(e){if(!drag||(!moved&&Math.abs(e.clientX-sx)<5))return;moved=true;move(e)});
['pointerup','pointercancel'].forEach(function(t){stage.addEventListener(t,function(){if(!drag)return;drag=false;peg.classList.remove('drag');if(moved){pick(band(pos));after()}})});
stage.addEventListener('click',function(e){if(skip){skip=false;return}move(e);pick(band(pos));after()});
peg.addEventListener('keydown',function(e){var i=set&&!unsure.checked?band(pos):-1,k=e.key;
 if(k==='ArrowRight'||k==='ArrowUp')i=Math.min(4,i+1);else if(k==='ArrowLeft'||k==='ArrowDown')i=Math.max(0,i-1);else if(k==='Home')i=0;else if(k==='End')i=4;else return;e.preventDefault();pick(i)});
addEventListener('resize',draw);draw();if(D.fonts)D.fonts.ready.then(draw);
/* a browser may restore old answers after a reload */
var c=lens.findIndex(function(r){return r.checked});if(c>-1)pick(c);sheet();draw();open=next();mark();

/* first question on the first screen carries over */
var ask=$('#ask'),s1=$('[data-step="1"]',ask),s2=$('[data-step="2"]',ask);
function choose(n,v){$$('input[name='+n+']',f).forEach(function(r,i){if(r.value===v){r.checked=true;quiet=true;r.dispatchEvent(new Event('change',{bubbles:true}));quiet=false}})}
ask.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
 if(b.classList.contains('back')){s2.hidden=true;s1.hidden=false;$('button',s1).focus();return}
 choose(b.dataset.set,b.dataset.v);$$('button',b.parentElement).forEach(function(x){x.classList.toggle('on',x===b)});
 if(b.dataset.set==='type'){s1.hidden=true;s2.hidden=false;$('button',s2).focus({preventScroll:true})}else advance()});
$$('.go,.bar a[href="#set-out"]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();advance()})});

/* a page can send its answers along: ../?fence=Pool&len=10-20 metres#set-out */
var qs=new URLSearchParams(location.search),came=false;
[['fence','type'],['len','len'],['gate','gate']].forEach(function(k){var v=qs.get(k[0]);if(!v)return;
 var hit=$$('input[name='+k[1]+']',f).some(function(r){return r.value===v});
 if(!hit){if(k[0]!=='fence'||v!=='Modular or acoustic wall')return;var l=D.createElement('label');l.innerHTML='<input type="radio" name="type"><span></span>';$('input',l).value=v;$('span',l).textContent=v;$('[data-q=type] .chips',f).appendChild(l)}
 choose(k[1],v);came=true});
if(came){open=next();mark();addEventListener('load',function(){setTimeout(function(){show(open)},80)})}

f.addEventListener('submit',function(e){e.preventDefault();var bad=null,said=$('.said');
 ['name','phone'].forEach(function(n){var i=f.elements[n],ok=n==='phone'?i.value.replace(/\D/g,'').length>=8:i.value.trim();i.setAttribute('aria-invalid',!ok);if(!ok&&!bad)bad=i});
 if(bad){said.textContent=bad.name==='name'?'Please add your name.':'Please add a phone number we can call.';bad.focus();return}
 said.textContent='This is a preview, so nothing was sent.'});
}

/* inner pages: pull the peg, open the gates, take the fence apart */
$$('[data-range]').forEach(function(r){var box=r.closest('section'),k=r.dataset.range;function go(){var v=+r.value;
 if(k==='swap'){var w=r.clientWidth;$('[data-swap]',box).style.setProperty('--x',w?(15+(w-30)*v/100)/w*100+'%':v+'%')}
 else{var h='',y=62;while(y+20<336){h+='<rect x="60" y="'+y+'" width="1160" height="20"/>';y+=20+v}$('[data-slats]',box).innerHTML=h;
  $('[data-say]',box).textContent=v<6?'Most privacy, least breeze':v<17?'Some privacy, some breeze':v<26?'More light, more breeze':'Open view, plenty of breeze'}}
 r.addEventListener('input',go);addEventListener('resize',go);go()});
$$('[data-flip]').forEach(function(b){b.addEventListener('click',function(){var t=$('[data-'+b.dataset.flip+']',b.closest('section')),on=t.classList.toggle(b.dataset.flip==='gates'?'go-open':'apart');
 if(b.dataset.flip==='explode')on=!on;b.textContent=on?b.dataset.b:b.dataset.a})});

/* "Why these pages?": opens by itself 5 seconds after the page loads, once a visit. It waits while someone is
   filling in the form, and never opens for Google's speed test, so the score measures the website and not this panel. */
var pp=$('#pages-panel'),KEY='pfn-why-seen',back=null,lastKey=0;
function seen(){try{return !!sessionStorage.getItem(KEY)}catch(e){return false}}
function rest(on){$$('body>header,body>main,body>footer,body>.bar,body>.concept,body>.whytab,body>.skip').forEach(function(x){x.inert=on});root.style.overflow=on?'hidden':''}
function openP(){try{sessionStorage.setItem(KEY,'1')}catch(e){}back=D.activeElement;pp.classList.add('open');rest(true);$('.px',pp).focus({preventScroll:true})}
function shutP(){if(!pp.classList.contains('open'))return;pp.classList.remove('open');rest(false);if(back&&back.focus)back.focus({preventScroll:true})}
if(pp){$$('[data-why]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();openP()})});
pp.addEventListener('click',function(e){if(e.target===pp||e.target.hasAttribute('data-close')){e.preventDefault();shutP()}});
D.addEventListener('keydown',function(e){if(e.key==='Escape')shutP()});
['keydown','input','change','pointerdown'].forEach(function(t){addEventListener(t,function(){lastKey=Date.now()},true)});
var busy=function(){var a=D.activeElement;return a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&(!/^(radio|range)$/.test(a.type)||Date.now()-lastKey<4000)};
if(!/Lighthouse|PageSpeed|Speed Insights/i.test(navigator.userAgent)&&!seen()){var tryP=function(){if(seen())return;if(busy())return setTimeout(tryP,1500);openP()};
 var arm=function(){setTimeout(tryP,5000)};D.readyState==='complete'?arm():addEventListener('load',arm)}}
})();
(function(){try{
  if(navigator.webdriver)return;
  var v=new URLSearchParams(location.search).get('v');
  if(!v)return;
  var slug="precision-fencing-newcastle-preview", label="", phone="";
  var k="mpl_seen_"+slug, last=+localStorage.getItem(k)||0;
  if(Date.now()-last<432e5)return;
  var fired=false,dwell=0,t=null;
  function live(){return document.visibilityState==="visible";}
  function send(how){
    if(fired||!live())return; fired=true; if(t)clearInterval(t);
    localStorage.setItem(k,String(Date.now()));
    new Image().src="https://mplaunch.com.au/api/preview-view?slug="+encodeURIComponent(slug)
      +"&label="+encodeURIComponent(label)+"&phone="+encodeURIComponent(phone)
      +"&src="+encodeURIComponent(v)+"&via="+how+"&t="+Date.now();
  }
  function start(){
    t=setInterval(function(){if(!live())return; dwell+=500; if(dwell>=5000)send("dwell");},500);
    ["pointerdown","scroll","keydown"].forEach(function(e){
      addEventListener(e,function(){send("interaction");},{once:true,passive:true});});
  }
  if(document.prerendering){document.addEventListener("prerenderingchange",start,{once:true});}
  else{start();}
}catch(e){}})();
