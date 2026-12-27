{
const b=document.querySelector('.burger'),n=document.getElementById('nav');
b.addEventListener('click',()=>b.setAttribute('aria-expanded',n.classList.toggle('open')));
for(const f of document.querySelectorAll('.ask[data-wa]')){
  const q=s=>f.querySelector(s),d=new Date(),p=x=>String(x).padStart(2,'0'),out=q('.out');
  q('#date').min=`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`;
  f.addEventListener('submit',e=>{
    e.preventDefault();
    const v=i=>q('#'+i).value.trim();
    const t=['Hello! I have a question about a trip.','Trip: '+v('tour'),'Name: '+v('name'),v('date')&&'Start date: '+v('date'),'People: '+v('people'),v('more')&&'Notes: '+v('more')].filter(Boolean).join('\n');
    q('.msg').textContent=t;q('.go').href=`https://wa.me/${f.dataset.wa}?text=`+encodeURIComponent(t);q('.copy').textContent='Copy text';out.hidden=false;out.scrollIntoView({block:'nearest'});
  });
  f.addEventListener('input',()=>{out.hidden=true});
  q('.copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(q('.msg').textContent);q('.copy').textContent='Copied'}catch{q('.copy').textContent='Select the text to copy'}});
}
}
