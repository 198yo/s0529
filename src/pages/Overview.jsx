import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { RevenueLineChart } from '../components/SvgCharts';
import { OrderModal } from '../components/OrderModal';
import { 
  TrendingUp, 
  ShoppingBag, 
  Clock, 
  DollarSign, 
  ArrowUpRight,
  ArrowDownRight,
  AlertCircle,
  Truck,
  UserCheck
} from 'lucide-react';

export const Overview = () => {
  const { orders, notifications } = useDashboard();
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  // 1. 計算數據指標
  const totalRevenue = orders
    .filter(o => o.paymentStatus === 'paid' && o.shipmentStatus !== 'cancelled')
    .reduce((acc, curr) => acc + curr.totalAmount, 0);

  const totalOrders = orders.length;

  const pendingShipments = orders
    .filter(o => o.shipmentStatus === 'pending' || o.shipmentStatus === 'processing')
    .length;

  const averageOrderVal = totalOrders > 0 ? Math.round(totalRevenue / orders.filter(o => o.paymentStatus === 'paid').length || totalRevenue / totalOrders) : 0;

  // 2. 指標卡片定義
  const metrics = [
    {
      title: "總營業額",
      value: `NT$ ${totalRevenue.toLocaleString()}`,
      change: "+18.2%",
      isPositive: true,
      icon: DollarSign,
      iconBg: 'rgba(99, 102, 241, 0.15)',
      iconColor: 'var(--primary)',
      sparkline: [20, 15, 28, 22, 35, 45, 50] // SVG Sparkline 座標點
    },
    {
      title: "總訂單數",
      value: `${totalOrders} 筆`,
      change: "+12.4%",
      isPositive: true,
      icon: ShoppingBag,
      iconBg: 'rgba(6, 182, 212, 0.15)',
      iconColor: 'var(--secondary)',
      sparkline: [12, 18, 14, 25, 20, 22, 30]
    },
    {
      title: "待處理出貨",
      value: `${pendingShipments} 筆`,
      change: "-4.1%",
      isPositive: true, // 待出貨下降也是好事
      icon: Clock,
      iconBg: 'rgba(245, 158, 11, 0.15)',
      iconColor: 'var(--warning)',
      sparkline: [25, 20, 18, 15, 12, 10, 8]
    },
    {
      title: "平均客單價",
      value: `NT$ ${averageOrderVal.toLocaleString()}`,
      change: "-1.8%",
      isPositive: false,
      icon: TrendingUp,
      iconBg: 'rgba(168, 85, 247, 0.15)',
      iconColor: 'var(--accent)',
      sparkline: [45, 42, 40, 48, 43, 41, 38]
    }
  ];

  // 取得最新 4 筆訂單，點擊可直接打開 Modal
  const recentOrders = orders.slice(0, 5);

  return (
    <div className="animate-fade-in" style={styles.container}>
      
      {/* 數據指標卡片網格 */}
      <div style={styles.metricsGrid}>
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div key={idx} className="glass-card" style={styles.metricCard}>
              <div style={styles.cardTop}>
                <div>
                  <span style={styles.metricTitle}>{m.title}</span>
                  <div style={styles.metricValue}>{m.value}</div>
                </div>
                <div style={{ ...styles.iconWrapper, backgroundColor: m.iconBg }}>
                  <Icon size={20} color={m.iconColor} />
                </div>
              </div>
              
              <div style={styles.cardBottom}>
                <div style={styles.ratioRow}>
                  {m.isPositive ? (
                    <ArrowUpRight size={14} color="var(--success)" />
                  ) : (
                    <ArrowDownRight size={14} color="var(--danger)" />
                  )}
                  <span style={{ 
                    ...styles.ratioText, 
                    color: m.isPositive ? 'var(--success)' : 'var(--danger)' 
                  }}>
                    {m.change}
                  </span>
                  <span style={styles.ratioPeriod}>較上月</span>
                </div>

                {/* 精緻 Mini-Sparkline */}
                <div style={styles.sparklineContainer}>
                  <svg viewBox="0 0 100 30" width="80" height="24">
                    <defs>
                      <linearGradient id={`sparkGrad-${idx}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={m.iconColor} stopOpacity="0.4" />
                        <stop offset="100%" stopColor={m.iconColor} stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path 
                      d={`M ${m.sparkline.map((val, i) => `${(i / (m.sparkline.length - 1)) * 100} ${30 - val}`).join(' L ')}`} 
                      fill="none" 
                      stroke={m.iconColor} 
                      strokeWidth="2" 
                    />
                    <path 
                      d={`M 0 30 L ${m.sparkline.map((val, i) => `${(i / (m.sparkline.length - 1)) * 100} ${30 - val}`).join(' L ')} L 100 30 Z`} 
                      fill={`url(#sparkGrad-${idx})`} 
                    />
                  </svg>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 圖表與近期活動並排佈局 */}
      <div style={styles.chartsLayout}>
        {/* 左側大圖表 */}
        <RevenueLineChart />

        {/* 右側近期動態日誌 */}
        <div className="glass-card" style={styles.logCard}>
          <div style={styles.logHeader}>
            <h3 style={styles.logTitle}>近期系統動態日誌</h3>
            <span style={styles.logSubCount}>最新 4 筆系統活動</span>
          </div>

          <div style={styles.logList}>
            {notifications.slice(0, 4).map((notif) => {
              let NotifIcon = AlertCircle;
              let iconColor = 'var(--primary)';
              
              if (notif.type === 'order') {
                NotifIcon = UserCheck;
                iconColor = 'var(--success)';
              } else if (notif.type === 'shipment') {
                NotifIcon = Truck;
                iconColor = 'var(--secondary)';
              }

              return (
                <div key={notif.id} style={styles.logItem}>
                  <div style={{ ...styles.logIconCircle, borderColor: iconColor }}>
                    <NotifIcon size={14} color={iconColor} />
                  </div>
                  <div style={styles.logMeta}>
                    <span style={styles.logItemTitle}>{notif.title}</span>
                    <p style={styles.logMessage}>{notif.message}</p>
                    <span style={styles.logTime}>{notif.time}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 近期最新訂單快速總覽 */}
      <div className="glass-card" style={styles.recentOrdersCard}>
        <div style={styles.recentHeader}>
          <h3 style={styles.recentTitle}>最新訂單快速核對</h3>
          <span style={styles.recentSub}>即時呈現後台成交明細</span>
        </div>

        <div className="table-container" style={{ border: 'none' }}>
          <table className="custom-table">
            <thead>
              <tr>
                <th>訂單號</th>
                <th>顧客姓名</th>
                <th>商品內容</th>
                <th>實付金額</th>
                <th>金流狀態</th>
                <th>物流狀態</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: '700', fontSize: '0.85rem' }}>{order.id}</td>
                  <td>{order.customer.name}</td>
                  <td>
                    <div style={styles.productCell}>
                      {order.items[0].name}
                      {order.items.length > 1 && (
                        <span style={styles.moreCount}>+{order.items.length - 1}</span>
                      )}
                    </div>
                  </td>
                  <td style={{ fontWeight: '700' }}>NT$ {order.totalAmount.toLocaleString()}</td>
                  <td>
                    {order.paymentStatus === 'paid' ? (
                      <span className="badge badge-success">已付款</span>
                    ) : order.paymentStatus === 'refunded' ? (
                      <span className="badge badge-danger">已退款</span>
                    ) : (
                      <span className="badge badge-warning">未付款</span>
                    )}
                  </td>
                  <td>
                    {order.shipmentStatus === 'pending' ? (
                      <span className="badge badge-warning">待出貨</span>
                    ) : order.shipmentStatus === 'processing' ? (
                      <span className="badge badge-primary">配貨中</span>
                    ) : order.shipmentStatus === 'shipped' ? (
                      <span className="badge badge-info">運送中</span>
                    ) : order.shipmentStatus === 'delivered' ? (
                      <span className="badge badge-success">已送達</span>
                    ) : (
                      <span className="badge badge-secondary">已取消</span>
                    )}
                  </td>
                  <td>
                    <button 
                      onClick={() => setSelectedOrderId(order.id)} 
                      style={styles.detailsBtn}
                    >
                      開啟詳情
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 訂單中控詳情 Modal */}
      {selectedOrderId && (
        <OrderModal 
          orderId={selectedOrderId} 
          onClose={() => setSelectedOrderId(null)} 
        />
      )}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '20px',
  },
  metricCard: {
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    background: 'var(--card-bg)',
  },
  cardTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  metricTitle: {
    fontSize: '0.75rem',
    fontWeight: '700',
    color: 'var(--text-secondary)',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
  metricValue: {
    fontSize: '1.45rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    marginTop: '6px',
    letterSpacing: '-0.02em',
  },
  iconWrapper: {
    width: '38px',
    height: '38px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBottom: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratioRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '2px',
  },
  ratioText: {
    fontSize: '0.78rem',
    fontWeight: '700',
  },
  ratioPeriod: {
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
    marginLeft: '4px',
    fontWeight: '500',
  },
  sparklineContainer: {
    display: 'flex',
    alignItems: 'center',
  },
  chartsLayout: {
    display: 'flex',
    gap: '24px',
    flexWrap: 'wrap',
  },
  logCard: {
    padding: '24px',
    flexGrow: 1,
    flexBasis: '320px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  logHeader: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  logTitle: {
    fontSize: '1.05rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  logSubCount: {
    fontSize: '0.72rem',
    color: 'var(--text-secondary)',
    fontWeight: '500',
  },
  logList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    flexGrow: 1,
  },
  logItem: {
    display: 'flex',
    gap: '14px',
    alignItems: 'flex-start',
  },
  logIconCircle: {
    width: '26px',
    height: '26px',
    borderRadius: '50%',
    border: '1px solid',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: '2px',
  },
  logMeta: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  logItemTitle: {
    fontSize: '0.8rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  logMessage: {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.4',
  },
  logTime: {
    fontSize: '0.68rem',
    color: 'var(--text-muted)',
    marginTop: '2px',
    fontWeight: '500',
  },
  recentOrdersCard: {
    padding: '24px',
  },
  recentHeader: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    marginBottom: '16px',
  },
  recentTitle: {
    fontSize: '1.05rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  recentSub: {
    fontSize: '0.72rem',
    color: 'var(--text-secondary)',
    fontWeight: '500',
  },
  productCell: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.82rem',
  },
  moreCount: {
    backgroundColor: 'var(--primary-glow)',
    border: '1px solid rgba(99, 102, 241, 0.2)',
    color: 'var(--primary)',
    padding: '1px 6px',
    borderRadius: '10px',
    fontSize: '0.68rem',
    fontWeight: '700',
  },
  detailsBtn: {
    background: 'none',
    border: '1px solid var(--border-color)',
    color: 'var(--text-primary)',
    padding: '6px 12px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '0.78rem',
    transition: 'all 0.2s ease',
    ':hover': {
      borderColor: 'var(--primary)',
      color: 'var(--primary)',
      background: 'var(--primary-glow)',
    }
  }
};
