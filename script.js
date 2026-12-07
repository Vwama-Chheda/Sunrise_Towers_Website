// Missing images: show a labelled placeholder instead of a broken icon
document.querySelectorAll('.frame img,.brand img').forEach(function(i){
  function miss(){var f=i.closest('.frame');if(f){f.classList.add('missing')}else{i.style.display='none'}}
  i.addEventListener('error',miss);
  if(i.complete&&!i.naturalWidth){miss()}
});
// Mobile menu
var m=document.getElementById('menu'),n=document.getElementById('nav');
if(m){m.addEventListener('click',function(){m.setAttribute('aria-expanded',n.classList.toggle('open'))})}
// Enquiry form validation
var form=document.getElementById('enquiry');
if(form){form.addEventListener('submit',function(e){
  e.preventDefault();var ok=true;
  form.querySelectorAll('[required]').forEach(function(f){
    var msg='';
    if(!f.value.trim()){msg='Please fill in this field.'}
    else if(f.type==='email'&&!/^\S+@\S+\.\S+$/.test(f.value)){msg='Enter a valid email address.'}
    else if(f.type==='tel'&&!/^[+\d][\d\s-]{7,}$/.test(f.value)){msg='Enter a valid phone number.'}
    f.parentElement.querySelector('.err').textContent=msg;if(msg){ok=false}
  });
  if(ok){form.style.display='none';document.getElementById('thanks').style.display='block'}
})}
// Scroll effects: header shadow, and content that rises into place
var hd=document.querySelector('header');
function onScroll(){hd.classList.toggle('scrolled',window.scrollY>10)}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  var io=new IntersectionObserver(function(list){list.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
  document.querySelectorAll('main .wrap > :not(.facts):not(.trio):not(.chips), .facts > *, .trio > *, .chips > *').forEach(function(el){
    var i=Array.prototype.indexOf.call(el.parentNode.children,el);
    el.style.setProperty('--d2',(i%4)*0.1+'s');el.classList.add('reveal');io.observe(el);
  });
}
// Dawn: as you scroll through the hero, the night sky warms into sunrise
var hero=document.querySelector('.hero');
if(hero){
  function dawn(){hero.style.setProperty('--d',Math.min(Math.max(window.scrollY/(hero.offsetHeight*.8),0),1).toFixed(3))}
  window.addEventListener('scroll',dawn,{passive:true});dawn();
}
