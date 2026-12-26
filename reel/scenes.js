/* Scenes for motion reels. Each scene builds its DOM once and returns draw(t). */
const $=(h,p)=>{const d=document.createElement('div');d.innerHTML=h.trim();const e=d.firstChild;(p||document.getElementById('stage')).appendChild(e);return e};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const e3=x=>1-Math.pow(1-cl(x),3), io=x=>{x=cl(x);return x*x*(3-2*x)}, P=(t,s,d)=>e3((t-s)/d);
const pop=(el,p,y=40)=>{el.style.opacity=p;el.style.transform=`translateY(${(1-p)*y}px)`};
const gbp=(v,dp=0)=>'£'+v.toLocaleString('en-GB',{minimumFractionDigits:dp,maximumFractionDigits:dp});
const S={
swap(){
  $(`<div class="card" style="inset:0 0 120px 0"><div style="height:64px;background:#E6EAF0;display:flex;gap:12px;align-items:center;padding-left:28px"><i class="d"></i><i class="d"></i><i class="d"></i></div>
  <div style="padding:44px 52px"><div id="lg" style="display:inline-block;font-weight:800;font-size:46px;letter-spacing:-.03em;padding:14px 28px;border-radius:14px;color:#fff"></div>
  <div class="big" style="font-size:70px;line-height:1.05;margin-top:40px">Trusted advisers.<br>Tailored solutions.</div><div style="font-size:34px;color:#5B6472;margin-top:24px">Client-focused. Partner-led. Experienced.</div></div></div>`);
  document.querySelectorAll('.d').forEach(d=>d.style.cssText='width:16px;height:16px;border-radius:9px;background:#AEB7C4');
  const c=$(`<div class="abs big num" style="left:0;bottom:0;font-size:60px"></div>`), lg=document.getElementById('lg');
  const F=[['Firm A','#0042C7'],['Firm B','#0F7A55'],['Firm C','#9A3412'],['Firm D','#5B21B6'],['Your firm?','#0A0A0A']], T=[-1,.9,1.7,2.5,3.3];
  return t=>{let i=0;T.forEach((s,k)=>{if(t>=s)i=k});const p=i?P(t,T[i],.25):1;lg.textContent=F[i][0];lg.style.background=F[i][1];lg.style.transform=`rotate(${(1-p)*-7}deg) scale(${1+.35*(1-p)})`;
    c.textContent=t<4.2?`Fits: ${i+1} firm${i?'s':''}`:'Fits every one of them';c.style.transform=`scale(${t>=4.2?1+.12*(1-P(t,4.2,.3)):1+.12*(1-p)})`;c.style.transformOrigin='left bottom'}},
margin(){
  const a=$(`<div class="abs" style="left:0;top:0;font-size:38px;color:var(--dim);font-weight:600">Monthly fee</div>`), f=$(`<div class="abs big num" style="left:0;top:44px;font-size:190px;line-height:1"></div>`), op=$(`<div class="abs big" style="right:0;top:-8px;font-size:50px;color:var(--acc)"></div>`);
  $(`<div class="abs" id="trk" style="left:0;top:290px;width:846px;height:150px;border-radius:24px;overflow:hidden;background:var(--soft)"><div id="cst" class="abs" style="left:0;top:0;bottom:0;background:#F8F9FA;color:#0A0A0A;font-weight:700;font-size:38px;display:flex;align-items:center;padding-left:32px">Cost £255</div><div id="mg" class="abs" style="top:0;bottom:0;right:0;background:var(--acc)"></div></div>`);
  const m=$(`<div class="abs big num" style="right:0;top:470px;font-size:120px;line-height:1;color:var(--acc)"></div>`), l=$(`<div class="abs" style="left:0;top:500px;font-size:42px;font-weight:700">Actual margin</div>`), cs=document.getElementById('cst'), mg=document.getElementById('mg');
  return t=>{const u=io((t-.8)/1.2), v=io((t-4.2)/1.2), fee=255+63.75*u+21.25*v, k=(fee-255)/fee;f.textContent=gbp(fee,t>.8&&t<5.4?2:0);cs.style.width=(100*(1-k))+'%';mg.style.width=(100*k)+'%';
    m.textContent=Math.round(k*100)+'%';m.style.transform=`scale(${1+.25*(1-P(t,2,.4))*(t>2?1:0)+.25*(1-P(t,5.4,.4))*(t>5.4?1:0)})`;m.style.transformOrigin='right top';op.textContent=t<.8?'':t<4.2?'cost + 25%':'cost ÷ 0.75'}},
ailogo(){
  const shapes=['<circle cx="50" cy="50" r="30"/>','<path d="M50 18 82 78H18z"/>','<rect x="22" y="22" width="56" height="56" rx="8"/>','<path d="M20 50a30 30 0 0 1 60 0z"/>','<path d="M50 16 80 34v32L50 84 20 66V34z"/>','<path d="M24 24h22v52H24zM54 24h22v52H54z"/>'], g=[];
  for(let i=0;i<30;i++){const x=(i%6)*144,y=Math.floor(i/6)*92;g.push($(`<div class="abs" style="left:${x}px;top:${y}px;width:126px;height:80px;border-radius:14px;background:#F8F9FA;display:flex;align-items:center;justify-content:center"><svg width="58" height="58" viewBox="0 0 100 100" fill="${['#0042C7','#0A0A0A','#334155','#7AA7FF'][(i*7)%4]}" style="transform:rotate(${(i*47)%4*45}deg)">${shapes[(i*5)%6]}</svg></div>`))}
  const h=$(`<div class="abs big num" style="left:0;bottom:4px;font-size:72px;line-height:1"></div>`), c=$(`<div class="abs big num" style="right:0;bottom:0;font-size:136px;line-height:.9;color:var(--acc)"></div>`);
  return t=>{const n=Math.floor(cl(1+29*(t/4.2),1,30));g.forEach((e,i)=>{const p=i<1?1:P(t,(i)/29*4.2,.25);e.style.opacity=p*(t>4.4?1-.72*P(t,4.4+i*.01,.4):1);e.style.transform=`scale(${.5+.5*p})`});h.textContent=n+(n>1?' hours':' hour');c.textContent=gbp(n*40);c.style.transform=`scale(${t>4.4?1+.18*(1-P(t,4.4,.4)):1})`;c.style.transformOrigin='right bottom'}},
journey(){
  const pc=$(`<div class="abs big num" style="left:0;top:0;font-size:210px;line-height:1"></div>`), lb=$(`<div class="abs" style="left:0;top:218px;font-size:40px;font-weight:600;color:var(--dim)">of the buying journey, already done</div>`);
  $(`<div class="abs" style="left:0;top:330px;width:846px;height:96px;border-radius:48px;background:var(--soft);overflow:hidden"><div id="fl" style="height:100%;background:var(--acc);border-radius:48px"></div></div>`);
  const mk=$(`<div class="abs" style="left:${846*.556}px;top:300px;width:8px;height:156px;background:#fff;border-radius:4px"></div>`), ml=$(`<div class="abs big" style="left:${846*.556-6}px;top:474px;font-size:44px">You speak here</div>`);
  const row=$(`<div class="abs" style="left:0;top:566px;width:846px;display:flex;justify-content:space-between"></div>`),ch=['Website','Reviews','Partner profiles','AI answers'].map(x=>$(`<div style="font-size:30px;font-weight:700;padding:14px 21px;border-radius:40px;background:#F8F9FA;color:#0A0A0A;white-space:nowrap">${x}</div>`,row));
  const f=document.getElementById('fl');
  return t=>{const v=55.6*io((t+.35)/4.1);pc.textContent=(v>=55.59?'55.6':v.toFixed(0))+'%';f.style.width=Math.max(11,v)+'%';ch.forEach((c,i)=>pop(c,P(t,.8+i*.7,.3)));const p=P(t,3.8,.35);mk.style.opacity=p;mk.style.transform=`scaleY(${p})`;pop(ml,p,-24)}},
seven(){
  const R=[[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[2,1]].map(([c,r],i)=>{const x=c*216+(r?108:0),y=r*300;const e=$(`<div class="abs" style="left:${x}px;top:${y}px;width:190px;text-align:center"><div class="av" style="width:170px;height:170px;border-radius:50%;margin:0 auto;position:relative;overflow:hidden"><i style="position:absolute;left:57px;top:34px;width:56px;height:56px;border-radius:50%;background:#fff"></i><i style="position:absolute;left:27px;top:100px;width:116px;height:120px;border-radius:58px;background:#fff"></i></div><div class="tg" style="font-size:31px;font-weight:700;margin-top:18px;white-space:nowrap"></div></div>`);return e});
  const k=1;
  return t=>{R.forEach((e,i)=>{const av=e.querySelector('.av'),tg=e.querySelector('.tg');if(i===k){const p=P(t,.7,.35);av.style.background=t>.7?'var(--acc)':'rgba(255,255,255,.28)';av.style.transform=`scale(${1+.12*p})`;tg.textContent='Knows you';tg.style.opacity=p;tg.style.color='var(--acc)'}
    else{const j=i>k?i-1:i,p=P(t,2.2+j*.3,.3);av.style.background='rgba(255,255,255,.28)';av.style.opacity=1-.35*p;tg.textContent='Stranger';tg.style.opacity=p}})}},
shortlist(){
  const b=$(`<div class="abs" style="left:0;top:0;width:846px;height:112px;border-radius:56px;background:#F8F9FA;color:#0A0A0A;font-size:38px;font-weight:600;display:flex;align-items:center;padding-left:48px"><span id="q"></span></div>`);
  const mk=(x,n,tx)=>$(`<div class="card" style="left:${x}px;top:150px;width:408px;height:480px;padding:36px 34px"><div style="font-size:34px;font-weight:700;color:#0042C7">${n}</div><div class="big" style="font-size:44px;line-height:1.1;margin-top:22px;letter-spacing:-.035em">${tx}</div><div class="rs big" style="position:absolute;left:34px;bottom:32px;font-size:40px"></div></div>`);
  const A=mk(0,'Firm A','A full-service firm for ambitious businesses'),B=mk(438,'Firm B','Succession and exit for owner-managed manufacturers'),q=document.getElementById('q'),s='Selling my manufacturing firm';
  return t=>{q.textContent=s.slice(0,Math.floor(cl(8+(t/1.8)*s.length,8,s.length)))+(t<4&&Math.floor(t*3)%2?'|':'');const a=P(t,3.3,.4),w=P(t,4.4,.4);A.style.opacity=1-.62*a;A.style.transform=`translateY(${26*a}px)`;A.querySelector('.rs').textContent=t>3.3?'Could be anyone':'';B.style.transform=`translateY(${-14*w}px) scale(${1+.035*w})`;B.style.boxShadow=`0 0 0 ${10*w}px var(--acc)`;const r=B.querySelector('.rs');r.textContent=t>4.4?'That’s me':'';r.style.color='#0042C7'}},
tiers(){
  const C=[['Green','#34D399',9,'Go ahead'],['Amber','#FBBF24',8,'Named approver'],['Red','#F87171',3,'Never']],order=[0,1,0,2,0,1,1,0,0,1,2,0,1,0,1,0,2,1,0,1],cnt=[0,0,0],it=[];
  const nums=C.map(([n,c,,l],i)=>{$(`<div class="abs" style="left:${i*290}px;top:0;width:266px;height:500px;border-radius:26px;background:var(--soft)"></div>`);$(`<div class="abs" style="left:${i*290}px;top:586px;width:280px;font-size:32px;font-weight:700;color:var(--dim)">${l}</div>`);return $(`<div class="abs big num" style="left:${i*290}px;top:514px;font-size:70px;line-height:1;color:${c}"></div>`)});
  order.forEach((k,i)=>{const s=cnt[k]++;it.push([k,.15+i*.2,$(`<div class="abs" style="left:${k*290+24+(s%2)*113}px;top:${412-Math.floor(s/2)*78}px;width:104px;height:66px;border-radius:12px;background:${C[k][1]}"></div>`)])});
  return t=>{const n=[0,0,0];it.forEach(([k,s,e],i)=>{const p=i<3?1:cl((t-s)/.32);if(p>=1)n[k]++;const dy=-(1-p*p)*380,top=parseFloat(e.style.top);e.style.opacity=p>0&&top+dy>6?1:0;e.style.transform=`translateY(${dy}px)`;if(k<2&&t>4.4)e.style.opacity=1-.6*P(t,4.4,.4)});nums.forEach((e,k)=>{e.textContent=n[k];if(k===2){e.style.transform=`scale(${t>4.4?1.1+.12*(1-P(t,4.4,.4)):1})`;e.style.transformOrigin='left top'}})}},
};
window.boot=(name,payAt,total)=>{const draw=S[name](),h=document.getElementById('hook'),p=document.getElementById('payoff');
  window.setT=t=>{const o=P(t,payAt-.15,.15),i=P(t,payAt,.35);h.style.opacity=1-o;p.style.opacity=i;p.style.transform=`translateY(${(1-i)*40}px)`;draw(t)};
  window.fits=()=>{const b=[];[h,p].forEach(e=>{if(e.scrollHeight>e.clientHeight+4||e.scrollWidth>e.clientWidth)b.push(e.id)});const c=document.querySelector('.cap');if(c.offsetHeight>84)b.push('caption');return b};
  setT(0)};
