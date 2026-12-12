{
const page=document.body.dataset.page;
const P=[['app','Your app'],['portal','Progress portal'],['issues','Issue tracker'],['docs','Docs site']];
const bar=document.createElement('header');bar.className='sbar';
bar.innerHTML=`<a class="back" href="../#experience">← Cyclebyte</a><span class="tag">SAMPLE</span><span class="hide">Harbor Clinic: a made-up project to show what every client gets</span><nav>${P.map(p=>`<a href="${p[0]}.html" class="${p[0]===page?'on':''}">${p[1]}</a>`).join('')}</nav>`;
document.body.prepend(bar);
const t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.append(t);
let h;window.toast=m=>{t.textContent=m;t.classList.add('on');clearTimeout(h);h=setTimeout(()=>t.classList.remove('on'),2600)};
}
