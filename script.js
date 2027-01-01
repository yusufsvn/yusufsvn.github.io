const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),d=$('dialog');
$$('.proj .link[type="button"]').forEach(b=>b.onclick=()=>{
  const c=b.closest('.proj');
  $('#mb').textContent=c.querySelector('h3').textContent;
  $('#mo').textContent=c.querySelector('p').textContent;
  $('#ml').innerHTML=c.querySelector('ul').innerHTML;
  $('#mr').href=c.dataset.repo;

  const live=$('#mlive');
  if(c.dataset.live){live.href=c.dataset.live;live.hidden=false}
  else{live.hidden=true;live.removeAttribute('href')}

  const img=$('#mi');
  if(c.dataset.img){img.src=c.dataset.img;img.alt=c.querySelector('h3').textContent;img.hidden=false;img.onerror=()=>{img.hidden=true}}
  else{img.hidden=true;img.removeAttribute('src')}

  d.showModal();
});
$('#kapat').onclick=()=>d.close();
d.onclick=e=>{
  if(e.target===d){
    const r=d.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
  }
};
$$('[data-f]').forEach(b=>b.onclick=()=>{
  $$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $$('.proj').forEach(p=>p.hidden=b.dataset.f!=='all'&&p.dataset.cat!==b.dataset.f);
});
$('#kopya').onclick=()=>navigator.clipboard.writeText('yusuf_sevinc25@outlook.com').then(
  ()=>$('#durum').textContent='E-posta kopyalandı',
  ()=>$('#durum').textContent='Kopyalanamadı: yusuf_sevinc25@outlook.com'
);
const o=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('on');o.unobserve(e.target)}
}));
$$('section[id]').forEach(s=>o.observe(s));
