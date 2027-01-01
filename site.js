'use strict';
const $=s=>document.querySelector(s);
const strings=[...document.querySelectorAll('[data-en]')];
strings.forEach(el=>el.dataset.th=el.textContent);
const windows=/^Win/i.test(navigator.userAgentData?.platform||navigator.platform||'');
const android=/Android/i.test(navigator.userAgent)||navigator.userAgentData?.platform==='Android';
const phone=android||/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
$('.client750').hidden=!windows||phone;
if(android){
 const apk=$('.platforms a[href$=".apk"]');
 if(apk){apk.classList.add('apk-first');$('.platforms').prepend(apk);}
}
const lang=$('#lang'),download=$('#downloadBtn'),notice=$('#notice');
let en=location.hash==='#en';
try{en=en||localStorage.getItem('stillLang')==='en'}catch{}
function render(){
 document.documentElement.lang=en?'en':'th';
 document.title=en?'Still Remember — เรื่องที่ยังจำ':'เรื่องที่ยังจำ — Still Remember';
 for(const el of strings)el.textContent=en?el.dataset.en:el.dataset.th;
 lang.innerHTML=en?'<span>TH /</span> EN':'TH <span>/ EN</span>';
 notice.textContent=android?(en?"Download the Android APK directly. No launcher required.":"Android กดดาวน์โหลด APK ได้โดยตรง ไม่ต้องติดตั้ง Client"):en?"Windows · Open the EXE directly. Mac and Linux test builds · Extract the full ZIP.":"Windows เปิด EXE ได้ทันที • Mac และ Linux รุ่นทดสอบ ให้แตก ZIP ก่อนเปิด";
}
lang.onclick=()=>{en=!en;render();try{localStorage.setItem('stillLang',en?'en':'th')}catch{}};
const modal=$('dialog'),gallery=[...document.querySelectorAll('.grid button')];
let current=0;
function show(i){
 current=(i+gallery.length)%gallery.length;
 const btn=gallery[current];
 $('dialog img').src=btn.querySelector('img').src;
 $('dialog img').alt=btn.querySelector('span').textContent;
 $('dialog span').textContent=(current+1)+' / '+gallery.length+'  ·  '+$('dialog img').alt;
 if(!modal.open)modal.showModal()
}
gallery.forEach((b,i)=>b.onclick=()=>show(i));
$('#close').onclick=()=>modal.close();
$('#prev').onclick=()=>show(current-1);
$('#next').onclick=()=>show(current+1);
modal.onkeydown=e=>{if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)};
modal.onclick=e=>{if(e.target===modal)modal.close()};
render();

if(!windows)document.querySelectorAll(".build a[href^=https]").forEach(a=>{a.onclick=e=>{e.preventDefault();prompt(en?"Copy for Windows":"คัดลอกไปเปิดบน Windows",a.href)}});function sale(){if(Date.now()<Date.parse("2027-05-01T00:00:00+07:00"))return;$(".client750").hidden=true;download.removeAttribute("href");download.textContent="189 THB";notice.textContent=en?"Sales channel pending":"รอประกาศช่องทางซื้อ";document.querySelectorAll(".build a,.archive-link,.platforms a").forEach(a=>a.hidden=true);$("#get").textContent="189 THB"}sale();lang.addEventListener("click",sale);setInterval(sale,30000);

