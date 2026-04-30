// ═══════════════════════════════════════════════════════════
//  FleetPanel v2 — إدارة الأسطول المحسّنة
//  ✅ قائمة قابلة للتمرير (scroll) لجميع المركبات
//  ✅ زر "تحسين المسار" يشغل الخوارزمية ويفتح الخريطة
//  ✅ بيانات تجريبية غنية (10 مركبات)
//  ✅ فلاتر حالة + بحث
//  ✅ مقترح خوارزمية لكل مركبة
// ═══════════════════════════════════════════════════════════
import React, { useState, useMemo } from 'react';
import styles from './FleetPanel.module.css';
import { MOCK_FLEET_EXTENDED, FLEET_STATS_EXT } from '../../data/mockData';
import { SkeletonList } from '../common/Skeleton';

const STATUS_META = {
  moving:  { label: 'يتحرك',  color: '#2d5a3d', bg: 'var(--green-bg)' },
  idle:    { label: 'خامل',   color: '#c87f0a', bg: 'var(--amber-bg)' },
  stopped: { label: 'متوقف',  color: '#c0392b', bg: 'var(--red-bg)'   },
};
const TYPE_ICON = { truck: '🚛', van: '🚐', car: '🚗', bus: '🚌', motorcycle: '🏍' };

const SUGGESTED_ALGO = {
  moving:  { id: 'astar',    label: 'A*',       color: '#2563eb', reason: 'الأسرع للمركبات المتحركة' },
  idle:    { id: 'dijkstra', label: 'Dijkstra',  color: '#2d5a3d', reason: 'أمثل للتخطيط المسبق' },
  stopped: { id: 'genetic',  label: 'Genetic',   color: '#db2777', reason: 'يجد أفضل مسار بديل' },
};

function FuelBar({ pct }) {
  const color = pct > 60 ? '#2d5a3d' : pct > 30 ? '#c87f0a' : '#c0392b';
  return (
    <div className={styles.fuelBar}>
      <div className={styles.fuelFill} style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

function VehicleCard({ v, selected, onSelect }) {
  const sm = STATUS_META[v.status] || STATUS_META.idle;
  return (
    <div
      className={`${styles.vCard} ${selected ? styles.vCardSelected : ''}`}
      onClick={() => onSelect(v.id)}
      role="button" tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onSelect(v.id)}
      aria-selected={selected}
    >
      <div className={styles.vTop}>
        <span className={styles.vIcon}>{TYPE_ICON[v.type] || '🚗'}</span>
        <div className={styles.vInfo}>
          <div className={styles.vId}>{v.id}</div>
          <div className={styles.vDriver}>{v.driver}</div>
        </div>
        <span className={styles.vStatus} style={{ color: sm.color, background: sm.bg }}>{sm.label}</span>
      </div>
      <div className={styles.vRoute}>📍 {v.route}</div>
      <div className={styles.vMeta}>
        <span>🏎 {v.speed} كم/س</span>
        <span>⛽ {v.fuel}%</span>
        <span>⏱ {v.eta}</span>
      </div>
      {v.alerts.length > 0 && (
        <div className={styles.vAlerts}>
          {v.alerts.map((a, i) => <span key={i} className={styles.vAlert}>⚠ {a}</span>)}
        </div>
      )}
    </div>
  );
}

export default function FleetPanel({ onClose, onNavigateToRoute, onRunAlgoForVehicle }) {
  const [selectedId, setSelectedId] = useState(null);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filteredFleet = useMemo(() => {
    let list = MOCK_FLEET_EXTENDED;
    if (filter !== 'all') list = list.filter(v => v.status === filter);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(v =>
        v.id.toLowerCase().includes(q) ||
        v.driver.toLowerCase().includes(q) ||
        v.route.toLowerCase().includes(q)
      );
    }
    return list;
  }, [filter, search]);

  const selectedV = MOCK_FLEET_EXTENDED.find(v => v.id === selectedId);
  const suggested = selectedV ? SUGGESTED_ALGO[selectedV.status] : null;

  const handleOptimizeRoute = () => {
    if (!selectedV) return;
    if (onRunAlgoForVehicle) onRunAlgoForVehicle(selectedV, suggested?.id || 'dijkstra');
    if (onNavigateToRoute) onNavigateToRoute(selectedV);
    onClose();
  };

  const handleViewOnMap = () => {
    if (!selectedV || !onNavigateToRoute) return;
    onNavigateToRoute(selectedV);
    onClose();
  };

  const stats = FLEET_STATS_EXT;

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.panel}>
        <div className={styles.header}>
          <div className={styles.title}>🚛 إدارة الأسطول</div>
          <div className={styles.headerBadge}>{MOCK_FLEET_EXTENDED.length} مركبة</div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="إغلاق">✕</button>
        </div>

        <div className={styles.statsRow}>
          {[
            { val: stats.activeNow,     lbl: 'يتحرك',   color: 'var(--green-d)' },
            { val: stats.idleNow,       lbl: 'خامل',    color: '#c87f0a' },
            { val: stats.stoppedNow,    lbl: 'متوقف',   color: '#c0392b' },
            { val: stats.totalVehicles, lbl: 'إجمالي',  color: 'inherit' },
            { val: stats.totalKmToday,  lbl: 'كم اليوم',color: 'var(--green-d)' },
            { val: stats.deliveries,    lbl: 'توصيل',   color: '#2563eb' },
          ].map((s, i) => (
            <div key={i} className={styles.statItem}>
              <span className={styles.statNum} style={{ color: s.color }}>{s.val}</span>
              <span className={styles.statLbl}>{s.lbl}</span>
            </div>
          ))}
        </div>

        <div className={styles.searchBar}>
          <input
            className={styles.searchInput}
            placeholder="🔍 بحث بالسائق أو المسار أو الرقم..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className={styles.filters}>
          {['all','moving','idle','stopped'].map(f => (
            <button
              key={f}
              className={`${styles.filterBtn} ${filter === f ? styles.filterActive : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? `الكل (${MOCK_FLEET_EXTENDED.length})` : `${STATUS_META[f]?.label} (${MOCK_FLEET_EXTENDED.filter(v=>v.status===f).length})`}
            </button>
          ))}
        </div>

        <div className={styles.body}>
          {/* SCROLLABLE VEHICLE LIST */}
          <div className={styles.listCol}>
            {filteredFleet.length === 0 && (
              <div className={styles.emptyState}>لا توجد مركبات مطابقة</div>
            )}
            {filteredFleet.map(v => (
              <VehicleCard key={v.id} v={v} selected={selectedId === v.id} onSelect={setSelectedId} />
            ))}
          </div>

          {/* Detail panel */}
          <div className={styles.detailCol}>
            {selectedV ? (
              <>
                <div className={styles.detailHeader}>
                  <span className={styles.detailIcon}>{TYPE_ICON[selectedV.type] || '🚗'}</span>
                  <div style={{ flex: 1 }}>
                    <div className={styles.detailId}>{selectedV.id}</div>
                    <div className={styles.detailDriver}>{selectedV.driver}</div>
                    <div className={styles.detailPhone}>📱 {selectedV.phone}</div>
                  </div>
                  <span className={styles.detailStatus}
                    style={{ color: STATUS_META[selectedV.status]?.color, background: STATUS_META[selectedV.status]?.bg }}>
                    {STATUS_META[selectedV.status]?.label}
                  </span>
                </div>

                <div className={styles.detailSection}>
                  <div className={styles.dsTitle}>⛽ الوقود</div>
                  <FuelBar pct={selectedV.fuel} />
                  <div className={styles.fuelPct}>{selectedV.fuel}%
                    {selectedV.fuel < 30 && <span className={styles.fuelWarn}> ⚠ منخفض — يحتاج تزود</span>}
                  </div>
                </div>

                <div className={styles.detailSection}>
                  <div className={styles.dsTitle}>🗺 المسار الحالي</div>
                  <div className={styles.detailRoute}>{selectedV.route}</div>
                  <div className={styles.routeMeta}>
                    <span>⏱ {selectedV.eta}</span>
                    <span>📏 {selectedV.distanceKm} كم</span>
                    <span>🏎 {selectedV.speed} كم/س</span>
                  </div>
                </div>

                {suggested && (
                  <div className={styles.detailSection}>
                    <div className={styles.dsTitle}>🧠 خوارزمية مقترحة لهذه المركبة</div>
                    <div className={styles.algoSuggest} style={{ borderColor: suggested.color }}>
                      <span className={styles.algoName} style={{ color: suggested.color, background: suggested.color + '22' }}>
                        {suggested.label}
                      </span>
                      <span className={styles.algoReason}>{suggested.reason}</span>
                    </div>
                  </div>
                )}

                {selectedV.alerts.length > 0 && (
                  <div className={styles.detailSection}>
                    <div className={styles.dsTitle}>🚨 تنبيهات</div>
                    {selectedV.alerts.map((a, i) => (
                      <div key={i} className={styles.alertRow}>⚠ {a}</div>
                    ))}
                  </div>
                )}

                <div className={styles.actionBtns}>
                  <button className={styles.mapBtn} onClick={handleViewOnMap}>
                    🗺 عرض على الخريطة
                  </button>
                  <button className={styles.routeBtn} onClick={handleOptimizeRoute}>
                    ⚡ تحسين المسار بـ {suggested?.label || 'Dijkstra'}
                  </button>
                </div>
              </>
            ) : (
              <div className={styles.emptyDetail}>
                <div className={styles.emptyIcon}>🚛</div>
                <div className={styles.emptyText}>اختر مركبة من القائمة</div>
                <div className={styles.emptyHint}>يمكنك تحسين مسار أي مركبة بضغطة واحدة وستنتقل للخريطة مباشرة</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
