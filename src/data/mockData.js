// ─────────────────────────────────────────────
// MOCK DATA — مدينة المهندسين (Mohandessin) — أماكن حقيقية
// ─────────────────────────────────────────────

export const MOCK_USER = {
  id: 'user-001',
  name: 'أحمد السيد',
  email: 'ahmed@example.com',
  avatar: '👤',
  plan: 'Pro',
  savedProjects: 3,
  points: 1240,
  level: 'Gold',
  rank: 47,
};

export const NODE_TYPES = [
  { id: 'house',      label: 'منزل',       icon: '🏠', color: '#3d7a52' },
  { id: 'hospital',   label: 'مستشفى',     icon: '🏥', color: '#c0392b' },
  { id: 'office',     label: 'مكتب',       icon: '🏢', color: '#2563eb' },
  { id: 'school',     label: 'مدرسة',      icon: '🏫', color: '#c87f0a' },
  { id: 'gas',        label: 'محطة وقود',  icon: '⛽', color: '#5a9e6f' },
  { id: 'mosque',     label: 'مسجد',       icon: '🕌', color: '#7c3aed' },
  { id: 'mall',       label: 'مول',        icon: '🏬', color: '#db2777' },
  { id: 'park',       label: 'حديقة',      icon: '🌳', color: '#059669' },
  { id: 'police',     label: 'شرطة',       icon: '🚔', color: '#1d4ed8' },
  { id: 'pharmacy',   label: 'صيدلية',     icon: '💊', color: '#dc2626' },
  { id: 'restaurant', label: 'مطعم',       icon: '🍽', color: '#d97706' },
  { id: 'factory',    label: 'مصنع',       icon: '🏭', color: '#6b7280' },
  { id: 'parking',    label: 'موقف',       icon: '🅿', color: '#0891b2' },
  { id: 'signal',     label: 'إشارة',      icon: '🚦', color: '#16a34a' },
];

// ── أماكن حقيقية في مدينة المهندسين ──
export const DEFAULT_NODES = [
  { id: 'A', type: 'mall',       label: 'أركان مول',               x: 400, y: 200, color: '#db2777', lat: 30.0595, lng: 31.1985 },
  { id: 'B', type: 'restaurant', label: 'شارع لبنان (مطاعم)',      x: 520, y: 300, color: '#d97706', lat: 30.0568, lng: 31.2062 },
  { id: 'C', type: 'hospital',   label: 'مستشفى صفا',              x: 300, y: 350, color: '#c0392b', lat: 30.0545, lng: 31.1948 },
  { id: 'D', type: 'mosque',     label: 'مسجد المهندسين الكبير',   x: 450, y: 420, color: '#7c3aed', lat: 30.0515, lng: 31.2025 },
  { id: 'E', type: 'school',     label: 'مدرسة نهضة مصر',         x: 200, y: 280, color: '#c87f0a', lat: 30.0582, lng: 31.1892 },
  { id: 'F', type: 'office',     label: 'برج الإيليت بزنس',       x: 600, y: 200, color: '#2563eb', lat: 30.0608, lng: 31.2098 },
  { id: 'G', type: 'park',       label: 'حديقة الأورمان',          x: 150, y: 420, color: '#059669', lat: 30.0488, lng: 31.1858 },
  { id: 'H', type: 'pharmacy',   label: 'صيدلية العزبي',           x: 380, y: 500, color: '#dc2626', lat: 30.0472, lng: 31.2002 },
  { id: 'I', type: 'police',     label: 'قسم شرطة المهندسين',     x: 650, y: 400, color: '#1d4ed8', lat: 30.0498, lng: 31.2128 },
  { id: 'J', type: 'gas',        label: 'محطة وقود توتال',         x: 250, y: 180, color: '#5a9e6f', lat: 30.0625, lng: 31.1918 },
  { id: 'K', type: 'mall',       label: 'مول العرب',               x: 700, y: 280, color: '#db2777', lat: 30.0558, lng: 31.2168 },
  { id: 'L', type: 'parking',    label: 'موقف جامعة الدول',        x: 500, y: 150, color: '#0891b2', lat: 30.0648, lng: 31.2042 },
];

export const DEFAULT_EDGES = [
  // شارع جامعة الدول العربية (الشارع الرئيسي)
  { id: 'LA', from: 'L', to: 'A',  weight: 0.8, congestion: 'medium' },
  { id: 'AF', from: 'A', to: 'F',  weight: 1.1, congestion: 'high'   },
  { id: 'FK', from: 'F', to: 'K',  weight: 0.9, congestion: 'medium' },
  // شارع لبنان
  { id: 'EB', from: 'E', to: 'B',  weight: 1.4, congestion: 'high'   },
  { id: 'BD', from: 'B', to: 'D',  weight: 0.7, congestion: 'medium' },
  { id: 'DI', from: 'D', to: 'I',  weight: 1.2, congestion: 'low'    },
  // شارع السودان
  { id: 'JE', from: 'J', to: 'E',  weight: 0.6, congestion: 'low'    },
  { id: 'EC', from: 'E', to: 'C',  weight: 0.9, congestion: 'medium' },
  { id: 'CG', from: 'C', to: 'G',  weight: 1.0, congestion: 'low'    },
  { id: 'GH', from: 'G', to: 'H',  weight: 1.3, congestion: 'medium' },
  // روابط عرضية (شوارع فرعية)
  { id: 'AB', from: 'A', to: 'B',  weight: 0.9, congestion: 'medium' },
  { id: 'CB', from: 'C', to: 'B',  weight: 1.1, congestion: 'high'   },
  { id: 'BK', from: 'B', to: 'K',  weight: 1.0, congestion: 'medium' },
  { id: 'KI', from: 'K', to: 'I',  weight: 0.8, congestion: 'low'    },
  { id: 'DH', from: 'D', to: 'H',  weight: 0.6, congestion: 'low'    },
  { id: 'JA', from: 'J', to: 'A',  weight: 1.5, congestion: 'medium' },
];

// إحداثيات مدينة المهندسين
export const MOHANDESSIN_CENTER = [30.0560, 31.2020];
export const MOHANDESSIN_ZOOM = 15;

export const ALGORITHMS = [
  { id: 'dijkstra', name: 'Dijkstra (UCS)',         badge: 'OPTIMAL',   desc: 'أفضل خوارزمية لأقصر مسار بأوزان موجبة. تضمن الحل الأمثل دائماً.', color: '#2d5a3d' },
  { id: 'astar',    name: 'A* Algorithm',            badge: 'FAST',      desc: 'تستخدم heuristic ذكية للتوجيه نحو الهدف — أسرع من Dijkstra عملياً.', color: '#2563eb' },
  { id: 'bidir',    name: 'Bidirectional Dijkstra',  badge: 'TURBO',     desc: 'تبحث من الطرفين — تُقلص مساحة البحث بنسبة 50%.', color: '#7c3aed' },
  { id: 'greedy',   name: 'Greedy Best-First',       badge: 'HEURISTIC', desc: 'تتبع الإرشاد فقط نحو الهدف — سريعة جداً لكن ليست مثالية دائماً.', color: '#059669' },
  { id: 'bellman',  name: 'BFS Algorithm',           badge: 'EXPLORE',   desc: 'تستكشف جميع العقد على مستوى واحد قبل الانتقال.', color: '#0891b2' },
  { id: 'floyd',    name: 'MST Algorithm (Prim)',    badge: 'SPANNING',  desc: 'تبني شجرة امتداد ذات أدنى تكلفة.', color: '#c87f0a' },
  { id: 'genetic',  name: 'Genetic Algorithm',       badge: 'EVOLVE',    desc: 'خوارزمية تطورية تحاكي الانتقاء الطبيعي — ممتازة للمشاكل المعقدة.', color: '#db2777' },
];

export const MOCK_TRAFFIC_EVENTS = [
  { id: 1, type: 'accident',   color: '#c0392b', text: 'حادث مروري على شارع جامعة الدول قرب أركان مول — تأخير 12 دقيقة' },
  { id: 2, type: 'congestion', color: '#c87f0a', text: 'شارع لبنان — ازدحام شديد حتى 10 صباحاً' },
  { id: 3, type: 'clear',      color: '#2d6a4f', text: 'شارع السودان سالك — وفّر 8 دقائق بتحويل مسارك الآن' },
  { id: 4, type: 'closure',    color: '#c0392b', text: 'إغلاق مؤقت بشارع النزهة حتى 11:00 ص للصيانة' },
  { id: 5, type: 'info',       color: '#2563eb', text: 'دَرْب AI حسّن 3,241 مسار اليوم في المهندسين وفّرت 18,400 دقيقة' },
  { id: 6, type: 'emergency',  color: '#7c3aed', text: '🚨 موجة خضراء للطوارئ — شارع جامعة الدول مفتوح للإسعاف' },
  { id: 7, type: 'signal',     color: '#059669', text: '🚦 إشارة ذكية تقاطع شارع لبنان — قلّصت الانتظار 40%' },
];

export const MOCK_ROAD_CONGESTION = [
  { name: 'ش. جامعة الدول',  pct: 76, level: 'high'   },
  { name: 'ش. لبنان',        pct: 63, level: 'medium' },
  { name: 'ش. السودان',      pct: 28, level: 'low'    },
  { name: 'ش. النزهة',       pct: 45, level: 'medium' },
  { name: 'ش. وادي النيل',   pct: 81, level: 'high'   },
];

export const MOCK_TRAFFIC_CHART = [
  { label: '6ص',  value: 22, level: 'low'  },
  { label: '8ص',  value: 75, level: 'high' },
  { label: '10ص', value: 62, level: 'mid'  },
  { label: '12م', value: 55, level: 'mid'  },
  { label: '2م',  value: 48, level: 'mid'  },
  { label: '4م',  value: 70, level: 'high' },
  { label: '6م',  value: 90, level: 'high' },
  { label: '8م',  value: 45, level: 'mid'  },
  { label: '10م', value: 20, level: 'low'  },
];

export const MOCK_AI_INSIGHTS = [
  { icon: '🚦', text: 'ذروة الازدحام في المهندسين <strong>7:30-9:00 ص</strong> و <strong>4:30-7:00 م</strong>' },
  { icon: '🏥', text: 'أقرب مستشفى طوارئ: <strong>مستشفى صفا</strong> — 0.9 كم' },
  { icon: '🌿', text: 'توفير وقود بتفادي <strong>شارع لبنان</strong> الساعة 5م (ازدحام 83%)' },
  { icon: '🅿', text: 'مواقف متاحة عند <strong>موقف جامعة الدول</strong> — 47 مكان حر الآن' },
  { icon: '🛣', text: 'طريق البديل عبر <strong>شارع السودان</strong> أسرع بـ 11 دقيقة حالياً' },
];

// ── خوارزميات ──
function heuristic(a, b) {
  if (!a || !b) return 0;
  if (a.lat && b.lat) {
    const dLat = ((b.lat || 0) - (a.lat || 0)) * Math.PI / 180;
    const dLng = ((b.lng || 0) - (a.lng || 0)) * Math.PI / 180;
    return 6371 * Math.sqrt(dLat * dLat + dLng * dLng);
  }
  const dx = (a.x || 0) - (b.x || 0);
  const dy = (a.y || 0) - (b.y || 0);
  return Math.sqrt(dx * dx + dy * dy) * 0.003;
}

export function runDijkstra(nodes, edges, startId, endId) {
  const dist = {}, prev = {}, visited = new Set();
  nodes.forEach(n => { dist[n.id] = Infinity; prev[n.id] = null; });
  dist[startId] = 0;
  const queue = [...nodes.map(n => n.id)];
  while (queue.length) {
    queue.sort((a, b) => dist[a] - dist[b]);
    const u = queue.shift();
    if (u === endId) break;
    visited.add(u);
    edges.filter(e => e.from === u || e.to === u).forEach(e => {
      const v = e.from === u ? e.to : e.from;
      if (visited.has(v)) return;
      const w = e.weight * (e.congestion === 'high' ? 1.5 : e.congestion === 'medium' ? 1.2 : 1);
      if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; prev[v] = u; }
    });
  }
  const path = []; let cur = endId;
  while (cur) { path.unshift(cur); cur = prev[cur]; }
  return { path, distance: dist[endId] || 0, algo: 'dijkstra' };
}

export function runAStar(nodes, edges, startId, endId) {
  const getNode = id => nodes.find(n => n.id === id);
  const endNode = getNode(endId);
  const g = {}, f = {}, prev = {}, open = new Set([startId]), closed = new Set();
  nodes.forEach(n => { g[n.id] = Infinity; f[n.id] = Infinity; prev[n.id] = null; });
  g[startId] = 0; f[startId] = heuristic(getNode(startId) || {}, endNode || {});
  while (open.size) {
    let u = [...open].reduce((a, b) => f[a] < f[b] ? a : b);
    if (u === endId) break;
    open.delete(u); closed.add(u);
    edges.filter(e => e.from === u || e.to === u).forEach(e => {
      const v = e.from === u ? e.to : e.from;
      if (closed.has(v)) return;
      const w = e.weight * (e.congestion === 'high' ? 1.4 : e.congestion === 'medium' ? 1.15 : 1);
      const tentG = g[u] + w;
      if (tentG < g[v]) { prev[v] = u; g[v] = tentG; f[v] = g[v] + heuristic(getNode(v) || {}, endNode || {}); open.add(v); }
    });
  }
  const path = []; let cur = endId;
  while (cur) { path.unshift(cur); cur = prev[cur]; }
  return { path, distance: g[endId] || 0, algo: 'astar' };
}

// ── BFS (Breadth-First Search) — خوارزمية البحث بالعرض ──
export function runBellmanFord(nodes, edges, startId, endId) {
  // BFS يجد أقصر مسار بعدد الحواف (غير موزون)، ثم نحسب التكلفة الفعلية
  const adj = {};
  nodes.forEach(n => { adj[n.id] = []; });
  edges.forEach(e => {
    const w = e.weight * (e.congestion === 'high' ? 1.5 : e.congestion === 'medium' ? 1.2 : 1);
    adj[e.from].push({ id: e.to, weight: w });
    adj[e.to].push({ id: e.from, weight: w });
  });

  const visited = new Set();
  const prev = {};
  const dist = {};
  nodes.forEach(n => { dist[n.id] = Infinity; prev[n.id] = null; });
  dist[startId] = 0;

  const queue = [startId];
  visited.add(startId);

  while (queue.length > 0) {
    const u = queue.shift();
    if (u === endId) break;
    for (const neighbor of (adj[u] || [])) {
      if (!visited.has(neighbor.id)) {
        visited.add(neighbor.id);
        prev[neighbor.id] = u;
        dist[neighbor.id] = dist[u] + neighbor.weight;
        queue.push(neighbor.id);
      }
    }
  }

  const path = [];
  let cur = endId;
  while (cur) { path.unshift(cur); cur = prev[cur]; }
  if (path[0] !== startId) return { path: [startId, endId], distance: Infinity, algo: 'bfs' };
  return { path, distance: dist[endId] || 0, algo: 'bfs' };
}

// ── MST بـ Prim (Minimum Spanning Tree) — ثم أقصر مسار عليه ──
export function runFloydWarshall(nodes, edges, startId, endId) {
  // نبني الـ MST بخوارزمية Prim، ثم نجد المسار عليه
  if (nodes.length === 0) return { path: [], distance: 0, algo: 'mst' };

  const adj = {};
  nodes.forEach(n => { adj[n.id] = []; });
  edges.forEach(e => {
    const w = e.weight;
    adj[e.from].push({ id: e.to, weight: w, edgeId: e.id });
    adj[e.to].push({ id: e.from, weight: w, edgeId: e.id });
  });

  // Prim's MST
  const inMST = new Set();
  const mstAdj = {};
  nodes.forEach(n => { mstAdj[n.id] = []; });

  inMST.add(nodes[0].id);
  while (inMST.size < nodes.length) {
    let minEdge = null, minW = Infinity;
    for (const u of inMST) {
      for (const neighbor of (adj[u] || [])) {
        if (!inMST.has(neighbor.id) && neighbor.weight < minW) {
          minW = neighbor.weight;
          minEdge = { u, v: neighbor.id, weight: neighbor.weight };
        }
      }
    }
    if (!minEdge) break;
    inMST.add(minEdge.v);
    mstAdj[minEdge.u].push({ id: minEdge.v, weight: minEdge.weight });
    mstAdj[minEdge.v].push({ id: minEdge.u, weight: minEdge.weight });
  }

  // BFS على شجرة الـ MST للمسار
  const visited = new Set();
  const prev = {};
  const dist = {};
  nodes.forEach(n => { dist[n.id] = Infinity; prev[n.id] = null; });
  dist[startId] = 0;
  const queue = [startId];
  visited.add(startId);
  while (queue.length > 0) {
    const u = queue.shift();
    if (u === endId) break;
    for (const nb of (mstAdj[u] || [])) {
      if (!visited.has(nb.id)) {
        visited.add(nb.id);
        prev[nb.id] = u;
        dist[nb.id] = dist[u] + nb.weight;
        queue.push(nb.id);
      }
    }
  }

  // إذا لم يوجد مسار على MST، نرجع لـ A*
  if (!isFinite(dist[endId])) return runAStar(nodes, edges, startId, endId);

  const path = [];
  let cur = endId;
  while (cur) { path.unshift(cur); cur = prev[cur]; }
  return { path, distance: dist[endId] || 0, algo: 'mst' };
}

// ── Genetic Algorithm — خوارزمية جينية حقيقية ──
export function runGeneticAlgorithm(nodes, edges, startId, endId) {
  const POPULATION = 30, GENERATIONS = 60, MUTATION_RATE = 0.15;

  // بناء قائمة المجاورة
  const adj = {};
  nodes.forEach(n => { adj[n.id] = []; });
  edges.forEach(e => {
    const w = e.weight * (e.congestion === 'high' ? 1.5 : e.congestion === 'medium' ? 1.2 : 1);
    adj[e.from].push({ id: e.to, weight: w });
    adj[e.to].push({ id: e.from, weight: w });
  });

  // حساب تكلفة مسار
  const pathCost = (path) => {
    let cost = 0;
    for (let i = 0; i < path.length - 1; i++) {
      const nb = (adj[path[i]] || []).find(n => n.id === path[i + 1]);
      if (!nb) return Infinity;
      cost += nb.weight;
    }
    return cost;
  };

  // توليد مسار عشوائي من البداية إلى النهاية بـ DFS عشوائي
  const randomPath = () => {
    const visited = new Set();
    const path = [startId];
    visited.add(startId);
    let cur = startId;
    for (let step = 0; step < nodes.length * 2; step++) {
      if (cur === endId) break;
      const neighbors = (adj[cur] || []).filter(n => !visited.has(n.id));
      if (neighbors.length === 0) break;
      const next = neighbors[Math.floor(Math.random() * neighbors.length)];
      path.push(next.id);
      visited.add(next.id);
      cur = next.id;
    }
    if (path[path.length - 1] !== endId) path.push(endId);
    return path;
  };

  // تهجين مسارين
  const crossover = (p1, p2) => {
    const common = p1.filter(n => p2.includes(n) && n !== startId && n !== endId);
    if (common.length === 0) return p1;
    const pivot = common[Math.floor(Math.random() * common.length)];
    const i1 = p1.indexOf(pivot), i2 = p2.indexOf(pivot);
    return [...p1.slice(0, i1 + 1), ...p2.slice(i2 + 1)];
  };

  // طفرة: تغيير عقدة عشوائية في المنتصف
  const mutate = (path) => {
    if (path.length <= 2 || Math.random() > MUTATION_RATE) return path;
    const idx = Math.floor(Math.random() * (path.length - 2)) + 1;
    const cur = path[idx - 1];
    const nbs = (adj[cur] || []).filter(n => n.id !== path[idx - 2]);
    if (nbs.length === 0) return path;
    const newNode = nbs[Math.floor(Math.random() * nbs.length)].id;
    return [...path.slice(0, idx), newNode, ...path.slice(idx + 1)];
  };

  // إنشاء أول مجموعة — نبدأ بـ Dijkstra كبذرة أفضل
  const seed = runDijkstra(nodes, edges, startId, endId);
  let population = [seed.path];
  for (let i = 1; i < POPULATION; i++) population.push(randomPath());

  // التطور
  for (let gen = 0; gen < GENERATIONS; gen++) {
    population.sort((a, b) => pathCost(a) - pathCost(b));
    const elite = population.slice(0, Math.floor(POPULATION * 0.3));
    const children = [];
    while (children.length < POPULATION - elite.length) {
      const p1 = elite[Math.floor(Math.random() * elite.length)];
      const p2 = elite[Math.floor(Math.random() * elite.length)];
      children.push(mutate(crossover(p1, p2)));
    }
    population = [...elite, ...children];
  }

  population.sort((a, b) => pathCost(a) - pathCost(b));
  const bestPath = population[0];
  const cost = pathCost(bestPath);

  if (!isFinite(cost)) return runDijkstra(nodes, edges, startId, endId);
  return { path: bestPath, distance: cost, algo: 'genetic' };
}

export function analyzeCity(nodes, edges) {
  const congested = edges.filter(e => e.congestion === 'high').length;
  const degrees = {};
  nodes.forEach(n => { degrees[n.id] = 0; });
  edges.forEach(e => { degrees[e.from] = (degrees[e.from] || 0) + 1; degrees[e.to] = (degrees[e.to] || 0) + 1; });
  const avgDeg = nodes.length ? (Object.values(degrees).reduce((a, b) => a + b, 0) / nodes.length).toFixed(1) : 0;
  const isolated = Object.values(degrees).filter(d => d === 0).length;
  const avgDist = edges.length ? (edges.reduce((s, e) => s + e.weight, 0) / edges.length).toFixed(1) : 0;
  const nodeTypes = {};
  nodes.forEach(n => { nodeTypes[n.type] = (nodeTypes[n.type] || 0) + 1; });
  const suggestions = [
    congested > 2 ? `يوجد ${congested} طرق مزدحمة — يُنصح بإضافة طرق بديلة` : 'الشبكة في حالة جيدة',
    isolated > 0 ? `${isolated} عقدة معزولة — يجب ربطها بالشبكة` : 'جميع العقد متصلة',
    nodes.length < 5 ? 'أضف المزيد من العقد لتحليل أفضل' : `شبكة جيدة بـ ${nodes.length} عقدة و ${edges.length} طريق`,
  ];
  return { totalNodes: nodes.length, totalEdges: edges.length, avgDegree: avgDeg, congested, avgDist, isolated, nodeTypes, suggestions };
}

// ── بيانات الأسطول ──
export const MOCK_FLEET = [
  {
    id: 'V-001', type: 'truck', driver: 'محمد علي', status: 'moving',
    route: 'المهندسين → مدينة نصر', speed: 52, fuel: 74, eta: '18 دقيقة',
    alerts: [],
  },
  {
    id: 'V-002', type: 'van', driver: 'أحمد حسن', status: 'idle',
    route: 'شارع لبنان — في الانتظار', speed: 0, fuel: 43, eta: '—',
    alerts: ['وقود منخفض'],
  },
  {
    id: 'V-003', type: 'car', driver: 'سارة محمود', status: 'moving',
    route: 'الدقي → الزمالك', speed: 38, fuel: 89, eta: '9 دقائق',
    alerts: [],
  },
  {
    id: 'V-004', type: 'truck', driver: 'عمر إبراهيم', status: 'stopped',
    route: 'موقف جامعة الدول', speed: 0, fuel: 20, eta: '—',
    alerts: ['وقود منخفض جداً', 'تأخر عن الجدول'],
  },
  {
    id: 'V-005', type: 'van', driver: 'ليلى عبد الله', status: 'moving',
    route: 'المهندسين → العجوزة', speed: 61, fuel: 66, eta: '14 دقيقة',
    alerts: [],
  },
];

export const FLEET_STATS = {
  totalVehicles: 5,
  activeNow: 3,
  totalKmToday: 287,
  deliveries: 12,
};

// ── بيانات المواقف ──
export const MOCK_PARKING = [
  { id: 'P1', name: 'موقف جامعة الدول',    type: 'covered', available: 47, total: 120, distance: 0.3, price: 10 },
  { id: 'P2', name: 'موقف أركان مول',       type: 'covered', available: 12, total: 300, distance: 0.8, price: 15 },
  { id: 'P3', name: 'موقف شارع لبنان',      type: 'open',    available: 8,  total: 60,  distance: 0.5, price: 5  },
  { id: 'P4', name: 'موقف مول العرب',        type: 'covered', available: 95, total: 500, distance: 1.2, price: 20 },
  { id: 'P5', name: 'موقف فندق هيلتون',     type: 'valet',   available: 30, total: 80,  distance: 1.5, price: 30 },
  { id: 'P6', name: 'موقف حديقة الأورمان',  type: 'open',    available: 22, total: 45,  distance: 0.9, price: 5  },
];

// ── بيانات محرك القرار ──
export const DEPARTURE_WINDOWS = [
  { time: 'الآن — 8:00 ص',      label: 'ازدحام شديد',   trafficPct: 88, color: '#c0392b', saving: 0,  recommended: false },
  { time: '8:30 — 9:00 ص',      label: 'ازدحام متوسط',  trafficPct: 64, color: '#c87f0a', saving: 4,  recommended: false },
  { time: '9:15 — 9:45 ص',      label: 'هادئ نسبياً',   trafficPct: 38, color: '#2d6a4f', saving: 12, recommended: true  },
  { time: '10:00 ص — 12:00 م',  label: 'حركة خفيفة',   trafficPct: 25, color: '#2d5a3d', saving: 18, recommended: false },
];

export const ECO_ROUTES = [
  {
    id: 'eco', label: 'المسار البيئي', icon: '🌿',
    time: '22', dist: '4.1', fuel: '0.8',
    co2: '1.9', toll: 0, recommended: true,
    desc: 'يتجنب الشوارع المزدحمة ويمر بشوارع هادئة',
    color: '#2d5a3d',
  },
  {
    id: 'fast', label: 'الأسرع', icon: '⚡',
    time: '15', dist: '3.6', fuel: '1.2',
    co2: '2.8', toll: 0, recommended: false,
    desc: 'أسرع مسار حالياً عبر جامعة الدول',
    color: '#2563eb',
  },
  {
    id: 'short', label: 'الأقصر مسافة', icon: '📏',
    time: '25', dist: '3.2', fuel: '1.1',
    co2: '2.5', toll: 0, recommended: false,
    desc: 'أقصر طريق بالكيلومترات عبر الشوارع الفرعية',
    color: '#7c3aed',
  },
];

export const DRIVING_ANALYTICS = {
  score: 83,
  grade: 'ممتاز',
  weeklyScore: 83,
  weeklyTrend: [70, 75, 68, 82, 79, 85, 83],
  trips: 24,
  totalKm: 192,
  avgSpeed: 41,
  hardBrakes: 3,
  fuelSaved: 4.2,
  fuelEfficiency: 14.2,
  co2Saved: 9.8,
  safetyScore: 91,
  rank: 47,
  tips: [
    { icon: '🛑', text: 'قلل الكبح المفاجئ — اضغط الفرامل تدريجياً لتوفير الوقود' },
    { icon: '🚦', text: 'توقع الإشارات مسبقاً وقلل التسارع الزائد' },
    { icon: '🌿', text: 'أنت أفضل 34% من سائقي المنطقة في كفاءة الوقود' },
  ],
};

// ── إشارات المرور ──
export const TRAFFIC_SIGNALS = [
  { id: 'S1', x: 400, y: 200, phase: 'green',  status: 'adaptive', label: 'تقاطع جامعة الدول × لبنان'    },
  { id: 'S2', x: 520, y: 300, phase: 'red',    status: 'fixed',    label: 'تقاطع شارع لبنان'              },
  { id: 'S3', x: 300, y: 350, phase: 'yellow', status: 'adaptive', label: 'تقاطع السودان × صفا'           },
  { id: 'S4', x: 450, y: 420, phase: 'green',  status: 'fixed',    label: 'تقاطع مسجد المهندسين'          },
  { id: 'S5', x: 600, y: 200, phase: 'red',    status: 'adaptive', label: 'تقاطع برج الإيليت'             },
  { id: 'S6', x: 650, y: 400, phase: 'green',  status: 'fixed',    label: 'تقاطع قسم الشرطة'              },
];

// ── الشارات والمتصدرون ──
export const GAMIFICATION_BADGES = [
  { id: 'b1', icon: '🚀', label: 'مسافر سريع',     desc: 'أكمل 10 رحلات في أسبوع',          points: 100, earned: true  },
  { id: 'b2', icon: '🌿', label: 'صديق البيئة',    desc: 'وفّر 10 لترات وقود',               points: 200, earned: true  },
  { id: 'b3', icon: '🧠', label: 'خبير الخوارزميات',desc: 'استخدم 5 خوارزميات مختلفة',       points: 150, earned: true  },
  { id: 'b4', icon: '🏙', label: 'مخطط المدينة',    desc: 'أضف 20 عقدة للخريطة',             points: 300, earned: false },
  { id: 'b5', icon: '⚡', label: 'المسار الأمثل',   desc: 'شغّل Dijkstra 50 مرة',             points: 250, earned: false },
  { id: 'b6', icon: '🏆', label: 'متصدر الأسبوع',  desc: 'احتل المركز الأول في المتصدرين',   points: 500, earned: false },
  { id: 'b7', icon: '🔗', label: 'رابط الشبكة',    desc: 'أضف 30 طريقاً بين العقد',          points: 200, earned: false },
  { id: 'b8', icon: '📊', label: 'محلل البيانات',   desc: 'شغّل تحليل المدينة 10 مرات',       points: 150, earned: false },
];

export const LEADERBOARD = [
  { rank: 1,  badge: '🥇', name: 'كريم منصور',    level: 'Platinum', points: 4820, isMe: false },
  { rank: 2,  badge: '🥈', name: 'نور الدين',      level: 'Platinum', points: 4210, isMe: false },
  { rank: 3,  badge: '🥉', name: 'ياسمين فاروق',  level: 'Gold',     points: 3870, isMe: false },
  { rank: 4,  badge: '4',  name: 'تامر حسين',      level: 'Gold',     points: 3540, isMe: false },
  { rank: 5,  badge: '5',  name: 'منى السيد',       level: 'Gold',     points: 3200, isMe: false },
  { rank: 47, badge: '47', name: 'أحمد السيد',      level: 'Gold',     points: 1240, isMe: true  },
];

// ══════════════════════════════════════════════════════════
//  EXTENDED FLEET DATA — 10 مركبات بإحداثيات حقيقية
// ══════════════════════════════════════════════════════════
export const MOCK_FLEET_EXTENDED = [
  {
    id: 'V-001', type: 'truck', driver: 'محمد علي حسن', phone: '010-2345-6789',
    status: 'moving', route: 'المهندسين → مدينة نصر عبر شارع جامعة الدول',
    speed: 52, fuel: 74, eta: '18 دقيقة', distanceKm: '15.4',
    lat: 30.0595, lng: 31.1985,  // أركان مول منطقة
    startNodeId: 'A', endNodeId: 'K',
    alerts: [],
  },
  {
    id: 'V-002', type: 'van', driver: 'أحمد حسن عبد الله', phone: '011-3456-7890',
    status: 'idle', route: 'شارع لبنان — في الانتظار أمام مطعم',
    speed: 0, fuel: 43, eta: '—', distanceKm: '—',
    lat: 30.0568, lng: 31.2062,  // شارع لبنان
    startNodeId: 'B', endNodeId: 'D',
    alerts: ['وقود منخفض'],
  },
  {
    id: 'V-003', type: 'car', driver: 'سارة محمود إبراهيم', phone: '012-4567-8901',
    status: 'moving', route: 'الدقي → الزمالك عبر شارع السودان',
    speed: 38, fuel: 89, eta: '9 دقائق', distanceKm: '5.2',
    lat: 30.0545, lng: 31.1948,  // مستشفى صفا منطقة
    startNodeId: 'C', endNodeId: 'I',
    alerts: [],
  },
  {
    id: 'V-004', type: 'truck', driver: 'عمر إبراهيم خليل', phone: '010-5678-9012',
    status: 'stopped', route: 'موقف جامعة الدول — متوقف',
    speed: 0, fuel: 20, eta: '—', distanceKm: '—',
    lat: 30.0648, lng: 31.2042,  // موقف جامعة الدول
    startNodeId: 'L', endNodeId: 'H',
    alerts: ['وقود منخفض جداً', 'تأخر عن الجدول ساعتين'],
  },
  {
    id: 'V-005', type: 'van', driver: 'ليلى عبد الله نور', phone: '011-6789-0123',
    status: 'moving', route: 'المهندسين → العجوزة عبر شارع النزهة',
    speed: 61, fuel: 66, eta: '14 دقيقة', distanceKm: '8.7',
    lat: 30.0515, lng: 31.2025,  // مسجد المهندسين منطقة
    startNodeId: 'D', endNodeId: 'G',
    alerts: [],
  },
  {
    id: 'V-006', type: 'bus', driver: 'كريم منصور فوزي', phone: '012-7890-1234',
    status: 'moving', route: 'المهندسين → وسط البلد عبر محور المشير',
    speed: 44, fuel: 55, eta: '22 دقيقة', distanceKm: '12.1',
    lat: 30.0608, lng: 31.2098,  // برج الإيليت منطقة
    startNodeId: 'F', endNodeId: 'C',
    alerts: ['حمولة زائدة'],
  },
  {
    id: 'V-007', type: 'motorcycle', driver: 'ياسر عبد الرحمن', phone: '010-8901-2345',
    status: 'moving', route: 'حديقة الأورمان → صيدلية العزبي',
    speed: 72, fuel: 91, eta: '6 دقائق', distanceKm: '3.3',
    lat: 30.0488, lng: 31.1858,  // حديقة الأورمان
    startNodeId: 'G', endNodeId: 'H',
    alerts: [],
  },
  {
    id: 'V-008', type: 'car', driver: 'نور الدين رمضان', phone: '011-9012-3456',
    status: 'idle', route: 'قسم شرطة المهندسين — في الانتظار',
    speed: 0, fuel: 38, eta: '—', distanceKm: '—',
    lat: 30.0498, lng: 31.2128,  // قسم الشرطة
    startNodeId: 'I', endNodeId: 'B',
    alerts: ['وقود منخفض', 'تحتاج صيانة'],
  },
  {
    id: 'V-009', type: 'van', driver: 'هدى السيد محمد', phone: '012-0123-4567',
    status: 'stopped', route: 'محطة وقود توتال — تزود وقود',
    speed: 0, fuel: 12, eta: '—', distanceKm: '—',
    lat: 30.0625, lng: 31.1918,  // محطة توتال
    startNodeId: 'J', endNodeId: 'A',
    alerts: ['وقود حرج — يتزود الآن'],
  },
  {
    id: 'V-010', type: 'truck', driver: 'تامر حسين الشافعي', phone: '010-1234-5678',
    status: 'moving', route: 'مول العرب → أركان مول عبر شارع وادي النيل',
    speed: 33, fuel: 82, eta: '11 دقيقة', distanceKm: '6.8',
    lat: 30.0558, lng: 31.2168,  // مول العرب
    startNodeId: 'K', endNodeId: 'A',
    alerts: [],
  },
];

export const FLEET_STATS_EXT = {
  totalVehicles: 10,
  activeNow: 6,      // moving
  idleNow: 2,        // idle
  stoppedNow: 2,     // stopped
  totalKmToday: 487,
  deliveries: 24,
};

// ══════════════════════════════════════════════════════════
//  EXTENDED PARKING DATA — مواقف بإحداثيات + ميزات
// ══════════════════════════════════════════════════════════
export const MOCK_PARKING_EXTENDED = [
  {
    id: 'P1', name: 'موقف جامعة الدول',
    type: 'covered', available: 47, total: 120,
    distance: 0.3, price: 10,
    address: 'شارع جامعة الدول العربية، المهندسين',
    lat: 30.0648, lng: 31.2042,
    nearestNodeId: 'L',
    features: ['🔒 مؤمّن', '📷 كاميرات', '💡 مضاء', '♿ ذوي احتياجات'],
  },
  {
    id: 'P2', name: 'موقف أركان مول',
    type: 'covered', available: 12, total: 300,
    distance: 0.8, price: 15,
    address: 'أركان مول، شارع جامعة الدول، المهندسين',
    lat: 30.0595, lng: 31.1985,
    nearestNodeId: 'A',
    features: ['🏢 متعدد الطوابق', '🔒 مؤمّن', '📷 كاميرات', '⚡ شحن كهربي'],
  },
  {
    id: 'P3', name: 'موقف شارع لبنان',
    type: 'open', available: 8, total: 60,
    distance: 0.5, price: 5,
    address: 'شارع لبنان، بجوار المطاعم',
    lat: 30.0568, lng: 31.2062,
    nearestNodeId: 'B',
    features: ['🌤 مفتوح', '💰 اقتصادي'],
  },
  {
    id: 'P4', name: 'موقف مول العرب',
    type: 'covered', available: 95, total: 500,
    distance: 1.2, price: 20,
    address: 'مول العرب، طريق وادي النيل',
    lat: 30.0558, lng: 31.2168,
    nearestNodeId: 'K',
    features: ['🏢 ضخم', '🔒 مؤمّن', '📷 كاميرات', '♿ ذوي احتياجات', '⚡ شحن كهربي', '🚗 غسيل سيارات'],
  },
  {
    id: 'P5', name: 'موقف فندق هيلتون',
    type: 'valet', available: 30, total: 80,
    distance: 1.5, price: 30,
    address: 'فندق هيلتون، جسر السويس، المهندسين',
    lat: 30.0498, lng: 31.2128,
    nearestNodeId: 'I',
    features: ['🎩 فاليه', '🔒 مؤمّن', '✨ خدمة ممتازة', '🧴 تنظيف'],
  },
  {
    id: 'P6', name: 'موقف حديقة الأورمان',
    type: 'open', available: 22, total: 45,
    distance: 0.9, price: 5,
    address: 'بجوار حديقة الأورمان، الدقي',
    lat: 30.0488, lng: 31.1858,
    nearestNodeId: 'G',
    features: ['🌳 هادئ', '💰 اقتصادي', '🌤 مفتوح'],
  },
  {
    id: 'P7', name: 'موقف برج الإيليت',
    type: 'covered', available: 18, total: 90,
    distance: 1.1, price: 25,
    address: 'برج الإيليت بزنس، شارع النيل',
    lat: 30.0608, lng: 31.2098,
    nearestNodeId: 'F',
    features: ['🏢 مغطى', '🔒 مؤمّن', '📷 كاميرات', '👔 للأعمال'],
  },
];

// ══════════════════════════════════════════════════════════
//  ENHANCED ALGORITHMS v2
// ══════════════════════════════════════════════════════════

// ── Bidirectional Dijkstra — خوارزمية ثنائية الاتجاه ──
export function runBidirectionalDijkstra(nodes, edges, startId, endId) {
  if (startId === endId) return { path: [startId], distance: 0, algo: 'bidir' };

  const adj = {};
  nodes.forEach(n => { adj[n.id] = []; });
  edges.forEach(e => {
    const w = e.weight * (e.congestion === 'high' ? 1.5 : e.congestion === 'medium' ? 1.2 : 1);
    adj[e.from].push({ id: e.to, weight: w });
    adj[e.to].push({ id: e.from, weight: w });
  });

  const distF = {}, distB = {}, prevF = {}, prevB = {};
  nodes.forEach(n => {
    distF[n.id] = Infinity; distB[n.id] = Infinity;
    prevF[n.id] = null; prevB[n.id] = null;
  });
  distF[startId] = 0; distB[endId] = 0;

  const visitedF = new Set(), visitedB = new Set();
  let best = Infinity, meetingNode = null;

  const getMin = (dist, visited) => {
    let minNode = null, minDist = Infinity;
    Object.keys(dist).forEach(id => {
      if (!visited.has(id) && dist[id] < minDist) { minDist = dist[id]; minNode = id; }
    });
    return minNode;
  };

  while (true) {
    const u = getMin(distF, visitedF);
    if (!u || distF[u] >= best) break;
    visitedF.add(u);
    for (const nb of (adj[u] || [])) {
      const nd = distF[u] + nb.weight;
      if (nd < distF[nb.id]) {
        distF[nb.id] = nd;
        prevF[nb.id] = u;
        if (visitedB.has(nb.id) && nd + distB[nb.id] < best) {
          best = nd + distB[nb.id]; meetingNode = nb.id;
        }
      }
    }

    const v = getMin(distB, visitedB);
    if (!v || distB[v] >= best) break;
    visitedB.add(v);
    for (const nb of (adj[v] || [])) {
      const nd = distB[v] + nb.weight;
      if (nd < distB[nb.id]) {
        distB[nb.id] = nd;
        prevB[nb.id] = v;
        if (visitedF.has(nb.id) && distF[nb.id] + nd < best) {
          best = distF[nb.id] + nd; meetingNode = nb.id;
        }
      }
    }
  }

  if (!meetingNode) return runDijkstra(nodes, edges, startId, endId);

  const pathF = []; let cur = meetingNode;
  while (cur) { pathF.unshift(cur); cur = prevF[cur]; }
  const pathB = []; cur = prevB[meetingNode];
  while (cur) { pathB.push(cur); cur = prevB[cur]; }

  return { path: [...pathF, ...pathB], distance: best, algo: 'bidir' };
}

// ── Greedy Best-First Search — ابحث بالإرشاد فقط ──
export function runGreedy(nodes, edges, startId, endId) {
  const getNode = id => nodes.find(n => n.id === id);
  const endNode = getNode(endId);
  const adj = {};
  nodes.forEach(n => { adj[n.id] = []; });
  edges.forEach(e => {
    const w = e.weight * (e.congestion === 'high' ? 1.5 : e.congestion === 'medium' ? 1.2 : 1);
    adj[e.from].push({ id: e.to, weight: w });
    adj[e.to].push({ id: e.from, weight: w });
  });

  const prev = {}, visited = new Set([startId]);
  const open = [{ id: startId, h: heuristic(getNode(startId) || {}, endNode || {}) }];

  while (open.length > 0) {
    open.sort((a, b) => a.h - b.h);
    const { id: u } = open.shift();
    if (u === endId) break;
    for (const nb of (adj[u] || [])) {
      if (!visited.has(nb.id)) {
        visited.add(nb.id);
        prev[nb.id] = u;
        open.push({ id: nb.id, h: heuristic(getNode(nb.id) || {}, endNode || {}) });
      }
    }
  }

  const path = []; let cur = endId;
  while (cur) { path.unshift(cur); cur = prev[cur]; }
  if (path[0] !== startId) return runAStar(nodes, edges, startId, endId);

  let dist = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const nb = (adj[path[i]] || []).find(n => n.id === path[i + 1]);
    if (nb) dist += nb.weight;
  }
  return { path, distance: dist, algo: 'greedy' };
}

// Extended algorithm list
export const ALGORITHMS_EXTENDED = [
  { id: 'dijkstra', name: 'Dijkstra (UCS)',           badge: 'OPTIMAL',   desc: 'أفضل خوارزمية لأقصر مسار بأوزان موجبة. تضمن الحل الأمثل دائماً.', color: '#2d5a3d', complexity: 'O((V+E) log V)' },
  { id: 'astar',    name: 'A* Algorithm',              badge: 'FAST',      desc: 'تستخدم heuristic ذكية للتوجيه نحو الهدف. أسرع من Dijkstra عملياً.', color: '#2563eb', complexity: 'O(E log V)' },
  { id: 'bidir',    name: 'Bidirectional Dijkstra',    badge: 'TURBO',     desc: 'تبحث من الطرفين معاً — أسرع بـ 50% من Dijkstra العادية.', color: '#7c3aed', complexity: 'O(b^(d/2))' },
  { id: 'greedy',   name: 'Greedy Best-First',         badge: 'HEURISTIC', desc: 'تتبع الإرشاد فقط — سريعة جداً لكن لا تضمن المثالية.', color: '#059669', complexity: 'O(E log V)' },
  { id: 'bellman',  name: 'BFS Algorithm',             badge: 'EXPLORE',   desc: 'تستكشف جميع العقد على مستوى واحد — جيد للمسافات المتساوية.', color: '#0891b2', complexity: 'O(V+E)' },
  { id: 'floyd',    name: 'MST (Prim)',                 badge: 'SPANNING',  desc: 'تبني شجرة امتداد ذات أدنى تكلفة — مثال لفهم البنية.', color: '#c87f0a', complexity: 'O(E log V)' },
  { id: 'genetic',  name: 'Genetic Algorithm',         badge: 'EVOLVE',    desc: 'خوارزمية تطورية — تجد حلاً جيداً في المشاكل المعقدة.', color: '#db2777', complexity: 'O(G×P×E)' },
];
