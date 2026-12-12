{
const page=document.body.dataset.page;
const P=[['app','Your app'],['portal','Progress portal'],['issues','Issue tracker'],['docs','Docs site']];
const bar=document.createElement('header');bar.className='sbar';
bar.innerHTML=`<a class="back" href="../#experience">← Cyclebyte</a><span class="tag">SAMPLE</span><span class="hide">Harbor Clinic: a made-up project to show what every client gets</span><nav>${P.map(p=>`<a href="${p[0]}.html" class="${p[0]===page?'on':''}">${p[1]}</a>`).join('')}</nav><button class="tt" type="button" aria-label="Toggle dark mode"><svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>`;
document.body.prepend(bar);
bar.querySelector('.tt').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('cb-theme',t)}catch(e){}};
const t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.append(t);
let h;window.toast=m=>{t.textContent=m;t.classList.add('on');clearTimeout(h);h=setTimeout(()=>t.classList.remove('on'),2600)};
}
