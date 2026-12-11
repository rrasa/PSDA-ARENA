// PSDA-ARENA - Renderer SVG/HTML dan mesin langkah
/* ===== Render ===== */
function draw(d){const C=k=>COL[k]||'#fff';
if(d.k=='bars'){const m=Math.max(...d.a,1);return '<div class="bars">'+d.a.map((v,k)=>`<div class="bw"><div class="bar" style="height:${Math.max(v/m*100,9)}%;background:${C(d.h[k])}">${v}</div><small>${k}<br>${(d.p&&d.p[k])||'&nbsp;'}</small></div>`).join('')+'</div>'}
if(d.k=='lin'){const I=d.it,b=(v,k,x='')=>`<div class="blk" style="background:${C(d.h[k])}">${x}${v}</div>`;
if(!I.length)return '<p class="mono">(struktur kosong, jalankan operasi di atas)</p>';
if(d.t=='stack')return '<div class="col">'+I.map((v,k)=>[v,k]).reverse().map(([v,k])=>b(v,k,k==I.length-1?'<small>TOP </small>':'')).join('')+'</div>';
if(d.t=='queue')return '<div class="row"><span class="tg">FRONT</span>'+I.map((v,k)=>b(v,k)).join('')+'<span class="tg">REAR</span></div>';
return '<div class="row"><span class="tg">HEAD</span><span class="tg">∅</span>'+I.map((v,k)=>`<span class="tg">⇄</span>`+`<div class="blk" style="background:${C(d.h[k])}"><small>prev</small> ${v} <small>next</small></div>`).join('')+'<span class="tg">⇄ ∅</span><span class="tg">TAIL</span></div>'}
if(d.k=='tree'){if(!d.t)return '<p class="mono">(pohon kosong, Insert angka atau Isi contoh)</p>';const o={k:0,a:[]};lay(d.t,0,o);const X=n=>n.x*50+30,Yy=n=>n.y*64+30,W=Math.max(o.k*50+30,360),H=Math.max(...o.a.map(n=>n.y))*64+64;let s=`<svg viewBox="0 0 ${W} ${H}" style="width:100%;min-width:${Math.min(W,560)}px">`;
o.a.forEach(n=>[[n.l,'#38BDF8'],[n.r,'#C084FC']].forEach(([c,k])=>c&&(s+=`<line x1="${X(n)}" y1="${Yy(n)}" x2="${X(c)}" y2="${Yy(c)}" stroke="${k}" stroke-width="4"/>`)));
o.a.forEach(n=>s+=`<circle cx="${X(n)}" cy="${Yy(n)}" r="20" fill="${C(d.h[n.v])}" stroke="#111" stroke-width="3"/><text x="${X(n)}" y="${Yy(n)+5}" text-anchor="middle" font-size="14" font-weight="700" fill="#111">${n.v}</text>`);return s+'</svg>'}
if(d.k=='graph'){let s='<svg viewBox="0 0 560 340" style="width:100%;min-width:480px">';E.forEach(([a,b,w])=>{const on=d.pa.some((p,k)=>k&&((d.pa[k-1]==a&&p==b)||(d.pa[k-1]==b&&p==a))),x=(N[a][1]+N[b][1])/2,y=(N[a][2]+N[b][2])/2;s+=`<line x1="${N[a][1]}" y1="${N[a][2]}" x2="${N[b][1]}" y2="${N[b][2]}" stroke="${on?'#4ADE80':'var(--ink)'}" stroke-width="${on?8:3}"/><rect x="${x-11}" y="${y-10}" width="22" height="18" fill="#FFE600" stroke="#111" stroke-width="2"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="12" font-weight="700" fill="#111">${w}</text>`});
N.forEach((n,k)=>s+=`<circle cx="${n[1]}" cy="${n[2]}" r="22" fill="${C(d.c[k])}" stroke="#111" stroke-width="3"/><text x="${n[1]}" y="${n[2]+4}" text-anchor="middle" font-size="11" font-weight="700" fill="#111">${n[0].slice(0,6)}</text>`);return s+'</svg>'}}
function show(){const s=steps[i],d=i<0?pre:s.d;$('#stage').innerHTML=draw(d);$('#cc').textContent=s?s.C:0;$('#ss').textContent=s?s.S:0;$('#mem').textContent=d.mem||(d.a?'a = ['+d.a.join(', ')+']':'');$('#big').textContent='BIG-O: '+(BIG[algo]||'-');
const ln=s?s.ln:-1;$('#pc').innerHTML=(PC[algo]||[]).map((t,k)=>`<div class="pl${k==ln?' on':''}">${String(k+1).padStart(2,'0')}: ${esc(t)}${k==ln?'  ◀ AKTIF':''}</div>`).join('');
$('#nar').innerHTML=`<b>Narator</b> <span class="mono" style="font-size:12px">(langkah ${i+1}/${steps.length})</span><br>`+(pend?'❓ Tebak dulu: apa yang terjadi di langkah berikutnya? Tekan Maju lagi untuk melihat jawaban.':s?s.n:steps.length?'Siap. Tekan Maju Satu Langkah atau Spasi.':'Pilih operasi atau tekan Jalankan untuk memulai.')}
function idle(){return z==1?li(algo,L[algo]):z==2?sn(D,{}):z==3?tr():gr({})}
function rf(){stop();steps=[];i=-1;pend=0;if($('#a'))algo=$('#a').value;pre=idle();show()}
function run(g,a){stop();algo=a;cnt={C:0,S:0};pre=idle();steps=[...g];i=-1;pend=0;show()}
function next(){if(!steps.length)return;if(quiz&&!pend&&i<steps.length-1){pend=1;show();return}pend=0;if(i<steps.length-1)i++;else stop();show()}
function prev(){pend=0;if(i>-1)i--;show()}
function reset(){stop();i=-1;pend=0;show()}
function fin(){stop();if(steps.length)i=steps.length-1;pend=0;show()}
function stop(){clearInterval(tm);tm=0;$('#ap').textContent='▶ Putar otomatis'}
function auto(){if(tm){stop();return}if(!steps.length)return;$('#ap').textContent='⏸ Jeda';tm=setInterval(()=>{if(i>=steps.length-1){stop();return}pend=0;i++;show()},900*$('#sp').value)}
function toggleQuiz(){quiz=!quiz;pend=0;$('#qz').textContent='MODE KUIS: '+(quiz?'ON':'OFF');show()}
document.addEventListener('keydown',e=>{if(e.code=='Space'&&!/INPUT|SELECT|BUTTON|TEXTAREA/.test(e.target.tagName)){e.preventDefault();next()}});
