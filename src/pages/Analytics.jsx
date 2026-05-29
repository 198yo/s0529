import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { SalesDonutChart } from '../components/SvgCharts';
import { 
  DollarSign, 
  Percent, 
  ArrowUpRight, 
  ShoppingBag,
  Award,
  Crown,
  Sparkles
} from 'lucide-react';

export const Analytics = () => {
  const { orders } = useDashboard();

  // 1. 統計營收指標
  const totalRevenue = orders
    .filter(o => o.paymentStatus === 'paid' && o.shipmentStatus !== 'cancelled')
    .reduce((acc, curr) => acc + curr.totalAmount, 0);

  // 熱銷商品 Mock 排行榜
  const topProducts = [
    { rank: 1, name: "Neptune X1 降噪藍牙耳機", category: "消費電子", sales: 88, revenue: 369600, percentage: 85, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80" },
    { rank: 2, name: "UltraView 27吋 4K 專業螢幕", category: "消費電子", sales: 24, revenue: 300000, percentage: 70, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=100&q=80" },
    { rank: 3, name: "NovaGloss RGB 機械鍵盤", category: "電腦周邊", sales: 46, revenue: 179400, percentage: 55, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=100&q=80" },
    { rank: 4, name: "AeroPro 輕量人體工學滑鼠", category: "電腦周邊", sales: 52, revenue: 148200, percentage: 48, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=100&q=80" },
    { rank: 5, name: "CyberGlow 桌上炫彩氛圍燈", category: "家居生活", sales: 74, revenue: 124320, percentage: 40, image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=100&q=80" }
  ];

  // 營收分析指標卡片
  const analyticsKPIs = [
    { label: "月度累計總營收", value: `NT$ ${totalRevenue.toLocaleString()}`, sub: "本月累計成交額", icon: DollarSign, color: 'var(--primary)' },
    { label: "平均商品客單價", value: `NT$ 3,845`, sub: "客單價環比增長 +4.8%", icon: ShoppingBag, color: 'var(--secondary)' },
    { label: "銷售毛利淨利率", value: "68.5%", sub: "扣除供應鏈與物流成本", icon: Percent, color: 'var(--accent)' }
  ];

  return (
    <div className="animate-fade-in" style={styles.container}>
      
      {/* 營收分析 KPI 指標 */}
      <div style={styles.kpiGrid}>
        {analyticsKPIs.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div key={idx} className="glass-card" style={styles.kpiCard}>
              <div style={styles.kpiContent}>
                <span style={styles.kpiLabel}>{kpi.label}</span>
                <div style={styles.kpiValue}>{kpi.value}</div>
                <span style={styles.kpiSub}>{kpi.sub}</span>
              </div>
              <div style={{ ...styles.iconCircle, backgroundColor: kpi.color + '20', borderColor: kpi.color }}>
                <Icon size={20} color={kpi.color} />
              </div>
            </div>
          );
        })}
      </div>

      {/* 核心圖表排版 (左側品類分佈圓餅圖 + 右側熱銷排行) */}
      <div style={styles.chartsRow}>
        {/* 左側品類圓餅圖 */}
        <SalesDonutChart />

        {/* 右側熱銷排行清單 */}
        <div className="glass-card" style={styles.rankCard}>
          <div style={styles.rankHeader}>
            <div style={styles.rankTitleCol}>
              <Crown size={18} color="var(--warning)" />
              <h3 style={styles.rankTitle}>全站商品銷售冠軍排行榜</h3>
            </div>
            <span style={styles.rankSub}>根據本季度訂單實付金額與銷量排序</span>
          </div>

          <div style={styles.rankList}>
            {topProducts.map((prod) => {
              // 冠亞季軍特色徽章配色
              let badgeBg = 'rgba(255,255,255,0.05)';
              let badgeColor = 'var(--text-secondary)';
              
              if (prod.rank === 1) {
                badgeBg = 'linear-gradient(135deg, #fcd34d 0%, #d97706 100%)';
                badgeColor = '#000000';
              } else if (prod.rank === 2) {
                badgeBg = 'linear-gradient(135deg, #e2e8f0 0%, #64748b 100%)';
                badgeColor = '#ffffff';
              } else if (prod.rank === 3) {
                badgeBg = 'linear-gradient(135deg, #fdba74 0%, #c2410c 100%)';
                badgeColor = '#ffffff';
              }

              return (
                <div key={prod.rank} style={styles.rankItem}>
                  {/* 名次徽章 */}
                  <div style={{ ...styles.rankBadge, background: badgeBg, color: badgeColor }}>
                    {prod.rank === 1 ? <Crown size={11} style={{ marginRight: '1px' }} /> : null}
                    <span>{prod.rank}</span>
                  </div>

                  {/* 商品縮圖 */}
                  <img src={prod.image} alt={prod.name} style={styles.prodImg} />

                  {/* 產品中繼資料 */}
                  <div style={styles.prodMeta}>
                    <span style={styles.prodName}>{prod.name}</span>
                    <span style={styles.prodCategory}>{prod.category} | 售出 {prod.sales} 件</span>
                    
                    {/* 發光比例條 */}
                    <div style={styles.progressContainer}>
                      <div 
                        style={{ 
                          ...styles.progressBar, 
                          width: `${prod.percentage}%`,
                          background: prod.rank === 1 ? 'linear-gradient(90deg, var(--secondary) 0%, var(--primary) 100%)' : 'var(--primary)'
                        }} 
                      />
                    </div>
                  </div>

                  {/* 營業額回報 */}
                  <div style={styles.revenueBox}>
                    <span style={styles.revAmount}>NT$ {prod.revenue.toLocaleString()}</span>
                    <span style={styles.revLabel}>銷售總額</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  kpiGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '20px',
  },
  kpiCard: {
    padding: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'var(--card-bg)',
  },
  kpiContent: {
    display: 'flex',
    flexDirection: 'column',
  },
  kpiLabel: {
    fontSize: '0.75rem',
    fontWeight: '700',
    color: 'var(--text-secondary)',
    letterSpacing: '0.05em',
  },
  kpiValue: {
    fontSize: '1.35rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    marginTop: '6px',
    letterSpacing: '-0.02em',
  },
  kpiSub: {
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
    marginTop: '4px',
    fontWeight: '600',
  },
  iconCircle: {
    width: '42px',
    height: '42px',
    borderRadius: '50%',
    border: '1px solid',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chartsRow: {
    display: 'flex',
    gap: '24px',
    flexWrap: 'wrap',
  },
  rankCard: {
    padding: '24px',
    flexGrow: 2,
    flexBasis: '420px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  rankHeader: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  rankTitleCol: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  rankTitle: {
    fontSize: '1.05rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  rankSub: {
    fontSize: '0.72rem',
    color: 'var(--text-secondary)',
    fontWeight: '500',
    paddingLeft: '26px',
  },
  rankList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  rankItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    paddingBottom: '14px',
    borderBottom: '1px solid var(--border-color)',
    ':last-child': {
      borderBottom: 'none',
      paddingBottom: 0,
    }
  },
  rankBadge: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.75rem',
    fontWeight: '800',
    flexShrink: 0,
  },
  prodImg: {
    width: '40px',
    height: '40px',
    borderRadius: '6px',
    objectFit: 'cover',
    border: '1px solid var(--border-color)',
    flexShrink: 0,
  },
  prodMeta: {
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
    gap: '2px',
    minWidth: 0, // 避免名稱過長擠壓版面
  },
  prodName: {
    fontSize: '0.82rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  prodCategory: {
    fontSize: '0.7rem',
    color: 'var(--text-secondary)',
    fontWeight: '500',
  },
  progressContainer: {
    width: '80%',
    height: '4px',
    backgroundColor: 'var(--border-color)',
    borderRadius: '2px',
    marginTop: '6px',
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: '2px',
  },
  revenueBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    flexShrink: 0,
  },
  revAmount: {
    fontSize: '0.85rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
  },
  revLabel: {
    fontSize: '0.68rem',
    color: 'var(--text-muted)',
    fontWeight: '500',
  }
};
