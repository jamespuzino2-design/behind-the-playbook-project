/* Book navigation: turn between chapters; leave scrolling within a page alone. */
(function(root){
'use strict';
const BOOK_PAGES=['index.html','decisions.html','journey.html','purpose.html'];
const LEGACY_CHAPTERS={challenge:'decisions.html',about:'purpose.html',context:'purpose.html'};
const pageName=path=>path.replace(/\/$/,'/index.html').split('/').pop()||'index.html';
function isProjectLink(href,current){
 const next=new URL(href,current),here=new URL(current);
 return next.origin===here.origin&&BOOK_PAGES.includes(pageName(next.pathname))&&next.search===here.search;
}
function pageDirection(from,to){
 const before=BOOK_PAGES.indexOf(pageName(new URL(from).pathname)),after=BOOK_PAGES.indexOf(pageName(new URL(to).pathname));
 return before>=0&&after>=0&&after<before?'backward':'forward';
}
function legacyDestination(href){
 const url=new URL(href);let id;
 try{id=decodeURIComponent(url.hash.slice(1));}catch{return null;}
 if(pageName(url.pathname)!=='index.html'||!LEGACY_CHAPTERS[id])return null;
 const target=new URL(LEGACY_CHAPTERS[id],url);
 target.search=url.search;target.hash=url.hash;
 return target.href;
}
if(typeof module!=='undefined'&&module.exports){module.exports={BOOK_PAGES,pageName,isProjectLink,pageDirection,legacyDestination};return;}
const doc=root.document,html=doc.documentElement,motion=root.matchMedia('(prefers-reduced-motion: reduce)');
let busy=false,nativeTransition=false;
const legacy=legacyDestination(root.location.href);
if(legacy){root.location.replace(legacy);return;}
function clearDirection(){html.removeAttribute('data-book-direction');html.classList.remove('is-book-turning');}
function setDirection(direction){html.dataset.bookDirection=direction;html.classList.add('is-book-turning');}
root.addEventListener('pageswap',event=>{
 if(!event.viewTransition)return;
 if(motion.matches){event.viewTransition.skipTransition();return;}
 const destination=event.activation?.entry?.url;
 if(destination)setDirection(pageDirection(root.location.href,destination));
});
root.addEventListener('pagereveal',event=>{
 if(!event.viewTransition){clearDirection();return;}
 if(motion.matches){event.viewTransition.skipTransition();clearDirection();return;}
 nativeTransition=true;
 const from=root.navigation?.activation?.from?.url;
 setDirection(from?pageDirection(from,root.location.href):'forward');
 event.viewTransition.finished.catch(()=>{}).finally(()=>{nativeTransition=false;clearDirection();});
});
root.addEventListener('pageshow',()=>{busy=false;if(!nativeTransition)clearDirection();});
function paperFallback(direction){
 return new Promise(resolve=>{
  const layer=doc.createElement('div');layer.className='book-fallback';layer.setAttribute('aria-hidden','true');layer.inert=true;
  const leaf=doc.createElement('div');leaf.className='book-fallback-leaf';
  const print=doc.createElement('div');print.className='book-fallback-print';
  const running=doc.createElement('span');running.textContent='BEHIND THE PLAYBOOK';
  const heading=doc.createElement('h2'),current=doc.querySelector('main h1');heading.textContent=(current?.innerText||current?.textContent||'Behind the Playbook').trim();
  print.append(running,heading);leaf.append(print);layer.append(leaf);doc.body.append(layer);
  let finished=false;
  const finish=()=>{if(finished)return;finished=true;layer.remove();resolve();};
  leaf.addEventListener('animationend',finish,{once:true});
  root.requestAnimationFrame(()=>{layer.dataset.direction=direction;layer.classList.add('is-turning');});
  root.setTimeout(finish,850);
 });
}
async function navigate(url){
 if(busy)return;
 busy=true;setDirection(pageDirection(root.location.href,url.href));
 try{await paperFallback(pageDirection(root.location.href,url.href));}
 catch{/* A missing animation must never prevent chapter navigation. */}
 finally{busy=false;clearDirection();root.location.assign(url.href);}
}
function init(){
 const menu=doc.querySelector('.chapter-menu');
 doc.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&menu?.open){menu.open=false;menu.querySelector('summary')?.focus();}
 });
 doc.addEventListener('click',event=>{
  if(menu?.open&&!menu.contains(event.target))menu.open=false;
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const link=event.target.closest?.('a[href]');
  if(!link||link.hasAttribute('download')||(link.target&&link.target!=='_self'))return;
  let url;try{url=new URL(link.href,root.location.href);}catch{return;}
  if(!isProjectLink(url.href,root.location.href))return;
  const samePage=pageName(url.pathname)===pageName(root.location.pathname);
  if(menu?.contains(link))menu.open=false;
  // Source anchors and Back to top keep the browser's standard behavior.
  if(samePage||motion.matches)return;
  if(!('onpagereveal' in root)){event.preventDefault();void navigate(url);}
 });
}
if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window!=='undefined'?window:globalThis);
