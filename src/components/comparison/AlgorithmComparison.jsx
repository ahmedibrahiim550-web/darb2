// ══════════════════════════════════════════════════════════════
//  AlgorithmComparison — لوحة مقارنة الخوارزميات
//  يشغّل جميع الخوارزميات على نفس المسار ويقارن نتائجها
// ══════════════════════════════════════════════════════════════
import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  runDijkstra, runAStar, runBellmanFord, runFloydWarshall, runGeneticAlgorithm,
  DEFAULT_NODES, DEFAULT_EDGES,
} from '../../data/mockData';
import styles from './AlgorithmComparison.module.css';

// ── ثوابت الخوارزميات ──────────────────────────────────────
const ALGO_META = [
  {
    id: 'dijkstra', name: 'Dijkstra (UCS)', shortName: 'Dijkstra',
    badge: 'OPTIMAL', icon: '🟢', color: '#2d5a3d', bgColor: 'rgba(45,90,61,0.08)',
    desc: 'يضمن المسار الأمثل بالتكلفة الأقل، يستكشف العقد تصاعدياً',
    complexity: 'O((V+E) log V)',
    strategy: 'جشع موجّه بالتكلفة',
  },
  {
    id: 'astar', name: 'A* Algorithm', shortName: 'A*',
    badge: 'FAST', icon: '⭐', color: '#2563eb', bgColor: 'rgba(37,99,235,0.08)',
    desc: 'يستخدم heuristic جغرافي لتوجيه البحث نحو الهدف بذكاء',
    complexity: 'O(E log V)',
    strategy: 'heuristic + تكلفة فعلية',
  },
  {
    id: 'bellman', name: 'BFS Algorithm', shortName: 'BFS',
    badge: 'EXPLORE', icon: '🔍', color: '#7c3aed', bgColor: 'rgba(124,58,237,0.08)',
    desc: 'يستكشف كل العقد على نفس المستوى قبل التعمق',
    complexity: 'O(V + E)',
    strategy: 'بحث بالعرض أولاً',
  },
  {
    id: 'floyd', name: 'MST (Prim)', shortName: 'MST',
    badge: 'SPANNING', icon: '🌳', color: '#c87f0a', bgColor: 'rgba(200,127,10,0.08)',
    desc: 'يبني شجرة امتداد ذات أدنى تكلفة ثم يستخرج المسار',
    complexity: 'O(E log V)',
    strategy: 'شجرة الحد الأدنى',
  },
  {
    id: 'genetic', name: 'Genetic Algorithm', shortName: 'Genetic',
    badge: 'EVOLVE', icon: '🧬', color: '#db2777', bgColor: 'rgba(219,39,119,0.08)',
    desc: 'خوارزمية تطورية تحاكي الانتقاء الطبيعي عبر أجيال',
    complexity: 'O(G × P × N)',
    strategy: 'تطور + انتقاء طبيعي',
  },
];

// ── مكوّن نافذة تفاصيل المسار ──────────────────────────────
function RouteDetailModal({ result, meta, nodes, onClose }) {
  if (!result || !meta) return null;
  const getNode = id => nodes.find(n => n.id === id);
  const pathNodes = result.path.map(id => getNode(id)).filter(Boolean);

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
        <div className={styles.modalHeader} style={{ borderColor: meta.color }}>
          <div className={styles.modalTitleRow}>
            <span className={styles.modalIcon}>{meta.icon}</span>
            <div>
              <div className={styles.modalTitle}>{meta.name}</div>
              <div className={styles.modalSubtitle} style={{ color: meta.color }}>{meta.strategy}</div>
            </div>
            <span className={styles.modalBadge} style={{ background: meta.color }}>{meta.badge}</span>
          </div>
          <button className={styles.modalClose} onClick={onClose} aria-label="إغلاق">✕</button>
        </div>

        <div className={styles.modalBody}>
          {/* إحصائيات سريعة */}
          <div className={styles.modalStats}>
            <div className={styles.modalStat}>
              <span className={styles.msVal} style={{ color: meta.color }}>
                {result.path.length}
              </span>
              <span className={styles.msLbl}>عقدة مزارة</span>
            </div>
            <div className={styles.modalStat}>
              <span className={styles.msVal} style={{ color: meta.color }}>
                {isFinite(result.distance) ? result.distance.toFixed(2) : '∞'}
              </span>
              <span className={styles.msLbl}>كيلومتر</span>
            </div>
            <div className={styles.modalStat}>
              <span className={styles.msVal} style={{ color: meta.color }}>
                {isFinite(result.distance) ? Math.round(result.distance * 2.4) : '—'}
              </span>
              <span className={styles.msLbl}>دقيقة</span>
            </div>
            <div className={styles.modalStat}>
              <span className={styles.msVal} style={{ color: meta.color }}>
                {isFinite(result.distance) ? (result.distance * 0.08).toFixed(2) : '—'}
              </span>
              <span className={styles.msLbl}>لتر وقود</span>
            </div>
          </div>

          {/* معلومات الخوارزمية */}
          <div className={styles.modalInfo}>
            <div className={styles.infoRow}>
              <span className={styles.infoKey}>التعقيد الزمني</span>
              <code className={styles.infoVal} style={{ color: meta.color }}>{meta.complexity}</code>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoKey}>الاستراتيجية</span>
              <span className={styles.infoVal}>{meta.strategy}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoKey}>التكلفة الإجمالية</span>
              <span className={styles.infoVal} style={{ color: meta.color, fontWeight: 700 }}>
                {isFinite(result.distance) ? result.distance.toFixed(3) : 'لا يوجد مسار'}
              </span>
            </div>
          </div>

          {/* قائمة العقد المزارة */}
          <div className={styles.modalNodeList}>
            <div className={styles.nodeListTitle}>
              <span>🗺 قائمة العقد المزارة</span>
              <span className={styles.nodeCount}>{result.path.length} عقدة</span>
            </div>
            <div className={styles.nodeSteps}>
              {pathNodes.map((node, idx) => (
                <div key={node.id} className={styles.nodeStep}>
                  <div className={styles.nodeStepLeft}>
                    <div className={styles.nodeStepNum} style={{ background: meta.color }}>
                      {idx === 0 ? '🚦' : idx === pathNodes.length - 1 ? '🏁' : idx + 1}
                    </div>
                    {idx < pathNodes.length - 1 && (
                      <div className={styles.nodeStepLine} style={{ background: meta.color + '40' }} />
                    )}
                  </div>
                  <div className={styles.nodeStepRight}>
                    <span className={styles.nodeStepIcon}>{node.color ? '📍' : '📍'}</span>
                    <div>
                      <div className={styles.nodeStepName}>{node.label}</div>
                      <div className={styles.nodeStepType}>{node.type}</div>
                    </div>
                    {idx < pathNodes.length - 1 && (
                      <div className={styles.nodeStepEdge}>
                        {(result.distance / (result.path.length - 1)).toFixed(2)} كم →
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* وصف الخوارزمية */}
          <div className={styles.algoDescBox} style={{ borderColor: meta.color + '40', background: meta.bgColor }}>
            <div className={styles.algoDescTitle} style={{ color: meta.color }}>كيف تعمل؟</div>
            <p className={styles.algoDescText}>{meta.desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── مكوّن بطاقة نتيجة خوارزمية ─────────────────────────────
function AlgoResultCard({ meta, result, isRunning, isBest, onDetails, rank }) {
  const noPath = !result || !isFinite(result.distance) || result.path.length < 2;

  return (
    <div
      className={`${styles.algoCard} ${isBest ? styles.algoCardBest : ''} ${isRunning ? styles.algoCardRunning : ''}`}
      style={{ borderColor: isBest ? meta.color : undefined }}
    >
      {isBest && <div className={styles.bestBadge} style={{ background: meta.color }}>🏆 الأفضل</div>}
      {rank && !isBest && (
        <div className={styles.rankBadge}>#{rank}</div>
      )}

      <div className={styles.cardHeader}>
        <span className={styles.cardIcon}>{meta.icon}</span>
        <div className={styles.cardInfo}>
          <div className={styles.cardName}>{meta.shortName}</div>
          <div className={styles.cardStrategy}>{meta.strategy}</div>
        </div>
        <span className={styles.algoBadge} style={{ color: meta.color, borderColor: meta.color + '40' }}>
          {meta.badge}
        </span>
      </div>

      {isRunning ? (
        <div className={styles.runningState}>
          <div className={styles.runDots}>
            <span style={{ '--i': 0 }} />
            <span style={{ '--i': 1 }} />
            <span style={{ '--i': 2 }} />
          </div>
          <span>جارٍ الحساب...</span>
        </div>
      ) : noPath ? (
        <div className={styles.noPath}>⚠ لا يوجد مسار</div>
      ) : (
        <div className={styles.cardMetrics}>
          <div className={styles.metric}>
            <span className={styles.metricVal} style={{ color: meta.color }}>
              {result.distance.toFixed(2)}
            </span>
            <span className={styles.metricLbl}>كم</span>
          </div>
          <div className={styles.metricSep} />
          <div className={styles.metric}>
            <span className={styles.metricVal}>
              {Math.round(result.distance * 2.4)}
            </span>
            <span className={styles.metricLbl}>دقيقة</span>
          </div>
          <div className={styles.metricSep} />
          <div className={styles.metric}>
            <span className={styles.metricVal}>{result.path.length}</span>
            <span className={styles.metricLbl}>عقدة</span>
          </div>
        </div>
      )}

      {!isRunning && !noPath && (
        <>
          {/* شريط المقارنة النسبية */}
          {result._relPct !== undefined && (
            <div className={styles.relBar}>
              <div
                className={styles.relBarFill}
                style={{ width: `${result._relPct}%`, background: isBest ? meta.color : meta.color + '80' }}
              />
            </div>
          )}
          <button
            className={styles.detailsBtn}
            style={{ color: meta.color, borderColor: meta.color + '30' }}
            onClick={() => onDetails(meta, result)}
          >
            عرض التفاصيل والمسار ←
          </button>
        </>
      )}
    </div>
  );
}

// ── المكوّن الرئيسي ─────────────────────────────────────────
export default function AlgorithmComparison({ nodes, edges, onClose, showToast }) {
  const [startNode, setStartNode] = useState(nodes[0]?.id || 'A');
  const [endNode, setEndNode]     = useState(nodes[nodes.length - 1]?.id || 'L');
  const [results, setResults]     = useState({});
  const [running, setRunning]     = useState(false);
  const [runningId, setRunningId] = useState(null);
  const [detailModal, setDetailModal] = useState(null); // { meta, result }
  const timersRef = useRef([]);

  // تنظيف timers عند الإغلاق
  useEffect(() => () => timersRef.current.forEach(clearTimeout), []);

  // تشغيل جميع الخوارزميات بالتتالي مع تأخير درامي
  const runAll = useCallback(() => {
    if (running) return;
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setResults({});
    setRunning(true);
    setRunningId(null);

    const algos = [
      { id: 'dijkstra', fn: runDijkstra },
      { id: 'astar',    fn: runAStar },
      { id: 'bellman',  fn: runBellmanFord },
      { id: 'floyd',    fn: runFloydWarshall },
      { id: 'genetic',  fn: runGeneticAlgorithm },
    ];

    algos.forEach(({ id, fn }, idx) => {
      // تشغيل كل خوارزمية بعد تأخير متزايد
      const startDelay = idx * 600;
      const t1 = setTimeout(() => {
        setRunningId(id);
        const t2 = setTimeout(() => {
          const start = performance.now();
          const res = fn(nodes, edges, startNode, endNode);
          const elapsed = performance.now() - start;
          setResults(prev => ({
            ...prev,
            [id]: { ...res, _time: elapsed },
          }));
          setRunningId(null);
          if (idx === algos.length - 1) {
            setRunning(false);
            showToast?.('✅ تمت مقارنة جميع الخوارزميات!');
          }
        }, 500);
        timersRef.current.push(t2);
      }, startDelay);
      timersRef.current.push(t1);
    });
  }, [running, nodes, edges, startNode, endNode, showToast]);

  // تحديد الأفضل وحساب النسب النسبية
  const enrichedResults = React.useMemo(() => {
    const validResults = Object.entries(results)
      .filter(([, r]) => r && isFinite(r.distance) && r.path.length >= 2);

    if (validResults.length === 0) return results;

    const minDist = Math.min(...validResults.map(([, r]) => r.distance));
    const maxDist = Math.max(...validResults.map(([, r]) => r.distance));
    const range = maxDist - minDist || 1;

    const enriched = { ...results };
    validResults.forEach(([id, r]) => {
      enriched[id] = {
        ...r,
        _relPct: Math.max(20, ((r.distance - minDist) / range) * 100 + 20),
        _isBest: r.distance === minDist,
      };
    });
    // الأفضل = 100%
    if (enriched[validResults.find(([, r]) => r.distance === minDist)?.[0]]) {
      const bestId = validResults.find(([, r]) => r.distance === minDist)?.[0];
      if (bestId) enriched[bestId]._relPct = 100;
    }
    return enriched;
  }, [results]);

  // ترتيب الخوارزميات حسب النتيجة
  const rankedAlgos = React.useMemo(() => {
    const valid = ALGO_META
      .map(m => ({ meta: m, result: enrichedResults[m.id] }))
      .filter(({ result }) => result && isFinite(result?.distance))
      .sort((a, b) => a.result.distance - b.result.distance);
    return valid.map((item, i) => ({ ...item, rank: i + 1 }));
  }, [enrichedResults]);

  // عدد العقد المزارة الإجمالي
  const totalNodesVisited = Object.values(enrichedResults)
    .filter(r => r && isFinite(r?.distance))
    .reduce((sum, r) => sum + r.path.length, 0);

  const hasResults = Object.keys(results).length > 0;
  const allDone = Object.keys(results).length === ALGO_META.length && !running;

  return (
    <div className={styles.overlay}>
      <div className={styles.panel}>
        {/* ── رأس اللوحة ── */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.headerIcon}>⚡</div>
            <div>
              <div className={styles.headerTitle}>مقارنة الخوارزميات</div>
              <div className={styles.headerSub}>تشغيل {ALGO_META.length} خوارزميات على نفس المسار</div>
            </div>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="إغلاق">✕</button>
        </div>

        <div className={styles.body}>
          {/* ── إعداد المسار ── */}
          <div className={styles.setupSection}>
            <div className={styles.setupTitle}>⚙ إعداد المسار المقارن</div>
            <div className={styles.setupRow}>
              <div className={styles.setupField}>
                <label className={styles.setupLabel}>🚦 نقطة البداية</label>
                <select
                  className={styles.setupSelect}
                  value={startNode}
                  onChange={e => setStartNode(e.target.value)}
                  disabled={running}
                >
                  {nodes.map(n => (
                    <option key={n.id} value={n.id}>{n.label}</option>
                  ))}
                </select>
              </div>
              <div className={styles.setupArrow}>→</div>
              <div className={styles.setupField}>
                <label className={styles.setupLabel}>🏁 نقطة النهاية</label>
                <select
                  className={styles.setupSelect}
                  value={endNode}
                  onChange={e => setEndNode(e.target.value)}
                  disabled={running}
                >
                  {nodes.map(n => (
                    <option key={n.id} value={n.id}>{n.label}</option>
                  ))}
                </select>
              </div>
            </div>
            <button
              className={`${styles.runAllBtn} ${running ? styles.runAllBtnRunning : ''}`}
              onClick={runAll}
              disabled={running || startNode === endNode}
            >
              {running ? (
                <>
                  <span className={styles.spinner} />
                  جارٍ تشغيل الخوارزميات...
                </>
              ) : (
                <>⚡ تشغيل جميع الخوارزميات معاً</>
              )}
            </button>
            {startNode === endNode && (
              <div className={styles.sameNodeWarn}>⚠ نقطة البداية والنهاية متطابقتان</div>
            )}
          </div>

          {/* ── ملخص سريع عند اكتمال النتائج ── */}
          {allDone && rankedAlgos.length > 0 && (
            <div className={styles.summaryBanner}>
              <div className={styles.summaryItem}>
                <span className={styles.sumIcon}>🏆</span>
                <div>
                  <div className={styles.sumLabel}>الأفضل أداءً</div>
                  <div className={styles.sumVal} style={{ color: rankedAlgos[0].meta.color }}>
                    {rankedAlgos[0].meta.shortName}
                  </div>
                </div>
              </div>
              <div className={styles.summaryDiv} />
              <div className={styles.summaryItem}>
                <span className={styles.sumIcon}>🗺</span>
                <div>
                  <div className={styles.sumLabel}>مجموع العقد المزارة</div>
                  <div className={styles.sumVal}>{totalNodesVisited}</div>
                </div>
              </div>
              <div className={styles.summaryDiv} />
              <div className={styles.summaryItem}>
                <span className={styles.sumIcon}>📊</span>
                <div>
                  <div className={styles.sumLabel}>أقل تكلفة</div>
                  <div className={styles.sumVal} style={{ color: rankedAlgos[0].meta.color }}>
                    {rankedAlgos[0].result.distance.toFixed(2)} كم
                  </div>
                </div>
              </div>
              <div className={styles.summaryDiv} />
              <div className={styles.summaryItem}>
                <span className={styles.sumIcon}>⏱</span>
                <div>
                  <div className={styles.sumLabel}>فرق التكلفة</div>
                  <div className={styles.sumVal}>
                    {rankedAlgos.length > 1
                      ? `+${(rankedAlgos[rankedAlgos.length - 1].result.distance - rankedAlgos[0].result.distance).toFixed(2)} كم`
                      : '—'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── شبكة بطاقات النتائج ── */}
          <div className={styles.cardsGrid}>
            {ALGO_META.map(meta => {
              const result = enrichedResults[meta.id];
              const isCurrentlyRunning = runningId === meta.id;
              const rankInfo = rankedAlgos.find(r => r.meta.id === meta.id);
              const isBest = result?._isBest === true;

              return (
                <AlgoResultCard
                  key={meta.id}
                  meta={meta}
                  result={result}
                  isRunning={isCurrentlyRunning}
                  isBest={isBest}
                  rank={rankInfo?.rank}
                  onDetails={(m, r) => setDetailModal({ meta: m, result: r })}
                />
              );
            })}
          </div>

          {/* ── جدول المقارنة التفصيلية ── */}
          {allDone && rankedAlgos.length > 0 && (
            <div className={styles.compTable}>
              <div className={styles.compTableTitle}>📋 جدول المقارنة التفصيلية</div>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>الترتيب</th>
                      <th>الخوارزمية</th>
                      <th>عدد العقد</th>
                      <th>المسافة (كم)</th>
                      <th>الوقت (دقيقة)</th>
                      <th>الوقود (لتر)</th>
                      <th>CO₂ (كغ)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rankedAlgos.map(({ meta, result, rank }) => (
                      <tr
                        key={meta.id}
                        className={rank === 1 ? styles.bestRow : ''}
                        onClick={() => setDetailModal({ meta, result })}
                        style={{ cursor: 'pointer' }}
                      >
                        <td>
                          <span className={styles.rankCell} style={{ color: rank === 1 ? meta.color : undefined }}>
                            {rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `#${rank}`}
                          </span>
                        </td>
                        <td>
                          <div className={styles.tableAlgo}>
                            <span>{meta.icon}</span>
                            <span style={{ color: meta.color }}>{meta.shortName}</span>
                          </div>
                        </td>
                        <td className={styles.tdNum}>{result.path.length}</td>
                        <td className={styles.tdNum} style={{ color: rank === 1 ? meta.color : undefined, fontWeight: rank === 1 ? 700 : 400 }}>
                          {result.distance.toFixed(2)}
                        </td>
                        <td className={styles.tdNum}>{Math.round(result.distance * 2.4)}</td>
                        <td className={styles.tdNum}>{(result.distance * 0.08).toFixed(2)}</td>
                        <td className={styles.tdNum}>{(result.distance * 0.185).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className={styles.tableNote}>💡 انقر على صف لعرض تفاصيل الخوارزمية</div>
            </div>
          )}

          {/* ── مخطط المقارنة البصري ── */}
          {allDone && rankedAlgos.length > 1 && (
            <div className={styles.chartSection}>
              <div className={styles.chartTitle}>📊 مقارنة المسافة بصرياً</div>
              <div className={styles.barChart}>
                {rankedAlgos.map(({ meta, result }) => {
                  const maxDist = rankedAlgos[rankedAlgos.length - 1].result.distance;
                  const pct = (result.distance / maxDist) * 100;
                  return (
                    <div key={meta.id} className={styles.barRow}>
                      <div className={styles.barLabel}>{meta.icon} {meta.shortName}</div>
                      <div className={styles.barTrack}>
                        <div
                          className={styles.barFill}
                          style={{ width: `${pct}%`, background: meta.color }}
                        >
                          <span className={styles.barVal}>{result.distance.toFixed(2)} كم</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── حالة البداية ── */}
          {!hasResults && !running && (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>🔬</div>
              <div className={styles.emptyTitle}>ابدأ المقارنة</div>
              <div className={styles.emptyDesc}>
                اختر نقطة البداية والنهاية ثم اضغط «تشغيل جميع الخوارزميات»
                لترى كيف تختلف النتائج بين الخوارزميات المختلفة
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── نافذة التفاصيل المنبثقة ── */}
      {detailModal && (
        <RouteDetailModal
          meta={detailModal.meta}
          result={detailModal.result}
          nodes={nodes}
          onClose={() => setDetailModal(null)}
        />
      )}
    </div>
  );
}
