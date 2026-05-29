import React, { useState } from 'react';

// 1. 折線圖數據 (最近七天的營業額統計)
const REVENUE_DATA = [
  { date: "05-23", amount: 6800, label: "週六" },
  { date: "05-24", amount: 9200, label: "週日" },
  { date: "05-25", amount: 11400, label: "週一" },
  { date: "05-26", amount: 8100, label: "週二" },
  { date: "05-27", amount: 14200, label: "週三" },
  { date: "05-28", amount: 16500, label: "週四" },
  { date: "05-29", amount: 20100, label: "週五" }
];

// 2. 環狀圖數據 (品類銷售統計)
const CATEGORY_DATA = [
  { category: "消費電子", value: 34250, color: "var(--primary)" },
  { category: "電腦周邊", value: 19350, color: "var(--secondary)" },
  { category: "家居生活", value: 12200, color: "var(--accent)" },
  { category: "數碼配件", value: 6850, color: "var(--success)" }
];

export const RevenueLineChart = () => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  // 圖表繪製參數
  const width = 560;
  const height = 280;
  const paddingLeft = 50;
  const paddingRight = 20;
  const paddingTop = 30;
  const paddingBottom = 40;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // 計算數據最大值，並加上安全餘量
  const maxAmount = Math.max(...REVENUE_DATA.map(d => d.amount));
  const maxScale = Math.ceil(maxAmount / 5000) * 5000;

  // 計算座標映射
  const getCoordinates = () => {
    return REVENUE_DATA.map((item, idx) => {
      const x = paddingLeft + (idx / (REVENUE_DATA.length - 1)) * chartWidth;
      const y = paddingTop + chartHeight - (item.amount / maxScale) * chartHeight;
      return { x, y, ...item };
    });
  };

  const points = getCoordinates();

  // 繪製線條 SVG path 屬性 (Cubic Bezier 平滑折線)
  let linePath = "";
  let areaPath = "";
  
  if (points.length > 0) {
    linePath = `M ${points[0].x} ${points[0].y}`;
    areaPath = `M ${points[0].x} ${paddingTop + chartHeight} L ${points[0].x} ${points[0].y}`;
    
    for (let i = 1; i < points.length; i++) {
      const p0 = points[i - 1];
      const p = points[i];
      // 控制點
      const cp1x = p0.x + (p.x - p0.x) / 3;
      const cp1y = p0.y;
      const cp2x = p0.x + (2 * (p.x - p0.x)) / 3;
      const cp2y = p.y;
      
      linePath += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p.x} ${p.y}`;
      areaPath += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p.x} ${p.y}`;
    }
    
    areaPath += ` L ${points[points.length - 1].x} ${paddingTop + chartHeight} Z`;
  }

  // 網格線 (Y 軸刻度線)
  const yTicks = [0, maxScale * 0.25, maxScale * 0.5, maxScale * 0.75, maxScale];

  const handleMouseMove = (e, index) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = points[index].x;
    const y = points[index].y;
    
    // 計算相對於容器的 Tooltip 座標
    setHoveredIdx(index);
    setTooltipPos({
      x: x + 10,
      y: y - 70
    });
  };

  return (
    <div style={styles.chartCard} className="glass-card">
      <div style={styles.cardHeader}>
        <div>
          <span style={styles.cardSub}>營收與趨勢分析</span>
          <h3 style={styles.cardTitle}>週營業額增長曲線</h3>
        </div>
        <div style={styles.growthBadge}>
          <span>+24.8% 同比上週</span>
        </div>
      </div>

      <div style={{ position: 'relative', width: '100%', height: `${height}px` }}>
        <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%">
          <defs>
            {/* 漸層發光區域 */}
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.00" />
            </linearGradient>
            
            {/* 線條發光漸層 */}
            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--secondary)" />
              <stop offset="100%" stopColor="var(--primary)" />
            </linearGradient>
            
            {/* 點漸層 */}
            <radialGradient id="dotGradient">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="60%" stopColor="var(--primary)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
            
            {/* 陰影濾鏡 */}
            <filter id="neonGlow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="var(--primary)" floodOpacity="0.3" />
            </filter>
          </defs>

          {/* 橫向網格線與 Y 軸標籤 */}
          {yTicks.map((val, idx) => {
            const y = paddingTop + chartHeight - (val / maxScale) * chartHeight;
            return (
              <g key={idx}>
                <line 
                  x1={paddingLeft} 
                  y1={y} 
                  x2={width - paddingRight} 
                  y2={y} 
                  stroke="var(--border-color)" 
                  strokeWidth="1" 
                  strokeDasharray="4 4" 
                />
                <text 
                  x={paddingLeft - 10} 
                  y={y + 4} 
                  fill="var(--text-muted)" 
                  fontSize="10" 
                  textAnchor="end"
                  fontFamily="var(--font-mono)"
                >
                  ${(val / 1000).toFixed(0)}k
                </text>
              </g>
            );
          })}

          {/* 漸層填充區 */}
          {areaPath && (
            <path d={areaPath} fill="url(#areaGradient)" />
          )}

          {/* 折線 path */}
          {linePath && (
            <path 
              d={linePath} 
              fill="none" 
              stroke="url(#lineGradient)" 
              strokeWidth="3.5" 
              strokeLinecap="round"
              filter="url(#neonGlow)"
            />
          )}

          {/* X 軸標籤與軸線 */}
          <line 
            x1={paddingLeft} 
            y1={paddingTop + chartHeight} 
            x2={width - paddingRight} 
            y2={paddingTop + chartHeight} 
            stroke="var(--border-color)" 
            strokeWidth="1" 
          />
          
          {points.map((pt, idx) => (
            <text 
              key={idx} 
              x={pt.x} 
              y={paddingTop + chartHeight + 20} 
              fill="var(--text-muted)" 
              fontSize="10.5" 
              textAnchor="middle"
              fontWeight="600"
            >
              {pt.label}
            </text>
          ))}

          {/* 垂直導引指示線 (Hover 時顯示) */}
          {hoveredIdx !== null && (
            <line 
              x1={points[hoveredIdx].x} 
              y1={paddingTop} 
              x2={points[hoveredIdx].x} 
              y2={paddingTop + chartHeight} 
              stroke="var(--primary)" 
              strokeWidth="1" 
              strokeDasharray="2 2" 
            />
          )}

          {/* 資料圓點 */}
          {points.map((pt, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <g key={idx}>
                {/* 隱私碰撞熱區 */}
                <circle 
                  cx={pt.x} 
                  cy={pt.y} 
                  r="18" 
                  fill="transparent" 
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={(e) => handleMouseMove(e, idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                />
                
                {/* 外層光暈點 */}
                <circle 
                  cx={pt.x} 
                  cy={pt.y} 
                  r={isHovered ? 8 : 4.5} 
                  fill={isHovered ? 'var(--secondary)' : 'var(--primary)'}
                  stroke="#ffffff"
                  strokeWidth={isHovered ? 2.5 : 1.5}
                  style={{ transition: 'all 0.15s ease', pointerEvents: 'none' }}
                  boxShadow="0 0 10px var(--primary)"
                />
              </g>
            );
          })}
        </svg>

        {/* 精美玻璃 Tooltip */}
        {hoveredIdx !== null && (
          <div 
            style={{
              ...styles.tooltip,
              left: `${tooltipPos.x}px`,
              top: `${tooltipPos.y}px`
            }}
          >
            <div style={styles.tooltipDate}>{REVENUE_DATA[hoveredIdx].date} ({REVENUE_DATA[hoveredIdx].label})</div>
            <div style={styles.tooltipVal}>
              NT$ {REVENUE_DATA[hoveredIdx].amount.toLocaleString()}
            </div>
            <div style={styles.tooltipRatio}>佔今日配額 100%</div>
          </div>
        )}
      </div>
    </div>
  );
};

export const SalesDonutChart = () => {
  const [activeIdx, setActiveIdx] = useState(null);

  // 環狀圖參數
  const size = 200;
  const radius = 65;
  const strokeWidth = 20;
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;

  // 計算佔比與累加偏移
  const totalSales = CATEGORY_DATA.reduce((acc, curr) => acc + curr.value, 0);

  let accumulatedPercent = 0;

  const donutSlices = CATEGORY_DATA.map((item, idx) => {
    const percent = item.value / totalSales;
    const strokeDasharray = `${percent * circumference} ${circumference}`;
    const strokeDashoffset = -accumulatedPercent * circumference;
    
    accumulatedPercent += percent;

    return {
      ...item,
      percent: (percent * 100).toFixed(1),
      strokeDasharray,
      strokeDashoffset
    };
  });

  return (
    <div style={styles.chartCard} className="glass-card">
      <div style={styles.cardHeader}>
        <div>
          <span style={styles.cardSub}>品類佔比分析</span>
          <h3 style={styles.cardTitle}>全站商品銷量分佈</h3>
        </div>
      </div>

      <div style={styles.donutContainer}>
        {/* SVG 環狀圖 */}
        <div style={{ position: 'relative', width: `${size}px`, height: `${size}px` }}>
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
            {/* 底層黑色軌道 */}
            <circle 
              cx={center} 
              cy={center} 
              r={radius} 
              fill="transparent" 
              stroke="var(--border-color)" 
              strokeWidth={strokeWidth} 
            />

            {donutSlices.map((slice, idx) => {
              const isActive = activeIdx === idx;
              return (
                <circle 
                  key={idx}
                  cx={center} 
                  cy={center} 
                  r={radius} 
                  fill="transparent" 
                  stroke={slice.color} 
                  strokeWidth={isActive ? strokeWidth + 4 : strokeWidth} 
                  strokeDasharray={slice.strokeDasharray}
                  strokeDashoffset={slice.strokeDashoffset}
                  transform={`rotate(-90 ${center} ${center})`}
                  style={{
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    filter: isActive ? 'drop-shadow(0 0 8px ' + slice.color + ')' : 'none'
                  }}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onMouseLeave={() => setActiveIdx(null)}
                />
              );
            })}
          </svg>

          {/* 環狀圖中心數據 */}
          <div style={styles.centerTextContainer}>
            {activeIdx !== null ? (
              <>
                <span style={{ ...styles.centerValue, color: CATEGORY_DATA[activeIdx].color }}>
                  {donutSlices[activeIdx].percent}%
                </span>
                <span style={styles.centerLabel}>{CATEGORY_DATA[activeIdx].category}</span>
              </>
            ) : (
              <>
                <span style={styles.centerValue}>${(totalSales/1000).toFixed(1)}k</span>
                <span style={styles.centerLabel}>全站總銷量</span>
              </>
            )}
          </div>
        </div>

        {/* 右側圖例 (Legend) */}
        <div style={styles.legendContainer}>
          {donutSlices.map((slice, idx) => {
            const isActive = activeIdx === idx;
            return (
              <div 
                key={idx} 
                style={{
                  ...styles.legendRow,
                  ...(isActive ? styles.legendRowActive : {})
                }}
                onMouseEnter={() => setActiveIdx(idx)}
                onMouseLeave={() => setActiveIdx(null)}
              >
                <div style={{ ...styles.legendDot, backgroundColor: slice.color }} />
                <div style={styles.legendTextWrapper}>
                  <div style={styles.legendCategory}>{slice.category}</div>
                  <div style={styles.legendAmount}>NT$ {slice.value.toLocaleString()}</div>
                </div>
                <div style={styles.legendPercent}>{slice.percent}%</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const styles = {
  chartCard: {
    padding: '24px',
    flexGrow: 1,
    flexBasis: '300px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardSub: {
    fontSize: '0.72rem',
    fontWeight: '700',
    color: 'var(--text-secondary)',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
  },
  cardTitle: {
    fontSize: '1.05rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginTop: '2px',
  },
  growthBadge: {
    backgroundColor: 'var(--success-glow)',
    border: '1px solid rgba(16, 185, 129, 0.2)',
    padding: '4px 10px',
    borderRadius: '20px',
    color: 'var(--success)',
    fontSize: '0.72rem',
    fontWeight: '700',
  },
  tooltip: {
    position: 'absolute',
    background: 'rgba(15, 23, 42, 0.9)',
    backdropFilter: 'blur(8px)',
    border: '1px solid var(--primary)',
    borderRadius: '8px',
    padding: '8px 12px',
    pointerEvents: 'none',
    boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    zIndex: 200,
    transition: 'left 0.1s ease, top 0.1s ease',
  },
  tooltipDate: {
    fontSize: '0.68rem',
    color: 'var(--text-secondary)',
    fontWeight: '500',
  },
  tooltipVal: {
    fontSize: '0.85rem',
    fontWeight: '700',
    color: '#ffffff',
  },
  tooltipRatio: {
    fontSize: '0.62rem',
    color: 'var(--secondary)',
    fontWeight: '600',
  },
  donutContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: '24px',
    flexGrow: 1,
  },
  centerTextContainer: {
    position: 'absolute',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'none',
  },
  centerValue: {
    fontSize: '1.3rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    letterSpacing: '-0.02em',
  },
  centerLabel: {
    fontSize: '0.72rem',
    color: 'var(--text-secondary)',
    fontWeight: '600',
    marginTop: '2px',
  },
  legendContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    minWidth: '200px',
  },
  legendRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '6px 10px',
    borderRadius: '8px',
    transition: 'all 0.2s ease',
    cursor: 'pointer',
  },
  legendRowActive: {
    background: 'rgba(255,255,255,0.03)',
    transform: 'translateX(4px)',
  },
  legendDot: {
    width: '10px',
    height: '10px',
    borderRadius: '3px',
    flexShrink: 0,
  },
  legendTextWrapper: {
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
  },
  legendCategory: {
    fontSize: '0.8rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  legendAmount: {
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
    fontWeight: '500',
  },
  legendPercent: {
    fontSize: '0.82rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  }
};
