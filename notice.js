(function(){
'use strict';
const note=document.getElementById('simulation-notice'),close=document.getElementById('dismiss-simulation'),show=document.getElementById('show-simulation');
if(!note||!close||!show)return;
close.addEventListener('click',()=>{note.hidden=true;show.hidden=false;show.setAttribute('aria-expanded','false');show.focus({preventScroll:true});});
show.addEventListener('click',()=>{note.hidden=false;show.hidden=true;show.setAttribute('aria-expanded','true');close.focus({preventScroll:true});});
})();
