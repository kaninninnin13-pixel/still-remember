'use strict';
const $=s=>document.querySelector(s);
const strings=[...document.querySelectorAll('[data-en]')];
strings.forEach(el=>el.dataset.th=el.textContent);
const windows=/^Win/i.test(navigator.userAgentData?.platform||navigator.platform||'');
const url='https://github.com/kaninninnin13-pixel/still-remember/releases/download/v7.1.1/StillRemember.exe';
const lang=$('#lang'),download=$('#downloadBtn'),notice=$('#notice');
let en=location.hash==='#en';
try{en=en||localStorage.getItem('stillLang')==='en'}catch{}
function render(){
 document.documentElement.lang=en?'en':'th';
 document.title=en?'Still Remember — เรื่องที่ยังจำ':'เรื่องที่ยังจำ — Still Remember';
 for(const el of strings)el.textContent=en?el.dataset.en:el.dataset.th;
 lang.innerHTML=en?'<span>TH /</span> EN':'TH <span>/ EN</span>';
 download.textContent=windows?(en?'Download for Windows ↓':'ดาวน์โหลดสำหรับ Windows ↓'):(en?'Copy link for Windows':'คัดลอกลิงก์ไปเปิดบน Windows');
 notice.textContent=windows?(en?'Open StillRemember.exe directly. No installer needed.':'เปิดไฟล์ StillRemember.exe ได้เลย ไม่ต้องติดตั้ง'):(en?'The game runs on Windows 64-bit only.':'เกมนี้รองรับเฉพาะ Windows 64 บิต');
 if(!windows)$('#get').textContent=en?'Get Windows link ↓':'รับลิงก์สำหรับ Windows ↓';
}
lang.onclick=()=>{en=!en;render();try{localStorage.setItem('stillLang',en?'en':'th')}catch{}};
download.onclick=async()=>{
 if(windows){location.assign(url);return}
 const site=location.origin+location.pathname;
 try{await navigator.clipboard.writeText(site);notice.textContent=en?'Copied. Open this link on your Windows PC.':'คัดลอกแล้ว เปิดลิงก์นี้บนคอมพิวเตอร์ Windows'}
 catch{window.prompt(en?'Copy this link':'คัดลอกลิงก์นี้',site)}
};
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

if(!windows)document.querySelectorAll(".build a[href^=https]").forEach(a=>{a.onclick=e=>{e.preventDefault();prompt(en?"Copy for Windows":"คัดลอกไปเปิดบน Windows",a.href)}});function sale(){if(Date.now()<Date.parse("2027-05-01T00:00:00+07:00"))return;download.disabled=true;download.onclick=null;download.textContent="189 THB";notice.textContent=en?"Sales channel pending":"รอประกาศช่องทางซื้อ";document.querySelectorAll(".build a,.archive-link").forEach(a=>a.hidden=true);$("#get").textContent="189 THB"}sale();lang.addEventListener("click",sale);setInterval(sale,30000);
