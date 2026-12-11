// PSDA-ARENA - State global, pseudocode, Big-O
const $=s=>document.querySelector(s),COL={y:'#FFE600',c:'#FF5A36',g:'#4ADE80',b:'#38BDF8',v:'#C084FC',x:'#bbb'};
let z=1,steps=[],i=-1,pre=null,tm=0,pend=0,quiz=0,cnt={C:0,S:0},algo='stack',tree=null,D=[38,27,43,3,9,82,10],L={stack:[],queue:[],dll:[]};
const Y=(d,ln,n)=>({d,ln,n,C:cnt.C,S:cnt.S}),cl=o=>JSON.parse(JSON.stringify(o)),esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const PC={
bubble:['for p = 0 .. n-2:','  for j = 0 .. n-2-p:','    if a[j] > a[j+1]:   # bandingkan','      swap(a[j], a[j+1])','  tandai a[n-1-p] terurut'],
selection:['for p = 0 .. n-2:','  min = p','  for j = p+1 .. n-1: if a[j] < a[min]: min = j','  swap(a[p], a[min])','  tandai a[p] terurut'],
insertion:['for p = 1 .. n-1:','  key = a[p]; j = p-1','  while j >= 0 and a[j] > key:','    a[j+1] = a[j]; j--','  a[j+1] = key'],
quick:['pivot = a[hi]; s = lo','partition(lo, hi):','  for j = lo .. hi-1: if a[j] < pivot:','    swap(a[s], a[j]); s++','swap(a[s], a[hi]); quick(kiri); quick(kanan)'],
merge:['merge_sort(lo, hi): bagi dua','  merge_sort(kiri); merge_sort(kanan)','  i = lo, j = mid+1','  tulis elemen terkecil dari kiri/kanan','  salin sisa'],
linear:['for j = 0 .. n-1:','  if a[j] == target: return j','return -1'],
binary:['low = 0; high = n-1','while low <= high:','  mid = (low+high)/2','  if a[mid] == t: return mid','  elif a[mid] < t: low = mid+1 else: high = mid-1'],
stack:['push(x): if penuh -> overflow','  TOP++; S[TOP] = x','pop(): if kosong -> underflow','  x = S[TOP]; TOP--'],
queue:['enqueue(x): if penuh -> overflow','  REAR++; Q[REAR] = x','dequeue(): if kosong -> underflow','  x = Q[FRONT]; FRONT++'],
dll:['sisip depan: new.next = head','  head.prev = new; head = new','sisip belakang: new.prev = tail','  tail.next = new; tail = new','cari node bernilai x','  prev.next = next; next.prev = prev'],
ins:['if root kosong: root = node baru','while node: bandingkan v dengan node.v','  v < node.v -> kiri, selain itu kanan','pasang node baru di posisi kosong'],
srch:['node = root','while node: bandingkan v dengan node.v','  v < node.v -> kiri, v > node.v -> kanan','  v == node.v -> ditemukan'],
del:['node = root','cari node: bandingkan, turun kiri/kanan','','','node ditemukan','ganti dengan anak / successor inorder'],
pre:['visit(n)   # akar dulu','preorder(n.left)','preorder(n.right)'],
in:['inorder(n.left)','visit(n)   # akar di tengah','inorder(n.right)'],
post:['postorder(n.left)','postorder(n.right)','visit(n)   # akar terakhir'],
bfs:['queue = [start]','while queue tidak kosong:','  u = dequeue()','  if u == tujuan: selesai','  enqueue tetangga belum dikunjungi'],
dfs:['stack = [start]','while stack tidak kosong:','  u = pop()','  if u == tujuan: selesai','  push tetangga belum dikunjungi'],
dij:['dist[start] = 0; pq = [(0,start)]','while pq tidak kosong:','  u = ekstrak jarak terkecil','  if u == tujuan: selesai','  relaksasi: jika dist[u]+w < dist[v] -> update']};
const BIG={bubble:'O(n²)',selection:'O(n²)',insertion:'O(n²)',quick:'O(n log n)',merge:'O(n log n)',linear:'O(n)',binary:'O(log n)',stack:'O(1)',queue:'O(1)',dll:'O(n)',ins:'O(h)',srch:'O(h)',del:'O(h)',pre:'O(n)',in:'O(n)',post:'O(n)',bfs:'O(V+E)',dfs:'O(V+E)',dij:'O((V+E) log V)'};
