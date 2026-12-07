(function(){
 'use strict';
 document.addEventListener('submit',function(ev){
  var f=ev.target;
  if(!f || f.tagName!=='FORM')return;
  var action=f.getAttribute('action')||'';
  if(f.hasAttribute('data-mail') || f.getAttribute('data-frozen')==='1' ||
    (f.method.toLowerCase()==='post' && (!action || action[0]==='/'))){
   ev.preventDefault();ev.stopImmediatePropagation();
   var note=f.querySelector('[data-pages-message]');
   if(!note){note=document.createElement('p');note.setAttribute('data-pages-message','');note.setAttribute('role','status');f.appendChild(note);}
   note.textContent='此页面提供静态资料浏览。需要收录或实时检测，请使用下方维渡 AI 入口。';
   var a=document.createElement('a');a.href='https://www.veridrop.cn/';a.textContent='前往维渡 AI';a.style.cssText='display:inline-block;margin:8px;color:#16a085;text-decoration:underline';note.appendChild(a);
  }
 },true);
})();
/* VD PROMOTIONS BEGIN */
(function(){
 'use strict';
 var cfg={"version": "20261207", "ads": [{"name": "维渡 AI", "url": "https://www.veridrop.cn/", "description": "API 中转站导航 · 价格与检测资料", "monogram": "VD", "class": "vd-veridrop"}, {"name": "ModelTool", "url": "https://www.modeltool.cn/", "description": "大模型降智检测 · GPT / Claude 等评测", "monogram": "MT", "class": "vd-modeltool"}], "placements": [{"key": "kk-vibe", "name": "kk-vibe", "domain": "kk-vibe.top", "url": "https://www.kk-vibe.top/r/u4n6vs", "matches": ["kk-vibe"]}, {"key": "sicoding", "name": "sicoding.ai", "domain": "sicoding.ai", "url": "https://sicoding.ai/sign-up?aff=xpmM&utm_source=veridrop.cn", "matches": ["sicoding.ai", "sicoding-ai"]}, {"key": "novaapi", "name": "novaapi.ai", "domain": "novaapi.ai", "url": "https://novaapi.ai/sign-up?aff=7eSg&utm_source=veridrop.cn", "matches": ["novaapi.ai", "novaapi-ai"]}]};
 var css="#veridrop-bar,#veridrop-bar-spacer,#veridrop-sheet{display:none!important}\n#vd-partner-panel{box-sizing:border-box;position:relative;z-index:1;width:min(1180px,calc(100% - 32px));margin:16px auto 24px;padding:16px;border:1px solid #cbdcd5;border-radius:16px;background:#f3f8f5;color:#19392e;font:14px/1.55 -apple-system,BlinkMacSystemFont,\"Segoe UI\",\"Microsoft YaHei\",sans-serif;text-align:left;isolation:isolate;flex:none}\n#vd-partner-panel *{box-sizing:border-box}\n#vd-partner-panel a{text-decoration:none!important;color:inherit}\n#vd-partner-panel .vd-panel-label{display:flex;align-items:center;justify-content:space-between;margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:.04em;color:#526d60}\n#vd-partner-panel .vd-owned-ads{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n#vd-partner-panel .vd-owned-ad{display:flex;align-items:center;gap:14px;min-width:0;padding:17px 18px;border-radius:12px;background:#126249;color:#fff!important;border:1px solid #105b43;transition:transform .15s,filter .15s}\n#vd-partner-panel .vd-owned-ad.vd-modeltool{background:#164e85;border-color:#164a7d}\n#vd-partner-panel .vd-owned-ad:hover{transform:translateY(-2px);filter:brightness(1.08)}\n#vd-partner-panel .vd-ad-monogram{display:grid;place-items:center;flex:none;width:42px;height:42px;border-radius:10px;background:#ffffff20;font-size:19px;font-weight:800;color:white}\n#vd-partner-panel .vd-ad-copy{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}\n#vd-partner-panel .vd-ad-copy strong{font-size:19px;line-height:1.3;color:#fff}\n#vd-partner-panel .vd-ad-copy span{font-size:13px;line-height:1.5;color:#e2f0ea;overflow-wrap:anywhere}\n#vd-partner-panel .vd-ad-arrow{font-size:24px;color:#ffffffc9;flex:none}\n#vd-partner-panel .vd-pinned-heading{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin:14px 0 8px;color:#294c3c;font-size:12px;font-weight:600}\n#vd-partner-panel .vd-pinned-heading small{font-size:11px;font-weight:400;color:#657a6e}\n#vd-partner-panel .vd-placements{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}\n#vd-partner-panel .vd-placement{display:flex;align-items:center;gap:10px;padding:11px 12px;background:#fff;border:1px solid #dce6de;border-radius:10px;min-width:0;color:#244d3b!important}\n#vd-partner-panel .vd-placement:hover{border-color:#449879;background:#eaf5ee}\n#vd-partner-panel .vd-placement-number{flex:none;width:27px;height:27px;border-radius:7px;background:#e6f2e9;display:grid;place-items:center;font-weight:800;color:#1f7053}\n#vd-partner-panel .vd-placement-copy{display:flex;flex-direction:column;min-width:0;gap:1px;overflow-wrap:anywhere}\n#vd-partner-panel .vd-placement-copy strong{font-size:15px;line-height:1.3;color:#214c39}\n#vd-partner-panel .vd-placement-copy small{font-size:11px;line-height:1.4;color:#637b6b}\n.vd-pinned-entry{box-sizing:border-box!important;position:relative!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;height:auto!important;min-width:0!important;min-height:128px!important;padding:18px!important;background:#f4faf6!important;border:1px solid #9bc5ad!important;border-radius:12px!important;color:#193b2b!important;text-align:left!important;box-shadow:none!important;overflow-wrap:anywhere!important}\n.vd-pinned-entry strong{font:700 18px/1.4 system-ui,sans-serif!important;color:#175f40!important}.vd-pinned-entry small{font:12px/1.5 system-ui,sans-serif!important;color:#516b59!important}\n.vd-pinned-entry .vd-entry-link{display:flex!important;flex-direction:column!important;gap:7px!important;min-width:0!important;color:#175f40!important;text-decoration:none!important;font:14px/1.5 system-ui,sans-serif!important}\n.vd-pinned-entry .vd-entry-link strong{font-size:18px!important;color:#175f40!important}\n.vd-pinned-entry .vd-entry-link small{font-size:12px!important;color:#516b59!important}\n.vd-sponsored-badge{display:inline-block!important;width:fit-content!important;max-width:100%!important;padding:3px 7px!important;margin:0 0 6px!important;border-radius:5px!important;background:#e4f3e9!important;color:#216a46!important;font:600 11px/1.4 system-ui,sans-serif!important}\ntr.vd-sponsored-row>td{background:#f0f8f2!important;color:#234c35!important;border-bottom:1px solid #d2e7d8!important;padding:12px!important;vertical-align:middle!important}\ntr.vd-sponsored-row a{color:#176042!important;text-decoration:underline!important}\n@media(max-width:600px){#vd-partner-panel{width:calc(100% - 20px);padding:11px;margin-bottom:18px;border-radius:12px}#vd-partner-panel .vd-owned-ads{gap:8px}#vd-partner-panel .vd-owned-ad{padding:12px 10px;gap:8px;align-items:flex-start}#vd-partner-panel .vd-ad-monogram{width:29px;height:29px;font-size:13px;border-radius:7px}#vd-partner-panel .vd-ad-copy strong{font-size:15px}#vd-partner-panel .vd-ad-copy span{font-size:11px}#vd-partner-panel .vd-ad-arrow{display:none}#vd-partner-panel .vd-placements{gap:6px}#vd-partner-panel .vd-placement{padding:9px 7px;gap:6px;align-items:flex-start}#vd-partner-panel .vd-placement-number{width:20px;height:22px;font-size:11px;border-radius:5px}#vd-partner-panel .vd-placement-copy strong{font-size:12px}#vd-partner-panel .vd-placement-copy small{font-size:10px}#vd-partner-panel .vd-pinned-heading{margin-top:11px;gap:4px 8px}}\n";
 var panelHtml="<section id=\"vd-partner-panel\" aria-label=\"广告与推广推荐\" data-vd-promotion-version=\"20261207\"><div class=\"vd-panel-label\"><span>广告 · 合作推荐</span><span>AD</span></div><div class=\"vd-owned-ads\"><a class=\"vd-owned-ad vd-veridrop\" data-vd-owned-ad=\"0\" href=\"https://www.veridrop.cn/\" target=\"_blank\" rel=\"noopener\"><span class=\"vd-ad-monogram\">VD</span><span class=\"vd-ad-copy\"><strong>维渡 AI</strong><span>API 中转站导航 · 价格与检测资料</span></span><span class=\"vd-ad-arrow\" aria-hidden=\"true\">↗</span></a><a class=\"vd-owned-ad vd-modeltool\" data-vd-owned-ad=\"1\" href=\"https://www.modeltool.cn/\" target=\"_blank\" rel=\"noopener\"><span class=\"vd-ad-monogram\">MT</span><span class=\"vd-ad-copy\"><strong>ModelTool</strong><span>大模型降智检测 · GPT / Claude 等评测</span></span><span class=\"vd-ad-arrow\" aria-hidden=\"true\">↗</span></a></div><div class=\"vd-pinned-heading\"><span>推广推荐 · 固定前三</span><small>推广展示顺序，检测与价格信息以实际页面为准</small></div><div class=\"vd-placements\"><a class=\"vd-placement\" data-vd-promotion-key=\"kk-vibe\" href=\"https://www.kk-vibe.top/r/u4n6vs\" target=\"_blank\" rel=\"sponsored noopener\"><span class=\"vd-placement-number\">1</span><span class=\"vd-placement-copy\"><strong>kk-vibe</strong><small>推广置顶 · 访问官网 ↗</small></span></a><a class=\"vd-placement\" data-vd-promotion-key=\"sicoding\" href=\"https://sicoding.ai/sign-up?aff=xpmM&amp;utm_source=veridrop.cn\" target=\"_blank\" rel=\"sponsored noopener\"><span class=\"vd-placement-number\">2</span><span class=\"vd-placement-copy\"><strong>sicoding.ai</strong><small>推广置顶 · 访问官网 ↗</small></span></a><a class=\"vd-placement\" data-vd-promotion-key=\"novaapi\" href=\"https://novaapi.ai/sign-up?aff=7eSg&amp;utm_source=veridrop.cn\" target=\"_blank\" rel=\"sponsored noopener\"><span class=\"vd-placement-number\">3</span><span class=\"vd-placement-copy\"><strong>novaapi.ai</strong><small>推广置顶 · 访问官网 ↗</small></span></a></div></section>";
 if(window.__vdPromotionsInstalled)return;
 window.__vdPromotionsInstalled=true;
 var style=document.createElement('style');style.id='vd-promotion-style';style.textContent=css;document.head.appendChild(style);
 var targets=cfg.placements;
 function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
 function keyOf(el){
  var saved=el.getAttribute('data-vd-pin-key');if(saved)return saved;
  var links=el.matches('a[href]')?[el]:Array.from(el.querySelectorAll('a[href]'));
  var hrefs=links.map(function(a){return a.getAttribute('href')||'';}).join(' ').toLowerCase();
  for(var i=0;i<targets.length;i++)if(targets[i].matches.some(function(m){return hrefs.indexOf(m)>=0;}))return targets[i].key;
  return '';
 }
 function badge(el,i){
  el.setAttribute('data-vd-pin-key',targets[i].key);
  if(!el.querySelector('[data-vd-placement-badge]')){
   var b=document.createElement('span');b.className='vd-sponsored-badge';b.setAttribute('data-vd-placement-badge','');b.textContent='推广置顶 '+(i+1);
   if(el.tagName==='TR'){var cell=el.querySelector('td');if(cell)cell.prepend(b);}
   else el.prepend(b);
  }
 }
 function makeEntry(template,i){
  var t=targets[i],el=document.createElement(template.tagName.toLowerCase());
  if(el.tagName==='TR'){
   el.className='vd-sponsored-row';
   var cells=template.querySelectorAll(':scope > td');
   var headers=Array.from(template.closest('table').querySelectorAll('thead th')).map(function(h){return h.textContent.trim();});
   var nameIndex=headers.findIndex(function(h){return /站点|站名|平台|服务商|供应商|Provider|Station/i.test(h);});
   if(nameIndex<0)nameIndex=(cells.length>2 && /^\s*[#🥇🥈🥉\d]/u.test(cells[0].textContent))?1:0;
   for(var c=0;c<Math.max(1,cells.length);c++){
    var td=document.createElement('td');td.textContent='—';
    if(c===nameIndex)td.innerHTML='<a href="'+esc(t.url)+'" target="_blank" rel="sponsored noopener">'+esc(t.name)+'</a><br><small>推广展示</small>';
    else if(c===0 && nameIndex!==0)td.textContent=String(i+1);
    else if(c===cells.length-1)td.innerHTML='<a href="'+esc(t.url)+'" target="_blank" rel="sponsored noopener">访问官网 ↗</a>';
    el.appendChild(td);
   }
  }else{
   el.className=template.className+' vd-pinned-entry';
   var inner='<strong>'+esc(t.name)+'</strong><small>'+esc(t.domain)+'</small><small>推广展示 · 访问官网 ↗</small>';
   if(el.tagName==='A'){el.href=t.url;el.target='_blank';el.rel='sponsored noopener';el.className+=' vd-entry-link';el.innerHTML=inner;}
   else el.innerHTML='<a class="vd-entry-link" href="'+esc(t.url)+'" target="_blank" rel="sponsored noopener">'+inner+'</a>';
   if(template.id && template.id.indexOf('station-')===0)el.id='station-vd-'+t.key;
  }
  badge(el,i);return el;
 }
 function pin(container,items){
  if(items.length<2)return;
  var pinned=targets.map(function(t){return items.find(function(el){return keyOf(el)===t.key;});});
  if(pinned.every(Boolean) && pinned.every(function(el,i){return items[i]===el;})){
   pinned.forEach(badge);return;
  }
  var anchor=items.find(function(el){return !keyOf(el);})||null;
  pinned.forEach(function(el,i){if(!el)el=makeEntry(items[0],i);else badge(el,i);container.insertBefore(el,anchor);});
  container.setAttribute('data-vd-rank-list','');
 }
 function excluded(el){return !!el.closest('#vd-partner-panel,#pages-veridrop-links,footer,nav,aside');}
 function applyRanks(){
  document.querySelectorAll('table tbody').forEach(function(body){
   if(excluded(body))return;var rows=Array.from(body.children).filter(function(e){return e.tagName==='TR'&&e.querySelector('td');});
   if(rows.length<3)return;
   var heads=Array.from(body.closest('table').querySelectorAll('th')).map(function(e){return e.textContent;}).join(' ');
   if(body.hasAttribute('data-vd-rank-list') || /站点|站名|中转站|供应商|服务商|平台|Provider|Station/i.test(heads) || rows.some(keyOf))pin(body,rows);
  });
  var groups=new Map();
  function add(parent,items){if(parent&&!excluded(parent)&&items.length>=2&&!groups.has(parent))groups.set(parent,items);}
  document.querySelectorAll('.station-list,.board,.rank-list,.lite-grid,#all-grid,.sites-grid,.station-grid,[data-vd-rank-list]').forEach(function(parent){
   if(parent.tagName==='TBODY')return;
   var items=Array.from(parent.children).filter(function(e){return e.matches('.station-card,.station-row,.rank-row,.prow,a[data-site-id],[data-vd-pin-key]') || (parent.id==='all-grid'&&e.tagName==='A');});
   add(parent,items);
  });
  document.querySelectorAll('.grid').forEach(function(parent){
   if(excluded(parent))return;var children=Array.from(parent.children);
   var items=children.filter(function(e){return (e.matches('.card')&&!!e.querySelector('.card-dom')) || e.matches('[data-site-id],[data-vd-pin-key]') || (e.tagName==='A'&&/partners\//.test(e.getAttribute('href')||''));});
   if(items.length>=2)add(parent,items);
  });
  document.querySelectorAll('[data-site-card],article[data-station-index],[id^="station-"]').forEach(function(el){
   var parent=el.parentElement;
   if(el.matches('article[data-station-index]')){var wrapper=el.closest('[id^="station-"]');if(wrapper){parent=wrapper.parentElement;add(parent,Array.from(parent.children).filter(function(e){return e.id.indexOf('station-')===0||e.hasAttribute('data-vd-pin-key');}));return;}}
   if(el.matches('[data-site-card]'))add(parent,Array.from(parent.children).filter(function(e){return e.matches('[data-site-card],[data-vd-pin-key]');}));
  });
  document.querySelectorAll('#list-root,[data-station-list]').forEach(function(root){
   var grids=Array.from(root.querySelectorAll('.grid')).filter(function(g){return g.children.length>=2&&g.querySelector('a[href]');});
   if(grids.length)add(grids[0],Array.from(grids[0].children));
  });
  document.querySelectorAll('a[href*="kk-vibe"],a[href*="sicoding.ai"],a[href*="novaapi.ai"]').forEach(function(a){
   if(excluded(a))return;
   var e=a;
   for(var depth=0;depth<4&&e&&e.parentElement;depth++,e=e.parentElement){
    var parent=e.parentElement;
    if(parent.tagName==='BODY'||parent.tagName==='MAIN')break;
    var siblings=Array.from(parent.children);
    if(siblings.length>=2&&(/grid|list|board/.test(parent.className)||((parent.tagName==='UL'||parent.tagName==='OL')&&siblings.every(function(s){return s.tagName==='LI';})))){
     add(parent,siblings.filter(function(s){return s.tagName===e.tagName;}));break;
    }
   }
  });
  groups.forEach(function(items,parent){pin(parent,items);});
 }
 function fit(){
  var p=document.getElementById('vd-partner-panel');if(!p)return;
  var offset=0;
  document.querySelectorAll('header,.nav,nav').forEach(function(h){var r=h.getBoundingClientRect();if(getComputedStyle(h).position==='fixed'&&r.height>20&&r.height<150&&r.top<150)offset=Math.max(offset,r.bottom);});
  p.style.marginTop=Math.ceil(offset+12)+'px';
 }
 var observer,timer;
 function run(){
  if(observer)observer.disconnect();
  if(!document.getElementById('vd-partner-panel')){var box=document.createElement('div');box.innerHTML=panelHtml;document.body.prepend(box.firstElementChild);}
  applyRanks();fit();
  if(observer)observer.observe(document.body,{childList:true,subtree:true});
 }
 function schedule(){clearTimeout(timer);timer=setTimeout(run,40);}
 function start(){
  observer=new MutationObserver(function(records){if(records.some(function(r){return !r.target.closest || !r.target.closest('#vd-partner-panel');}))schedule();});
  run();requestAnimationFrame(function(){run();});
  window.addEventListener('load',schedule);window.addEventListener('resize',schedule);
  document.addEventListener('change',schedule);document.addEventListener('input',schedule);
  document.addEventListener('click',function(e){if(!e.target.closest('#vd-partner-panel'))schedule();});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

/* VD PROMOTIONS END */
