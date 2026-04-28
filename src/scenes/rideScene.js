const ALGO_INFO = {
  bubble: {
    name: 'BUBBLE SORT', emoji: '🫧', mode: 'sort', implemented: true, stable: true,
    best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)',
    desc: 'Repeatedly compares adjacent elements and swaps them if out of order.',
    fact: '💡 Optimal for nearly-sorted arrays — detects sorted state in O(n)!',
    realLife: '🌍 Foundational for teaching. Used in embedded systems with tiny datasets.',
    codeNote: 'Outer loop runs n-1 passes. Inner loop compares adjacent pairs.',
    code: {
      cpp: `void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}`,
      c: `void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int t = arr[j]; arr[j] = arr[j+1]; arr[j+1] = t;
                swapped = 1;
            }
        }
        if (!swapped) break;
    }
}`,
      python: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr`
    }
  },
  insertion: {
    name: 'INSERTION SORT', emoji: '🃏', mode: 'sort', implemented: true, stable: true,
    best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)',
    desc: 'Builds a sorted array one element at a time by inserting each into its correct position.',
    fact: '💡 Used inside Timsort for small subarrays — most languages use it for n < 20!',
    realLife: '🌍 Used in Python and Java default sorts for small arrays.',
    codeNote: 'Pick one element at a time and slide it left until it finds its correct spot.',
    code: {
      cpp: `void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i], j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j]; j--;
        }
        arr[j + 1] = key;
    }
}`,
      c: `void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i], j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j]; j--;
        }
        arr[j + 1] = key;
    }
}`,
      python: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr`
    }
  },
  merge: {
    name: 'MERGE SORT', emoji: '🔀', mode: 'sort', implemented: true, stable: true,
    best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)',
    desc: 'Divides the array in half recursively, sorts each half, then merges them back.',
    fact: '💡 Guaranteed O(n log n) always — no bad cases!',
    realLife: '🌍 External sorting, database engines, linked list sorting.',
    codeNote: 'Split until single elements, then merge pairs back in sorted order.',
    code: {
      cpp: `void merge(int arr[], int l, int m, int r) {
    int n1=m-l+1, n2=r-m;
    int L[n1], R[n2];
    for(int i=0;i<n1;i++) L[i]=arr[l+i];
    for(int j=0;j<n2;j++) R[j]=arr[m+1+j];
    int i=0,j=0,k=l;
    while(i<n1&&j<n2)
        arr[k++]=(L[i]<=R[j])?L[i++]:R[j++];
    while(i<n1) arr[k++]=L[i++];
    while(j<n2) arr[k++]=R[j++];
}
void mergeSort(int arr[], int l, int r) {
    if(l<r){ int m=(l+r)/2;
        mergeSort(arr,l,m); mergeSort(arr,m+1,r);
        merge(arr,l,m,r); }
}`,
      c: `/* same as C++ version */`,
      python: `def merge_sort(arr):
    if len(arr) <= 1: return arr
    mid = len(arr)//2
    l = merge_sort(arr[:mid])
    r = merge_sort(arr[mid:])
    res,i,j=[],0,0
    while i<len(l) and j<len(r):
        if l[i]<=r[j]: res.append(l[i]); i+=1
        else: res.append(r[j]); j+=1
    return res+l[i:]+r[j:]`
    }
  },
  quick: {
    name: 'QUICK SORT', emoji: '⚡', mode: 'sort', implemented: true, stable: false,
    best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)',
    desc: 'Picks a pivot and partitions so everything smaller is left of it.',
    fact: '💡 2-3x faster than merge sort in practice due to cache efficiency!',
    realLife: '🌍 C++ std::sort, V8 JavaScript engine.',
    codeNote: 'Partition places pivot in its final position. Recurse left and right.',
    code: {
      cpp: `int partition(int arr[], int low, int high) {
    int pivot=arr[high], i=low-1;
    for(int j=low;j<high;j++)
        if(arr[j]<=pivot) swap(arr[++i],arr[j]);
    swap(arr[i+1],arr[high]);
    return i+1;
}
void quickSort(int arr[], int low, int high) {
    if(low<high){ int pi=partition(arr,low,high);
        quickSort(arr,low,pi-1);
        quickSort(arr,pi+1,high); }
}`,
      c: `/* replace swap() with manual 3-line swap */`,
      python: `def quick_sort(arr, low, high):
    if low < high:
        pi = partition(arr, low, high)
        quick_sort(arr, low, pi-1)
        quick_sort(arr, pi+1, high)

def partition(arr, low, high):
    pivot=arr[high]; i=low-1
    for j in range(low,high):
        if arr[j]<=pivot:
            i+=1; arr[i],arr[j]=arr[j],arr[i]
    arr[i+1],arr[high]=arr[high],arr[i+1]
    return i+1`
    }
  },
  linear: {
    name: 'LINEAR SEARCH', emoji: '➡️', mode: 'search', implemented: true, stable: true,
    best: 'O(1)', avg: 'O(n)', worst: 'O(n)', space: 'O(1)',
    desc: 'Scans each element one by one from left to right until the target is found.',
    fact: '💡 Works on any array — sorted or unsorted!',
    realLife: '🌍 Small lists, unsorted data, indexOf() in JavaScript.',
    codeNote: 'Loop through each element comparing with target. Return index if found.',
    code: {
      cpp: `int linearSearch(int arr[], int n, int target) {
    for(int i=0;i<n;i++)
        if(arr[i]==target) return i;
    return -1;
}`,
      c: `int linearSearch(int arr[], int n, int target) {
    for(int i=0;i<n;i++)
        if(arr[i]==target) return i;
    return -1;
}`,
      python: `def linear_search(arr, target):
    for i, val in enumerate(arr):
        if val == target: return i
    return -1`
    }
  },
  binary: {
    name: 'BINARY SEARCH', emoji: '🎯', mode: 'search', implemented: true, stable: true,
    best: 'O(1)', avg: 'O(log n)', worst: 'O(log n)', space: 'O(1)',
    desc: 'Halves the search space each step. Requires a sorted array.',
    fact: '💡 Finds any element in a billion-item list in just 30 comparisons!',
    realLife: '🌍 Dictionary lookups, database indexing, git bisect.',
    codeNote: 'Maintain low/high pointers. Check mid and eliminate the wrong half.',
    code: {
      cpp: `int binarySearch(int arr[], int n, int target) {
    int low=0, high=n-1;
    while(low<=high){
        int mid=low+(high-low)/2;
        if(arr[mid]==target) return mid;
        else if(arr[mid]<target) low=mid+1;
        else high=mid-1;
    }
    return -1;
}`,
      c: `/* identical to C++ version */`,
      python: `def binary_search(arr, target):
    low, high = 0, len(arr)-1
    while low <= high:
        mid = (low+high)//2
        if arr[mid]==target: return mid
        elif arr[mid]<target: low=mid+1
        else: high=mid-1
    return -1`
    }
  },
  bfs: {
    name: 'BFS', emoji: '🌊', mode: 'graph', implemented: true, stable: true,
    best: 'O(V+E)', avg: 'O(V+E)', worst: 'O(V+E)', space: 'O(V)',
    desc: 'Explores all neighbours at current depth before going deeper.',
    fact: '💡 Powers degrees-of-separation on LinkedIn!',
    realLife: '🌍 GPS shortest path, social networks, web crawlers.',
    codeNote: 'Use a queue. Process each node\'s unvisited neighbours level by level.',
    code: {
      cpp: `void bfs(vector<vector<int>>& adj, int start) {
    vector<bool> visited(adj.size(), false);
    queue<int> q;
    visited[start]=true; q.push(start);
    while(!q.empty()){
        int node=q.front(); q.pop();
        for(int nb:adj[node])
            if(!visited[nb]){
                visited[nb]=true; q.push(nb);
            }
    }
}`,
      c: `/* Use array as manual queue */`,
      python: `from collections import deque
def bfs(graph, start):
    visited={start}; queue=deque([start])
    while queue:
        node=queue.popleft()
        for nb in graph[node]:
            if nb not in visited:
                visited.add(nb); queue.append(nb)`
    }
  },
  dfs: {
    name: 'DFS', emoji: '🌀', mode: 'graph', implemented: true, stable: true,
    best: 'O(V+E)', avg: 'O(V+E)', worst: 'O(V+E)', space: 'O(V)',
    desc: 'Dives as deep as possible before backtracking.',
    fact: '💡 The basis of topological sorting used in build systems!',
    realLife: '🌍 Compilers, dependency resolution, maze generation.',
    codeNote: 'Mark visited, dive into unvisited neighbours, backtrack.',
    code: {
      cpp: `void dfs(vector<vector<int>>& adj,
         vector<bool>& visited, int node) {
    visited[node]=true;
    for(int nb:adj[node])
        if(!visited[nb]) dfs(adj,visited,nb);
}`,
      c: `/* Use explicit stack array */`,
      python: `def dfs(graph, node, visited=None):
    if visited is None: visited=set()
    visited.add(node)
    for nb in graph[node]:
        if nb not in visited:
            dfs(graph, nb, visited)`
    }
  },
  dijkstra: {
    name: "DIJKSTRA'S", emoji: '🗺️', mode: 'graph', implemented: true, stable: true,
    best: 'O(E log V)', avg: 'O(E log V)', worst: 'O(V²)', space: 'O(V)',
    desc: 'Finds shortest path in weighted graph using a priority queue.',
    fact: '💡 Dijkstra designed this in 20 minutes at a café!',
    realLife: '🌍 Google Maps, network routing, game AI pathfinding.',
    codeNote: 'Always process lowest-cost unvisited node next and relax its edges.',
    code: {
      cpp: `void dijkstra(vector<vector<pair<int,int>>>& g, int src, int V) {
    vector<int> dist(V, INT_MAX);
    priority_queue<pair<int,int>,
        vector<pair<int,int>>,greater<>> pq;
    dist[src]=0; pq.push({0,src});
    while(!pq.empty()){
        auto[d,u]=pq.top(); pq.pop();
        for(auto[w,v]:g[u])
            if(dist[u]+w<dist[v]){
                dist[v]=dist[u]+w;
                pq.push({dist[v],v});
            }
    }
}`,
      c: `/* Use sorted array as priority queue */`,
      python: `import heapq
def dijkstra(graph, src):
    dist={n:float('inf') for n in graph}
    dist[src]=0; pq=[(0,src)]
    while pq:
        d,u=heapq.heappop(pq)
        for v,w in graph[u]:
            if d+w<dist[v]:
                dist[v]=d+w
                heapq.heappush(pq,(dist[v],v))`
    }
  }
}

const WASM_FNS = {
  bubble:    { init: 'initBubbleSort',    step: 'stepBubbleSort',    done: 'isBubbleSortDone'    },
  insertion: { init: 'initInsertionSort', step: 'stepInsertionSort', done: 'isInsertionSortDone' },
  merge:     { init: 'initMergeSort',     step: 'stepMergeSort',     done: 'isMergeSortDone'     },
  quick:     { init: 'initQuickSort',     step: 'stepQuickSort',     done: 'isQuickSortDone'     },
  linear:    { init: 'initLinearSearch',  step: 'stepLinearSearch',  done: 'isLinearSearchDone'  },
  binary:    { init: 'initBinarySearch',  step: 'stepBinarySearch',  done: 'isBinarySearchDone'  },
  bfs:       { init: 'initBFS',           step: 'stepBFS',           done: 'isBFSDone'           },
  dfs:       { init: 'initDFS',           step: 'stepDFS',           done: 'isDFSDone'           },
  dijkstra:  { init: 'initDijkstra',      step: 'stepDijkstra',      done: 'isDijkstraDone'      },
}

let algoId = 'bubble', algoInfo = null, appState = 'loading'
let currentArray = [], barStates = [], lastPacket = null
let animFrame = null, lastStepTime = 0, wasmReady = false
let searchTarget = 0, graphState = null

const vizCanvas = document.getElementById('vizCanvas')
const vizCtx    = vizCanvas.getContext('2d')

function resizeCanvas() {
  const wrapper = document.getElementById('canvasWrapper')
  const dpr = window.devicePixelRatio || 1
  vizCanvas.width  = wrapper.clientWidth  * dpr
  vizCanvas.height = wrapper.clientHeight * dpr
  vizCanvas.style.width  = wrapper.clientWidth  + 'px'
  vizCanvas.style.height = wrapper.clientHeight + 'px'
  vizCtx.scale(dpr, dpr)
  redraw()
}
window.addEventListener('resize', resizeCanvas)
function getW() { return vizCanvas.width  / (window.devicePixelRatio || 1) }
function getH() { return vizCanvas.height / (window.devicePixelRatio || 1) }

const bgCanvas = document.getElementById('particleCanvas')
const bgCtx    = bgCanvas.getContext('2d')
const PTS_COLORS = ['#FF2D78','#FFD700','#00C8FF','#9B59FF']
const pts = []

function bgResize() {
  const dpr = window.devicePixelRatio || 1
  bgCanvas.width  = window.innerWidth  * dpr
  bgCanvas.height = window.innerHeight * dpr
  bgCanvas.style.width  = window.innerWidth  + 'px'
  bgCanvas.style.height = window.innerHeight + 'px'
  bgCtx.scale(dpr, dpr)
}
window.addEventListener('resize', bgResize)
bgResize()

for (let i = 0; i < 50; i++) pts.push({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  r: Math.random() * 1.5 + 0.5,
  c: PTS_COLORS[Math.floor(Math.random() * PTS_COLORS.length)],
  vx: (Math.random() - 0.5) * 0.25,
  vy: (Math.random() - 0.5) * 0.25,
  p: Math.random() * Math.PI * 2
})

;(function bgLoop() {
  bgCtx.clearRect(0, 0, window.innerWidth, window.innerHeight)
  pts.forEach(p => {
    p.p += 0.02; p.x += p.vx; p.y += p.vy
    if (p.x < 0) p.x = window.innerWidth
    if (p.x > window.innerWidth)  p.x = 0
    if (p.y < 0) p.y = window.innerHeight
    if (p.y > window.innerHeight) p.y = 0
    bgCtx.beginPath()
    bgCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
    bgCtx.fillStyle = p.c
    bgCtx.globalAlpha = 0.1 + Math.sin(p.p) * 0.08
    bgCtx.fill()
    bgCtx.globalAlpha = 1
  })
  requestAnimationFrame(bgLoop)
})()

window.addEventListener('DOMContentLoaded', () => {
  // clear any stuck overlay from previous page
  const overlay = document.getElementById('transitionOverlay')
  if (overlay) overlay.classList.remove('active')

  const params = new URLSearchParams(window.location.search)
  algoId   = params.get('algo') || 'bubble'
  algoInfo = ALGO_INFO[algoId] || ALGO_INFO.bubble

  const badge = document.getElementById('stabilityBadge')
  if (badge) {
    badge.textContent = algoInfo.stable ? '✓ Stable' : '✗ Unstable'
    badge.classList.add(algoInfo.stable ? 'stable' : 'unstable')
  }

  document.getElementById('rideEmoji').textContent    = algoInfo.emoji
  document.getElementById('rideNameText').textContent = algoInfo.name

  document.getElementById('complexityChips').innerHTML =
    `<span class="chip avg">Avg: ${algoInfo.avg}</span>
     <span class="chip worst">Worst: ${algoInfo.worst}</span>
     <span class="chip space">Space: ${algoInfo.space}</span>`

  document.getElementById('infoDesc').textContent = algoInfo.desc

  if (algoInfo.mode === 'search') {
    const tg = document.getElementById('targetGroup')
    if (tg) tg.style.display = 'flex'
    document.getElementById('arrayInput').placeholder = 'e.g. 2, 5, 8, 12, 16, 23'
  }

  if (algoInfo.mode === 'graph') {
    const gg = document.getElementById('graphInputGroup')
    if (gg) gg.style.display = 'flex'
    const ai = document.getElementById('arrayInput')
    if (ai) ai.style.display = 'none'
    const rb = document.querySelector('.random-btn')
    if (rb) rb.style.display = 'none'
  }

  document.getElementById('speedSlider').addEventListener('input', function() {
    document.getElementById('speedVal').textContent = this.value
  })

  resizeCanvas()
  drawEmpty()

  // safe WASM init
  if (typeof Module === 'undefined') {
    window.Module = { onRuntimeInitialized: onWasmReady }
  } else if (Module.calledRun) {
    onWasmReady()
  } else {
    Module.onRuntimeInitialized = onWasmReady
  }
})

function onWasmReady() {
  wasmReady = true
  setState('ready')
}

function setState(s) {
  appState = s
  const badge  = document.getElementById('stateBadge')
  const vizBtn = document.getElementById('vizBtn')
  if (!badge || !vizBtn) return
  badge.classList.remove('hidden', 'done')
  switch (s) {
    case 'loading':
      badge.textContent = '⏳ Loading WASM…'
      vizBtn.disabled = true
      break
    case 'ready':
      badge.textContent = '✅ Ready — enter your data!'
      vizBtn.disabled = false
      setTimeout(() => badge.classList.add('hidden'), 2000)
      break
    case 'running':
      badge.classList.add('hidden')
      vizBtn.disabled = true
      setInsight('🎬', 'Visualizing…')
      break
    case 'done':
      badge.textContent = `🎉 Done! ${lastPacket ? lastPacket.comparisons + ' comparisons' : ''}`
      badge.classList.add('done')
      vizBtn.disabled = false
      setInsight('🏁', 'Complete! Hit ↺ to reset or try a new input.')
      break
  }
}

function generateRandom() {
  if (algoInfo.mode === 'sort') {
    const size = Math.floor(Math.random() * 10) + 6
    const arr  = Array.from({ length: size }, () => Math.floor(Math.random() * 99) + 1)
    document.getElementById('arrayInput').value = arr.join(', ')
  } else if (algoInfo.mode === 'search') {
    const size = Math.floor(Math.random() * 8) + 5
    let arr = Array.from({ length: size }, () => Math.floor(Math.random() * 50) + 1)
    if (algoId === 'binary') arr = [...new Set(arr)].sort((a, b) => a - b)
    document.getElementById('arrayInput').value = arr.join(', ')
    document.getElementById('targetInput').value = arr[Math.floor(Math.random() * arr.length)]
  }
}

function parseInput() {
  const raw = document.getElementById('arrayInput').value
  return raw.split(/[\s,]+/)
    .map(s => parseInt(s.trim()))
    .filter(n => !isNaN(n) && n > 0 && n <= 999)
    .slice(0, 30)
}

function parseGraphInput() {
  const raw = document.getElementById('graphInput').value.trim()
  const lines = raw.split('\n').map(l => l.trim()).filter(Boolean)
  let numNodes = 6, startNode = 0
  const edges = []
  lines.forEach(line => {
    if (line.startsWith('nodes=')) numNodes  = parseInt(line.split('=')[1])
    else if (line.startsWith('start=')) startNode = parseInt(line.split('=')[1])
    else {
      const wMatch = line.match(/^(\d+)-(\d+):(\d+)$/)
      const eMatch = line.match(/^(\d+)-(\d+)$/)
      if (wMatch) edges.push(parseInt(wMatch[1]), parseInt(wMatch[2]), parseInt(wMatch[3]))
      else if (eMatch) edges.push(parseInt(eMatch[1]), parseInt(eMatch[2]))
    }
  })
  return { numNodes, startNode, edges }
}

function startViz() {
  if (animFrame) cancelAnimationFrame(animFrame)
  lastPacket = null
  updateHUD(0, 0, 0)
  const fns = WASM_FNS[algoId]
  if (!fns) return

  if (algoInfo.mode === 'sort') {
    const nums = parseInput()
    if (nums.length < 2) { setInsight('⚠️', 'Enter at least 2 numbers!'); return }
    currentArray = [...nums]
    barStates    = new Array(nums.length).fill('normal')
    const vec = new Module.VectorInt()
    nums.forEach(n => vec.push_back(n))
    Module[fns.init](vec)
    vec.delete()

  } else if (algoInfo.mode === 'search') {
    const nums   = parseInput()
    const target = parseInt(document.getElementById('targetInput').value)
    if (nums.length < 2) { setInsight('⚠️', 'Enter at least 2 numbers!'); return }
    if (isNaN(target))   { setInsight('⚠️', 'Enter a target value!'); return }
    if (algoId === 'binary') {
      nums.sort((a, b) => a - b)
      document.getElementById('arrayInput').value = nums.join(', ')
    }
    searchTarget = target
    currentArray = [...nums]
    barStates    = new Array(nums.length).fill('normal')
    const vec = new Module.VectorInt()
    vec.push_back(target)
    nums.forEach(n => vec.push_back(n))
    Module[fns.init](vec)
    vec.delete()

  } else if (algoInfo.mode === 'graph') {
    const { numNodes, startNode, edges } = parseGraphInput()
    if (numNodes < 2) { setInsight('⚠️', 'Need at least 2 nodes!'); return }
    initGraphState(numNodes, startNode, edges)
    const vec = new Module.VectorInt()
    vec.push_back(numNodes)
    vec.push_back(startNode)
    edges.forEach(e => vec.push_back(e))
    Module[fns.init](vec)
    vec.delete()
  }

  setState('running')
  lastStepTime = 0
  animFrame = requestAnimationFrame(animLoop)
}

function animLoop(timestamp) {
  if (appState !== 'running') return
  const speed  = parseInt(document.getElementById('speedSlider').value)
  const delays = [700, 450, 280, 160, 90, 45, 16, 0, 0, 0]
  const delay  = delays[speed - 1]
  const spf    = speed >= 8 ? (speed === 8 ? 3 : speed === 9 ? 8 : 20) : 1
  const fns    = WASM_FNS[algoId]

  const advance = () => {
    if (Module[fns.done]()) { setState('done'); redraw(); return false }
    lastPacket = JSON.parse(Module[fns.step]())
    applyPacket(lastPacket)
    return true
  }

  if (delay > 0) {
    if (timestamp - lastStepTime >= delay) {
      if (!advance()) return
      lastStepTime = timestamp
      redraw()
    }
  } else {
    for (let i = 0; i < spf; i++) { if (!advance()) return }
    redraw()
  }
  animFrame = requestAnimationFrame(animLoop)
}

function applyPacket(p) {
  const mode = algoInfo.mode
  if (mode === 'sort') {
    barStates = barStates.map(s => (s === 'compare' || s === 'swap' || s === 'pivot') ? 'normal' : s)
    if (p.type === 0) {
      barStates[p.a] = 'compare'
      if (p.b >= 0) barStates[p.b] = 'compare'
      setInsight('👀', `Comparing index ${p.a} and ${p.b}: ${currentArray[p.a]} vs ${currentArray[p.b]}`)
    } else if (p.type === 1) {
      const va = currentArray[p.a], vb = currentArray[p.b]
      ;[currentArray[p.a], currentArray[p.b]] = [currentArray[p.b], currentArray[p.a]]
      barStates[p.a] = 'swap'; barStates[p.b] = 'swap'
      setInsight('🔄', `Swapping ${va} ↔ ${vb}`)
    } else if (p.type === 2) {
      if (p.a >= 0 && p.b >= 0) for (let i = p.a; i <= p.b; i++) barStates[i] = 'sorted'
      else if (p.a >= 0) barStates[p.a] = 'sorted'
    } else if (p.type === 3) {
      if (p.a >= 0) barStates[p.a] = 'pivot'
      setInsight('📌', `Pivot: ${currentArray[p.a]} at index ${p.a}`)
    } else if (p.type === 99) {
      barStates = barStates.map(() => 'sorted')
    }
  } else if (mode === 'search') {
    barStates = barStates.map(s => s === 'compare' ? 'normal' : s)
    if (p.type === 0) {
      barStates[p.a] = 'compare'
      setInsight('🔍', `Checking index ${p.a}: value ${currentArray[p.a]}`)
    } else if (p.type === 6) {
      barStates = barStates.map((s, i) => {
        if (i < p.a || i > p.b) return 'eliminated'
        if (i === p.extra) return 'compare'
        return 'normal'
      })
      setInsight('✂️', `Range [${p.a}…${p.b}] — mid: ${p.extra}`)
    } else if (p.type === 5) {
      barStates[p.a] = 'sorted'
      setInsight('🎯', `Found ${searchTarget} at index ${p.a}!`)
    } else if (p.type === 99) {
      if (!barStates.some(s => s === 'sorted'))
        setInsight('❌', `${searchTarget} not found.`)
    }
  } else if (mode === 'graph') {
    applyGraphPacket(p)
  }
  updateHUD(p.comparisons, p.swaps, p.steps)
}

function initGraphState(numNodes, startNode, edges) {
  const cx = getW() / 2, cy = getH() / 2
  const r  = Math.min(getW(), getH()) * 0.35
  const positions = []
  for (let i = 0; i < numNodes; i++) {
    const angle = (i / numNodes) * Math.PI * 2 - Math.PI / 2
    positions.push({ x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r })
  }
  const adjList = Array.from({ length: numNodes }, () => [])
  const isDijk  = algoId === 'dijkstra'
  const step    = isDijk ? 3 : 2
  for (let i = 0; i < edges.length; i += step) {
    const u = edges[i], v = edges[i+1], w = isDijk ? edges[i+2] : 1
    if (u >= 0 && u < numNodes && v >= 0 && v < numNodes) {
      adjList[u].push({ to: v, w }); adjList[v].push({ to: u, w })
    }
  }
  graphState = {
    numNodes, startNode, positions, adjList,
    nodeStates: new Array(numNodes).fill('unvisited'),
    edgeStates: {}, distances: new Array(numNodes).fill(Infinity), currentNode: -1
  }
  graphState.distances[startNode] = 0
  graphState.nodeStates[startNode] = 'active'
}

function applyGraphPacket(p) {
  if (!graphState) return
  const g = graphState
  if (p.type === 4) {
    if (p.a >= 0) { g.nodeStates[p.a] = 'active'; g.currentNode = p.a }
    setInsight('📍', `Visiting node ${p.a}`)
  } else if (p.type === 0) {
    if (p.a >= 0) g.nodeStates[p.a] = 'visited'
    if (p.b >= 0) {
      g.nodeStates[p.b] = 'active'
      g.edgeStates[Math.min(p.a,p.b)+'-'+Math.max(p.a,p.b)] = 'active'
      setInsight('🔗', `Exploring ${p.a} → ${p.b}`)
    }
  } else if (p.type === 1) {
    if (p.b >= 0) {
      g.nodeStates[p.b] = 'active'; g.distances[p.b] = p.extra
      g.edgeStates[Math.min(p.a,p.b)+'-'+Math.max(p.a,p.b)] = 'active'
      setInsight('📉', `Relaxed → node ${p.b}, dist: ${p.extra}`)
    }
  } else if (p.type === 2) {
    if (p.a >= 0) { g.nodeStates[p.a] = 'settled'; setInsight('✅', `Node ${p.a} settled`) }
  } else if (p.type === 3) {
    if (p.a >= 0) { g.nodeStates[p.a] = 'active'; g.currentNode = p.a }
    setInsight('🎯', `Processing node ${p.a}`)
  } else if (p.type === 5) {
    if (p.a >= 0) { g.nodeStates[p.a] = 'visited'; setInsight('↩️', `Backtrack from ${p.a}`) }
  } else if (p.type === 99) {
    g.nodeStates = g.nodeStates.map(s => s === 'active' ? 'settled' : s)
    setInsight('🏁', 'Traversal complete!')
  }
}

function redraw() {
  const mode = algoInfo ? algoInfo.mode : 'sort'
  if (mode === 'sort') drawBars()
  else if (mode === 'search') drawSearch()
  else if (mode === 'graph') drawGraph()
  else drawEmpty()
}

const BAR_COLORS = {
  normal:  { fill: '#4A2C9B', top: '#6B3FD4' },
  compare: { fill: '#FFD700', top: '#FFF176' },
  swap:    { fill: '#FF2D78', top: '#FF6BA8' },
  sorted:  { fill: '#27ae60', top: '#6effa6' },
  pivot:   { fill: '#00C8FF', top: '#80DFFF' },
}

function drawBars() {
  const W = getW(), H = getH(), n = currentArray.length
  if (n === 0) { drawEmpty(); return }
  const maxVal = Math.max(...currentArray, 1)
  const pad = { left:20, right:20, top:30, bottom:30 }
  const totalW = W - pad.left - pad.right
  const totalH = H - pad.top  - pad.bottom
  const gap  = Math.max(2, Math.floor(totalW / n * 0.12))
  const barW = (totalW - gap * (n-1)) / n
  vizCtx.clearRect(0, 0, W, H)
  vizCtx.strokeStyle = 'rgba(255,255,255,0.04)'
  vizCtx.lineWidth   = 1
  for (let g = 1; g <= 4; g++) {
    const y = pad.top + totalH * (1 - g/4)
    vizCtx.beginPath(); vizCtx.moveTo(pad.left, y); vizCtx.lineTo(W-pad.right, y); vizCtx.stroke()
  }
  for (let i = 0; i < n; i++) {
    const state  = barStates[i] || 'normal'
    const colors = BAR_COLORS[state] || BAR_COLORS.normal
    const barH   = Math.max(4, (currentArray[i] / maxVal) * totalH)
    const x      = pad.left + i * (barW + gap)
    const y      = pad.top + totalH - barH
    if (state === 'compare' || state === 'swap' || state === 'pivot') {
      vizCtx.shadowColor = colors.fill; vizCtx.shadowBlur = 18
    }
    vizCtx.fillStyle = colors.fill
    if (vizCtx.roundRect) {
      vizCtx.beginPath(); vizCtx.roundRect(x, y, barW, barH, [4,4,0,0]); vizCtx.fill()
    } else { vizCtx.fillRect(x, y, barW, barH) }
    vizCtx.shadowBlur = 0
    vizCtx.fillStyle  = colors.top
    vizCtx.fillRect(x, y, barW, Math.min(4, barH))
    if (barW >= 14) {
      vizCtx.font      = `900 ${Math.min(13, Math.max(9, barW-4))}px Nunito,sans-serif`
      vizCtx.fillStyle = state === 'compare' ? '#000' : 'rgba(255,255,255,0.9)'
      vizCtx.textAlign = 'center'
      vizCtx.fillText(currentArray[i], x + barW/2, y - 5)
    }
  }
}

const SEARCH_COLORS = {
  normal:     { fill: '#4A2C9B', border: '#6B3FD4', text: '#fff' },
  compare:    { fill: '#FFD700', border: '#FFF176', text: '#000' },
  sorted:     { fill: '#27ae60', border: '#6effa6', text: '#fff' },
  eliminated: { fill: '#1a0a3a', border: '#3a1a6a', text: 'rgba(255,255,255,0.2)' },
}

function drawSearch() {
  const W = getW(), H = getH(), n = currentArray.length
  if (n === 0) { drawEmpty(); return }
  vizCtx.clearRect(0, 0, W, H)
  const boxSize = Math.min(70, Math.floor((W-40)/n) - 8)
  const gap     = 8
  const totalW  = n * boxSize + (n-1) * gap
  const startX  = (W - totalW) / 2
  const startY  = H/2 - boxSize/2 - 20
  vizCtx.font = '700 14px Nunito,sans-serif'
  vizCtx.fillStyle = '#FFD700'
  vizCtx.textAlign = 'center'
  vizCtx.fillText(`🎯 Searching for: ${searchTarget}`, W/2, startY - 24)
  for (let i = 0; i < n; i++) {
    const state  = barStates[i] || 'normal'
    const colors = SEARCH_COLORS[state] || SEARCH_COLORS.normal
    const x = startX + i * (boxSize + gap), y = startY
    if (state === 'compare' || state === 'sorted') {
      vizCtx.shadowColor = colors.fill; vizCtx.shadowBlur = 16
    }
    vizCtx.fillStyle = colors.fill; vizCtx.strokeStyle = colors.border; vizCtx.lineWidth = 2
    if (vizCtx.roundRect) {
      vizCtx.beginPath(); vizCtx.roundRect(x,y,boxSize,boxSize,8); vizCtx.fill(); vizCtx.stroke()
    } else { vizCtx.fillRect(x,y,boxSize,boxSize); vizCtx.strokeRect(x,y,boxSize,boxSize) }
    vizCtx.shadowBlur = 0
    vizCtx.font = `900 ${Math.min(18,boxSize-10)}px Nunito,sans-serif`
    vizCtx.fillStyle = colors.text; vizCtx.textAlign = 'center'
    vizCtx.fillText(currentArray[i], x+boxSize/2, y+boxSize/2+6)
    vizCtx.font = '600 10px Nunito,sans-serif'
    vizCtx.fillStyle = 'rgba(255,255,255,0.35)'
    vizCtx.fillText(i, x+boxSize/2, y+boxSize+14)
  }
}

const NODE_COLORS = {
  unvisited: { fill: '#2D1B69', border: '#6B3FD4', text: '#fff' },
  active:    { fill: '#FFD700', border: '#FFF176', text: '#000' },
  visited:   { fill: '#00C8FF', border: '#80DFFF', text: '#000' },
  settled:   { fill: '#27ae60', border: '#6effa6', text: '#fff' },
}
const EDGE_COLORS = { normal: 'rgba(255,255,255,0.15)', active: '#FFD700', used: '#00C8FF' }

function drawGraph() {
  const W = getW(), H = getH()
  vizCtx.clearRect(0, 0, W, H)
  if (!graphState) { drawEmpty(); return }
  const g = graphState, nr = 22, drawn = new Set()
  for (let u = 0; u < g.numNodes; u++) {
    for (const { to: v, w } of g.adjList[u]) {
      const key = Math.min(u,v)+'-'+Math.max(u,v)
      if (drawn.has(key)) continue; drawn.add(key)
      const pu = g.positions[u], pv = g.positions[v]
      const state = g.edgeStates[key] || 'normal'
      vizCtx.beginPath(); vizCtx.moveTo(pu.x,pu.y); vizCtx.lineTo(pv.x,pv.y)
      vizCtx.strokeStyle = EDGE_COLORS[state] || EDGE_COLORS.normal
      vizCtx.lineWidth   = state === 'active' ? 3 : 1.5
      if (state === 'active') { vizCtx.shadowColor = '#FFD700'; vizCtx.shadowBlur = 10 }
      vizCtx.stroke(); vizCtx.shadowBlur = 0
      if (algoId === 'dijkstra') {
        vizCtx.font = '700 11px Nunito,sans-serif'
        vizCtx.fillStyle = 'rgba(255,215,0,0.7)'; vizCtx.textAlign = 'center'
        vizCtx.fillText(w, (pu.x+pv.x)/2, (pu.y+pv.y)/2 - 4)
      }
    }
  }
  for (let i = 0; i < g.numNodes; i++) {
    const pos = g.positions[i], state = g.nodeStates[i] || 'unvisited'
    const colors = NODE_COLORS[state] || NODE_COLORS.unvisited
    if (state === 'active') { vizCtx.shadowColor = colors.fill; vizCtx.shadowBlur = 20 }
    vizCtx.beginPath(); vizCtx.arc(pos.x, pos.y, nr, 0, Math.PI*2)
    vizCtx.fillStyle = colors.fill; vizCtx.strokeStyle = colors.border; vizCtx.lineWidth = 2.5
    vizCtx.fill(); vizCtx.stroke(); vizCtx.shadowBlur = 0
    vizCtx.font = '900 14px Nunito,sans-serif'; vizCtx.fillStyle = colors.text; vizCtx.textAlign = 'center'
    vizCtx.fillText(i, pos.x, pos.y+5)
    if (algoId === 'dijkstra' && g.distances[i] !== Infinity) {
      vizCtx.font = '700 10px Nunito,sans-serif'; vizCtx.fillStyle = '#FFD700'
      vizCtx.fillText('d='+g.distances[i], pos.x, pos.y-nr-6)
    }
  }
  const legend = [
    { color: '#2D1B69', label: 'Unvisited' },
    { color: '#FFD700', label: 'Active'    },
    { color: '#00C8FF', label: 'Visited'   },
    { color: '#27ae60', label: 'Settled'   },
  ]
  legend.forEach((l, i) => {
    const lx = 16, ly = 16 + i*22
    vizCtx.beginPath(); vizCtx.arc(lx+7, ly+7, 7, 0, Math.PI*2)
    vizCtx.fillStyle = l.color; vizCtx.fill()
    vizCtx.font = '600 11px Nunito,sans-serif'; vizCtx.fillStyle = 'rgba(255,255,255,0.7)'
    vizCtx.textAlign = 'left'; vizCtx.fillText(l.label, lx+18, ly+11)
  })
}

function drawEmpty() {
  const W = getW(), H = getH()
  vizCtx.clearRect(0, 0, W, H)
  vizCtx.font = '500 15px Nunito,sans-serif'
  vizCtx.fillStyle = 'rgba(255,255,255,0.15)'; vizCtx.textAlign = 'center'
  vizCtx.fillText(
    algoInfo && algoInfo.mode === 'graph' ? 'Enter graph data and click Visualize' : 'Your data will appear here',
    W/2, H/2
  )
}

function updateHUD(comp, sw, steps) {
  const setVal = (id, val) => {
    const el = document.getElementById(id)
    if (el && el.textContent !== String(val)) {
      el.textContent = val; el.classList.add('pop')
      setTimeout(() => el.classList.remove('pop'), 120)
    }
  }
  setVal('hudComparisons', comp); setVal('hudSwaps', sw); setVal('hudSteps', steps)
}

function setInsight(icon, text) {
  const ii = document.getElementById('insightIcon')
  const it = document.getElementById('insightText')
  if (ii) ii.textContent = icon
  if (it) it.textContent = text
}

function resetViz() {
  if (animFrame) cancelAnimationFrame(animFrame)
  animFrame = null; currentArray = []; barStates = []
  lastPacket = null; graphState = null
  updateHUD(0, 0, 0); drawEmpty()
  if (wasmReady) setState('ready')
}

function openCodePanel() {
  document.getElementById('codePanelTitle').textContent = algoInfo.emoji + ' ' + algoInfo.name
  switchLang('cpp', document.querySelector('.lang-tab'))
  document.getElementById('codeNote').textContent = algoInfo.codeNote
  document.getElementById('realLife').textContent = algoInfo.realLife
  document.getElementById('codePanelOverlay').classList.add('open')
}
function closeCodePanel() { document.getElementById('codePanelOverlay').classList.remove('open') }
function switchLang(lang, btn) {
  document.querySelectorAll('.lang-tab').forEach(t => t.classList.remove('active'))
  if (btn) btn.classList.add('active')
  document.getElementById('codeBlock').textContent = algoInfo.code[lang] || '// Coming soon'
}

function openInfoPanel() {
  const p = lastPacket
  document.getElementById('infoModalBody').innerHTML = `
    <div><div class="info-section-title">DESCRIPTION</div>
    <div class="info-section-body">${algoInfo.desc}</div></div>
    <div><div class="info-section-title">COMPLEXITY</div>
    <table class="complexity-full-table">
      <tr><th>Case</th><th>Time</th></tr>
      <tr><td>Best</td><td>${algoInfo.best}</td></tr>
      <tr><td>Average</td><td>${algoInfo.avg}</td></tr>
      <tr><td>Worst</td><td>${algoInfo.worst}</td></tr>
      <tr><td>Space</td><td>${algoInfo.space}</td></tr>
    </table></div>
    <div><div class="info-section-title">PERFORMANCE LAB</div>
    <div class="lab-stats">
      <div class="lab-stat-card"><div class="lab-stat-val">${p ? p.comparisons : '—'}</div><div class="lab-stat-label">COMPARISONS</div></div>
      <div class="lab-stat-card"><div class="lab-stat-val">${p ? p.swaps : '—'}</div><div class="lab-stat-label">SWAPS</div></div>
      <div class="lab-stat-card"><div class="lab-stat-val">${p ? (p.memory_bytes < 1024 ? p.memory_bytes+'B' : (p.memory_bytes/1024).toFixed(1)+'KB') : '—'}</div><div class="lab-stat-label">MEMORY</div></div>
      <div class="lab-stat-card"><div class="lab-stat-val">${p ? p.timing_us+'µs' : '—'}</div><div class="lab-stat-label">LAST STEP</div></div>
      <div class="lab-stat-card"><div class="lab-stat-val">${p ? (p.unstable === 0 ? '✓' : p.unstable+' violations') : '—'}</div><div class="lab-stat-label">STABILITY</div></div>
      <div class="lab-stat-card"><div class="lab-stat-val">${p ? p.steps : '—'}</div><div class="lab-stat-label">STEPS</div></div>
    </div></div>
    <div><div class="info-section-title">REAL WORLD</div>
    <div class="info-section-body">${algoInfo.realLife}</div></div>
    <div><div class="info-section-title">FUN FACT</div>
    <div class="info-section-body">${algoInfo.fact}</div></div>`
  document.getElementById('infoPanelOverlay').classList.add('open')
}
function closeInfoPanel() { document.getElementById('infoPanelOverlay').classList.remove('open') }

function goBack() {
  if (animFrame) cancelAnimationFrame(animFrame)
  const overlay = document.getElementById('transitionOverlay')
  overlay.classList.add('active')
  setTimeout(() => { window.location.href = 'map.html' }, 500)
}