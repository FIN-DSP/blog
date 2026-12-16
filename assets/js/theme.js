/* Theme/width bridge: shares the main site's saved theme + width
   (same origin, same localStorage keys as the main site). */
(function(){var KEY='findsp-theme';var VALID=['ctp-phase-i','club-ctp-light','club-ctp-medium','club-ctp-medium-dark','club-ctp-dark','calamares','light','medium','eos','eos-light','eos-medium','eos-medium-dark','eos-dark','space-cadet-light','space-cadet-medium','space-cadet-medium-dark','space-cadet-dark','founder','founder-light','founder-medium','founder-medium-dark','founder-dark','midnight-blue','midnight','ctpeteams','ctpeteams-ii','ctpenn','ctpenn-ii','tecknotronic-psy','tecknotronic-matrix','ctpix','cdomain-light','cdomain-medium','cdomain-medium-dark','cdomain-dark','cdomain-singularity','cdomain-singularity-light','cdomain-singularity-medium','cdomain-singularity-medium-dark','cdomain-singularity-dark','frey-light','frey-medium','frey-medium-dark','frey-dark','dark','nuke-dark','matrix','amber','catppuccin','cerulean','synthwave','dracula','nord','cyberpunk','tokyonight','solarized','void-signal','plasma-field','cathode-green','deep-current','convergence','convergence-light','convergence-medium','convergence-medium-dark','convergence-dark','corporate','l-files-dark','l-files-white','l-files-ctp-light','l-files-ctp-medium','l-files-ctp-medium-dark','l-files-ctp-dark'];
function apply(t){if(VALID.indexOf(t)>-1){document.documentElement.setAttribute('data-theme',t);
var sel=document.getElementById('themeSelect');if(sel)sel.value=t;}}
try{apply(localStorage.getItem(KEY)||'midnight');}catch(e){apply('midnight');}
try{var w=localStorage.getItem('ctp-width');
if(w==='full'||w==='nuke')document.documentElement.setAttribute('data-width',w);}catch(e){}
document.addEventListener('DOMContentLoaded',function(){
apply(document.documentElement.getAttribute('data-theme'));
var sel=document.getElementById('themeSelect');
if(sel)sel.addEventListener('change',function(){apply(sel.value);
try{localStorage.setItem(KEY,sel.value);}catch(e){}});
var wb=document.getElementById('widthToggle');
function paintWidth(){if(wb)wb.textContent='WIDTH: '+
(document.documentElement.getAttribute('data-width')==='full'?'Full':'Nuke');}
paintWidth();
if(wb)wb.addEventListener('click',function(){
var next=document.documentElement.getAttribute('data-width')==='full'?'nuke':'full';
document.documentElement.setAttribute('data-width',next);
try{localStorage.setItem('ctp-width',next);}catch(e){}paintWidth();});
var mode=document.getElementById('siteModeSelect');
if(mode){mode.value=document.documentElement.getAttribute('data-width')==='full'?'wide':'nuke';
mode.addEventListener('change',function(){
if(mode.value==='corporate'){window.location.href='/corporate/';return;}
var w=mode.value==='wide'?'full':'nuke';
document.documentElement.setAttribute('data-width',w);
try{localStorage.setItem('ctp-width',w);
localStorage.setItem('ctp-space-systems-width',w);}catch(e){}});}
});})();
