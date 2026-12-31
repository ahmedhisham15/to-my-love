// 1 يناير 2027، الساعة 12:00 صباحًا بتوقيت القاهرة (UTC+2).
const launchTime = new Date('2027-01-01T00:00:00+02:00').getTime();
const countdownScreen = document.getElementById('countdownScreen');
const siteContent = document.getElementById('siteContent');
function unlockGift(){document.body.classList.remove('locked');document.body.classList.add('unlocked');siteContent.setAttribute('aria-hidden','false');countdownScreen.setAttribute('aria-hidden','true');clearInterval(countdownInterval);}
function updateCountdown(){const remaining=launchTime-Date.now();if(remaining<=0){unlockGift();return;}const d=Math.floor(remaining/86400000),h=Math.floor((remaining%86400000)/3600000),m=Math.floor((remaining%3600000)/60000),s=Math.floor((remaining%60000)/1000);document.getElementById('days').textContent=String(d).padStart(2,'0');document.getElementById('hours').textContent=String(h).padStart(2,'0');document.getElementById('minutes').textContent=String(m).padStart(2,'0');document.getElementById('seconds').textContent=String(s).padStart(2,'0');}
// النسخة النهائية: تفتح تلقائيًا عند منتصف الليل يوم 1 يناير 2027 بتوقيت القاهرة.
function unlockGift(){
  document.body.classList.remove('locked');
  document.body.classList.add('unlocked');
  siteContent.setAttribute('aria-hidden','false');
  countdownScreen.setAttribute('aria-hidden','true');
  clearInterval(countdownInterval);
}
function updateCountdown(){
  const remaining = launchTime - Date.now();
  if (remaining <= 0) { unlockGift(); return; }
  const d = Math.floor(remaining / 86400000);
  const h = Math.floor((remaining % 86400000) / 3600000);
  const m = Math.floor((remaining % 3600000) / 60000);
  const s = Math.floor((remaining % 60000) / 1000);
  document.getElementById('days').textContent = String(d).padStart(2,'0');
  document.getElementById('hours').textContent = String(h).padStart(2,'0');
  document.getElementById('minutes').textContent = String(m).padStart(2,'0');
  document.getElementById('seconds').textContent = String(s).padStart(2,'0');
}
updateCountdown();
const countdownInterval = setInterval(updateCountdown, 250);
// الصور image1.jpg إلى image21.jpg في نفس فولدر ملفات الموقع.
const gallery=document.getElementById('gallery');const images=Array.from({length:21},(_,i)=>`image${i+1}.jpg`);let currentImage=0;
images.forEach((src,index)=>{const card=document.createElement('div');card.className='photo-card';const img=document.createElement('img');img.src=src;img.alt=`صورة ${index+1} لشهد`;img.loading='lazy';img.onerror=()=>{card.innerHTML=`<div class="missing">حطي الصورة هنا جنب ملفات الموقع<br>image${index+1}.jpg</div>`;};card.appendChild(img);card.addEventListener('click',()=>openLightbox(index));gallery.appendChild(card);});
const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('show');entry.target.classList.add('visible');observer.unobserve(entry.target);}});},{threshold:.12});document.querySelectorAll('.section-hidden,.photo-card').forEach(el=>observer.observe(el));
const lightbox=document.getElementById('lightbox'),lightboxImage=document.getElementById('lightboxImage'),imageCount=document.getElementById('imageCount');function openLightbox(index){currentImage=index;updateLightbox();lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}function updateLightbox(){lightboxImage.src=images[currentImage];imageCount.textContent=`${currentImage+1} / ${images.length}`;}function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');document.body.style.overflow='';}
document.getElementById('closeLightbox').addEventListener('click',closeLightbox);document.getElementById('prevImage').addEventListener('click',()=>{currentImage=(currentImage-1+images.length)%images.length;updateLightbox();});document.getElementById('nextImage').addEventListener('click',()=>{currentImage=(currentImage+1)%images.length;updateLightbox();});lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});document.addEventListener('keydown',e=>{if(!lightbox.classList.contains('open'))return;if(e.key==='Escape')closeLightbox();if(e.key==='ArrowLeft')document.getElementById('nextImage').click();if(e.key==='ArrowRight')document.getElementById('prevImage').click();});
document.getElementById('openGift').addEventListener('click',()=>{document.getElementById('letter').scrollIntoView({behavior:'smooth'});burstHearts();});document.getElementById('replay').addEventListener('click',()=>{window.scrollTo({top:0,behavior:'smooth'});burstHearts();});
function burstHearts(){const layer=document.querySelector('.floating-hearts');for(let i=0;i<18;i++){const heart=document.createElement('span');heart.className='float-heart';heart.textContent=Math.random()>.5?'♥':'♡';heart.style.left=`${Math.random()*100}%`;heart.style.fontSize=`${14+Math.random()*22}px`;heart.style.animationDuration=`${3+Math.random()*3}s`;layer.appendChild(heart);setTimeout(()=>heart.remove(),6500);}}
setInterval(()=>{const layer=document.querySelector('.floating-hearts'),heart=document.createElement('span');heart.className='float-heart';heart.textContent='♥';heart.style.left=`${Math.random()*100}%`;heart.style.fontSize=`${12+Math.random()*15}px`;heart.style.animationDuration=`${7+Math.random()*5}s`;layer.appendChild(heart);setTimeout(()=>heart.remove(),12500);},1100);

// زر الرفض يرد برسالة مرحة، وزر الموافقة يشغل احتفالًا.
const noButton=document.getElementById('noButton');
const chooseHint=document.getElementById('chooseHint');
const yesButton=document.getElementById('yesButton');
const yesResult=document.getElementById('yesResult');
noButton.addEventListener('click',()=>{
  chooseHint.textContent='اختاري أيوه يا حبيبتي 😘❤️';
  noButton.animate([{transform:'translateX(0) rotate(0)'},{transform:'translateX(-12px) rotate(-5deg)'},{transform:'translateX(12px) rotate(5deg)'},{transform:'translateX(0) rotate(0)'}],{duration:350});
});
yesButton.addEventListener('click',()=>{
  chooseHint.textContent='';
  yesResult.textContent='ياااه! أحلى بداية لـ 2027 ❤️ بحبك يا شهد! 🎆';
  yesResult.classList.remove('show');void yesResult.offsetWidth;yesResult.classList.add('show');
  launchCelebration();
});
function launchCelebration(){
  const symbols=['❤️','💖','💕','✨','🎉','🎆','🌹','💗','⭐'];
  for(let i=0;i<95;i++){
    const piece=document.createElement('span');piece.className='explosion-piece';
    piece.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    const angle=Math.random()*Math.PI*2,distance=130+Math.random()*Math.min(innerWidth,innerHeight)*.55;
    piece.style.setProperty('--dx',`${Math.cos(angle)*distance}px`);
    piece.style.setProperty('--dy',`${Math.sin(angle)*distance}px`);
    piece.style.setProperty('--rot',`${Math.random()*900-450}deg`);
    piece.style.animationDelay=`${Math.random()*.25}s`;document.body.appendChild(piece);
    setTimeout(()=>piece.remove(),2400);
  }
  burstHearts();setTimeout(burstHearts,450);
}
