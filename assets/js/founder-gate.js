
/* Founder gate + Write-link reveal. Unlock only for Resofactor's
   GitHub logins, verified live against api.github.com/user. */
(function(){
"use strict";
var ALLOW={resofactor:1,ctpix:1};
var SLUG="fin-dsp";
function reveal(){document.body.classList.add("founder-unlocked");
document.querySelectorAll(".founder-only").forEach(function(n){n.style.display=""});
var main=document.querySelector("#founderEditor .editor-main");
if(main){main.removeAttribute("inert");main.removeAttribute("aria-hidden")}}
function lock(){document.body.classList.remove("founder-unlocked");
var main=document.querySelector("#founderEditor .editor-main");
if(main){main.setAttribute("inert","");main.setAttribute("aria-hidden","true")}}
function status(m){var n=document.getElementById("gateStatus");if(n)n.textContent=m}
function verify(token){
if(!token)return Promise.resolve(null);
return fetch("https://api.github.com/user",{headers:{"Authorization":"Bearer "+token,"Accept":"application/vnd.github+json"}})
.then(function(r){return r.ok?r.json():null})
.then(function(me){return (me&&me.login&&ALLOW[String(me.login).toLowerCase()])?me.login:null})
.catch(function(){return null})}
function unlock(login,token){
try{sessionStorage.setItem("founder-editor-unlocked",login);
if(token)sessionStorage.setItem("founder-editor-token",token)}catch(e){}
var t=document.getElementById("token");
if(t&&token&&!t.value)t.value=token;
reveal();status("Unlocked for "+login+".")}
function tryTokens(list){
var chain=Promise.resolve(null);
list.forEach(function(token){chain=chain.then(function(done){
return done||verify(token).then(function(login){return login?{login:login,token:token}:null})})});
return chain}
function storedTokens(){
var out=[];
try{out.push(sessionStorage.getItem("founder-editor-token"))}catch(e){}
try{out.push(localStorage.getItem("founder-blog-gh-token"))}catch(e){}
return out.filter(Boolean)}
function check(){
var tokens=storedTokens();
if(window.FIN_DSP_AUTH&&FIN_DSP_AUTH.signedIn())tokens.unshift(FIN_DSP_AUTH.getToken());
if(!tokens.length){status(SLUG==="fin-dsp"?"Sign in with GitHub as Resofactor to unlock.":"Paste your GitHub token to unlock.");return}
status("Checking sign-in…");
tryTokens(tokens).then(function(hit){
if(hit)unlock(hit.login,hit.token);
else{try{sessionStorage.removeItem("founder-editor-unlocked")}catch(e){}
status("Locked. This editor opens only for Resofactor.")}})}
function wire(){
lock();
var btn=document.getElementById("gateUnlock");
if(btn)btn.addEventListener("click",function(){
var token=(document.getElementById("gateToken")||{}).value||"";
token=token.trim();
if(!token){status("Paste your GitHub token first.");return}
status("Checking…");
verify(token).then(function(login){
if(login)unlock(login,token);
else status("That token is not Resofactor's. Editor stays locked.")})});
var sign=document.getElementById("gateSignIn");
if(sign)sign.addEventListener("click",function(){
if(window.FIN_DSP_AUTH)FIN_DSP_AUTH.startLogin("/blog/editor.html")});
var bar=document.querySelector("#founderEditor .editor-bar");
if(bar&&!document.getElementById("gateLock")){
var lockBtn=document.createElement("button");
lockBtn.className="btn";lockBtn.id="gateLock";lockBtn.type="button";
lockBtn.textContent="🔒 Lock";
lockBtn.addEventListener("click",function(){
try{sessionStorage.removeItem("founder-editor-token");
sessionStorage.removeItem("founder-editor-unlocked")}catch(e){}
window.location.reload()});
bar.appendChild(lockBtn)}
check();
if(SLUG==="fin-dsp"){var tries=0;(function wait(){
if(window.FIN_DSP_AUTH){FIN_DSP_AUTH.onAuthChange(check);check();return}
if(++tries<40)setTimeout(wait,250)})()}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",wire);
else wire();
})();
