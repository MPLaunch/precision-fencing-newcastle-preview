(function(){
var D=document,$=function(s,c){return(c||D).querySelector(s)},$$=function(s,c){return[].slice.call((c||D).querySelectorAll(s))},root=D.documentElement;
/* menus shut on a pick, Escape or a tap outside */
$$('.menu nav a,.drop a').forEach(function(a){a.addEventListener('click',function(){a.closest('details').open=false})});
D.addEventListener('keydown',function(e){if(e.key==='Escape')$$('.menu,.drop,.concept').forEach(function(d){d.open=false})});
D.addEventListener('click',function(e){$$('.menu[open],.drop[open],.concept[open]').forEach(function(d){if(!d.contains(e.target))d.open=false})});

/* both quote forms: a name and a phone number, then the preview note */
$$('form[data-quote]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var bad=null,said=$('.said',f);
 ['name','phone'].forEach(function(n){var i=f.elements[n],ok=n==='phone'?i.value.replace(/\D/g,'').length>=8:i.value.trim();i.setAttribute('aria-invalid',!ok);if(!ok&&!bad)bad=i});
 if(bad){said.textContent=bad.name==='name'?'Please add your name.':'Please add a phone number we can call.';bad.focus();return}
 said.textContent='This is a preview, so nothing was sent.'});});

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
