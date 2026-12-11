// PSDA-ARENA - Kontrol UI per zona dan inisialisasi
/* ===== Zona UI ===== */
const OPS={stack:[['push','Push'],['pop','Pop']],queue:[['enq','Enqueue'],['deq','Dequeue']],dll:[['ih','Sisip depan'],['it','Sisip belakang'],['del','Hapus nilai']]};
const o2=a=>a.map(x=>`<option value="${x[0]}">${x[1]}</option>`).join('');
function ops(){$('#ops').innerHTML=OPS[$('#a').value].map(o=>`<button onclick="go1('${o[0]}')">${o[1]}</button>`).join('');rf()}
function go1(op){const m=$('#a').value,v=+$('#v').value;if($('#v').value===''&&op!='pop'&&op!='deq')return;run({stack:sop,queue:qop,dll:dop}[m](op,v),m)}
function pd(){D=$('#d').value.split(/[ ,]+/).map(Number).filter(x=>!isNaN(x)&&x>=0).slice(0,16)}
function rnd(k){D=Array.from({length:10},()=>5+Math.floor(Math.random()*95));if(k){D.sort((a,b)=>a-b);for(let t=0;t<2;t++){const x=Math.floor(Math.random()*9);[D[x],D[x+1]]=[D[x+1],D[x]]}}$('#d').value=D.join(',');rf()}
function go2(){pd();algo=$('#a').value;const t=+$('#t').value;if(algo=='binary'){D.sort((a,b)=>a-b);$('#d').value=D.join(',')}const a=[...D],G={bubble,selection,insertion,quick,merge,linear,binary};cnt={C:0,S:0};pre=sn(D,{});stop();const st=[...G[algo](a,t)];if(!/linear|binary/.test(algo))st.push(Y(sn(a,Object.fromEntries(a.map((_,k)=>[k,'g']))),-1,'Selesai: seluruh data terurut'));steps=st;i=-1;pend=0;show()}
function go3(k){const v=+$('#v').value;if(!/pre|in|post/.test(k)&&$('#v').value==='')return;run({ins,srch,del,pre:trav,in:trav,post:trav}[k](/pre|in|post/.test(k)?k:v),k)}
function ex3(){tree=null;[50,30,70,20,40,60,80].forEach(v=>{for(const _ of ins(v));});rf()}
function go4(){run({bfs:(s,g)=>search('bfs',s,g),dfs:(s,g)=>search('dfs',s,g),dij}[$('#a').value](+$('#s').value,+$('#g').value),$('#a').value)}
function setup(n){z=n;stop();document.querySelectorAll('#nav button').forEach((b,k)=>b.classList.toggle('on',k==n-1));const nodes=o2(N.map((x,k)=>[k,x[0]]));
$('#inp').innerHTML={1:`<select id="a" onchange="ops()">${o2([['stack','Stack (LIFO)'],['queue','Queue (FIFO)'],['dll','Doubly Linked List']])}</select><input id="v" type="number" value="7" aria-label="Nilai"><span id="ops"></span><button onclick="L={stack:[],queue:[],dll:[]};rf()" style="background:#FF5A36">Kosongkan</button>`,
2:`<select id="a" onchange="rf()">${o2([['bubble','Bubble Sort'],['selection','Selection Sort'],['insertion','Insertion Sort'],['quick','Quick Sort'],['merge','Merge Sort'],['linear','Linear Search'],['binary','Binary Search']])}</select><input id="d" value="${D.join(',')}" onchange="pd();rf()" aria-label="Data"><input id="t" type="number" value="43" aria-label="Target pencarian"><button onclick="rnd(0)">Acak data</button><button onclick="rnd(1)">Hampir terurut</button><button onclick="go2()">Jalankan</button>`,
3:`<input id="v" type="number" value="45" aria-label="Nilai"><button onclick="go3('ins')">Insert</button><button onclick="go3('srch')">Cari</button><button onclick="go3('del')" style="background:#FF5A36">Hapus</button><button onclick="go3('pre')" style="background:#38BDF8">Pre-order</button><button onclick="go3('in')" style="background:#38BDF8">In-order</button><button onclick="go3('post')" style="background:#38BDF8">Post-order</button><button onclick="ex3()" style="background:#4ADE80">Isi contoh</button><button onclick="tree=null;rf()">Kosongkan</button>`,
4:`<select id="a" onchange="rf()">${o2([['bfs','BFS (Queue)'],['dfs','DFS (Stack)'],['dij','Dijkstra (Priority Queue)']])}</select> Dari <select id="s">${nodes}</select> ke <select id="g">${nodes}</select><button onclick="go4()">Jalankan</button>`}[n];
if(n==1)ops();else{if(n==3)algo='ins';if(n==4)$('#g').value=7;rf()}}
setup(1);
