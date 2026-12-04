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
