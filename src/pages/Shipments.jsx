import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { OrderModal } from '../components/OrderModal';
import { 
  Truck, 
  Package, 
  CheckCircle, 
  MapPin, 
  User, 
  Search,
  ArrowRight,
  TrendingUp,
  BarChart
} from 'lucide-react';

export const Shipments = () => {
  const { orders, updateShipmentStatus, addToast } = useDashboard();
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  // 1. 過濾各個物流階段的訂單 (排除已取消的訂單)
  const activeOrders = orders.filter(o => o.shipmentStatus !== 'cancelled');

  const pendingList = activeOrders.filter(
    o => o.shipmentStatus === 'pending' || o.shipmentStatus === 'processing'
  );

  const shippedList = activeOrders.filter(
    o => o.shipmentStatus === 'shipped'
  );

  const deliveredList = activeOrders.filter(
    o => o.shipmentStatus === 'delivered'
  );

  // 2. 快速一鍵發貨 (隨機產生快遞單號與指定快遞)
  const handleQuickShip = (orderId, customerName) => {
    const carriers = ["黑貓宅急便", "順豐速運", "大榮貨運"];
    const randomCarrier = carriers[Math.floor(Math.random() * carriers.length)];
    const randomNo = (randomCarrier === '順豐速運' ? 'SF' : 'TC') + Math.floor(100000000 + Math.random() * 900000000);
    
    updateShipmentStatus(orderId, 'shipped', randomNo, randomCarrier);
    addToast(`訂單 ${orderId} (${customerName}) 一鍵快速出貨成功！`, 'success');
  };

  // 3. 快速簽收送達
  const handleQuickDeliver = (orderId, customerName) => {
    updateShipmentStatus(orderId, 'delivered');
    addToast(`訂單 ${orderId} (${customerName}) 物流狀態已更新為：已配達簽收`, 'success');
  };

  // 4. 渲染科技模擬條碼元件
  const renderBarcode = () => {
    // 隨機條碼線條寬度列表
    const lines = [2, 1, 3, 1, 4, 1, 2, 3, 1, 2, 4, 1, 1, 3, 2, 1, 4, 2, 1];
    return (
      <div style={styles.barcodeContainer} title="後台物流條碼模擬">
        {lines.map((width, idx) => (
          <div 
            key={idx} 
            style={{ 
              width: `${width}px`, 
              height: '18px', 
              backgroundColor: 'var(--text-muted)', 
              opacity: idx % 3 === 0 ? 0.3 : 0.75,
              flexShrink: 0 
            }} 
          />
        ))}
      </div>
    );
  };

  return (
    <div className="animate-fade-in" style={styles.container}>
      
      {/* 出貨看板統計導航 */}
      <div style={styles.statsSummaryGrid}>
        <div className="glass-card" style={styles.summaryCard}>
          <Package size={20} color="var(--warning)" />
          <div style={styles.summaryTextWrapper}>
            <span style={styles.summaryLabel}>待包配貨量</span>
            <span style={styles.summaryVal}>{pendingList.length} 筆</span>
          </div>
        </div>
        <div className="glass-card" style={styles.summaryCard}>
          <Truck size={20} color="var(--secondary)" />
          <div style={styles.summaryTextWrapper}>
            <span style={styles.summaryLabel}>配送運送中</span>
            <span style={styles.summaryVal}>{shippedList.length} 筆</span>
          </div>
        </div>
        <div className="glass-card" style={styles.summaryCard}>
          <CheckCircle size={20} color="var(--success)" />
          <div style={styles.summaryTextWrapper}>
            <span style={styles.summaryLabel}>配達完成量</span>
            <span style={styles.summaryVal}>{deliveredList.length} 筆</span>
          </div>
        </div>
      </div>

      {/* 三欄式 Kanban 看板 */}
      <div style={styles.kanbanBoard}>
        
        {/* 欄位一：待出貨/配貨中 */}
        <div style={styles.kanbanCol}>
          <div style={{ ...styles.colHeader, borderTopColor: 'var(--warning)' }}>
            <div style={styles.colTitleRow}>
              <span style={{ ...styles.statusDot, backgroundColor: 'var(--warning)' }} />
              <h3 style={styles.colTitle}>待出貨 / 配貨中 ({pendingList.length})</h3>
            </div>
            <span style={styles.colSub}>等待分派物流或打單包裝</span>
          </div>

          <div style={styles.cardsContainer}>
            {pendingList.length === 0 ? (
              <div style={styles.emptyColCard}>
                <span>目前無等待出貨的件</span>
              </div>
            ) : (
              pendingList.map(order => (
                <div 
                  key={order.id} 
                  className="glass-card" 
                  style={styles.kanbanCard}
                  onClick={() => setSelectedOrderId(order.id)}
                >
                  <div style={styles.cardHeader}>
                    <span style={styles.orderId}>{order.id}</span>
                    {order.paymentStatus === 'paid' ? (
                      <span className="badge badge-success">已付款</span>
                    ) : (
                      <span className="badge badge-warning">未付款</span>
                    )}
                  </div>

                  <div style={styles.cardContent}>
                    <div style={styles.infoRow}>
                      <User size={13} color="var(--text-muted)" />
                      <span style={styles.infoText}>{order.customer.name} (收)</span>
                    </div>
                    <div style={styles.infoRow}>
                      <MapPin size={13} color="var(--text-muted)" />
                      <span style={styles.infoText} title={order.customer.address}>
                        {order.customer.address.slice(0, 16)}...
                      </span>
                    </div>
                    <div style={styles.infoRow}>
                      <Package size={13} color="var(--text-muted)" />
                      <span style={styles.infoText}>
                        {order.items[0].name} {order.items.length > 1 ? `等 ${order.items.length} 件` : ''}
                      </span>
                    </div>
                  </div>

                  {/* 模擬物流條碼與出貨動作 */}
                  <div style={styles.cardFooter}>
                    {renderBarcode()}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleQuickShip(order.id, order.customer.name);
                      }}
                      className="btn-primary"
                      style={styles.quickShipBtn}
                      title="點擊後將自動選擇隨機快遞與分配追蹤單號出貨"
                    >
                      <span>一鍵發貨</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 欄位二：運送配送中 */}
        <div style={styles.kanbanCol}>
          <div style={{ ...styles.colHeader, borderTopColor: 'var(--secondary)' }}>
            <div style={styles.colTitleRow}>
              <span style={{ ...styles.statusDot, backgroundColor: 'var(--secondary)' }} />
              <h3 style={styles.colTitle}>配送運送中 ({shippedList.length})</h3>
            </div>
            <span style={styles.colSub}>貨件已發往物流轉運站</span>
          </div>

          <div style={styles.cardsContainer}>
            {shippedList.length === 0 ? (
              <div style={styles.emptyColCard}>
                <span>目前無正在運送中的件</span>
              </div>
            ) : (
              shippedList.map(order => (
                <div 
                  key={order.id} 
                  className="glass-card" 
                  style={{ ...styles.kanbanCard, borderLeft: '3px solid var(--secondary)' }}
                  onClick={() => setSelectedOrderId(order.id)}
                >
                  <div style={styles.cardHeader}>
                    <span style={styles.orderId}>{order.id}</span>
                    <span className="badge badge-primary" style={{ backgroundColor: 'rgba(6, 182, 212, 0.1)', color: 'var(--secondary)' }}>
                      {order.carrier}
                    </span>
                  </div>

                  <div style={styles.cardContent}>
                    <div style={styles.infoRow}>
                      <User size={13} color="var(--text-muted)" />
                      <span style={styles.infoText}>{order.customer.name} (收)</span>
                    </div>
                    <div style={styles.infoRow}>
                      <Truck size={13} color="var(--text-muted)" />
                      <span style={{ ...styles.infoText, fontFamily: 'var(--font-mono)', fontWeight: '700', color: 'var(--secondary)' }}>
                        {order.trackingNumber}
                      </span>
                    </div>
                    <div style={styles.infoRow}>
                      <MapPin size={13} color="var(--text-muted)" />
                      <span style={styles.infoText} title={order.customer.address}>
                        {order.customer.address.slice(0, 16)}...
                      </span>
                    </div>
                  </div>

                  {/* 物流簽收按鈕 */}
                  <div style={styles.cardFooter}>
                    {renderBarcode()}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleQuickDeliver(order.id, order.customer.name);
                      }}
                      className="btn-primary"
                      style={{ ...styles.quickShipBtn, background: 'var(--success)', boxShadow: '0 4px 10px rgba(16, 185, 129, 0.2)' }}
                      title="確認買家已簽收此快遞商品"
                    >
                      <span>確認簽收</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 欄位三：已配達簽收 */}
        <div style={styles.kanbanCol}>
          <div style={{ ...styles.colHeader, borderTopColor: 'var(--success)' }}>
            <div style={styles.colTitleRow}>
              <span style={{ ...styles.statusDot, backgroundColor: 'var(--success)' }} />
              <h3 style={styles.colTitle}>已配達簽收 ({deliveredList.length})</h3>
            </div>
            <span style={styles.colSub}>買家已簽收且交易流程結束</span>
          </div>

          <div style={styles.cardsContainer}>
            {deliveredList.length === 0 ? (
              <div style={styles.emptyColCard}>
                <span>目前無已簽收之歷史件</span>
              </div>
            ) : (
              deliveredList.map(order => (
                <div 
                  key={order.id} 
                  className="glass-card" 
                  style={{ ...styles.kanbanCard, borderLeft: '3px solid var(--success)', opacity: 0.85 }}
                  onClick={() => setSelectedOrderId(order.id)}
                >
                  <div style={styles.cardHeader}>
                    <span style={styles.orderId}>{order.id}</span>
                    <span className="badge badge-success">簽收完畢</span>
                  </div>

                  <div style={styles.cardContent}>
                    <div style={styles.infoRow}>
                      <User size={13} color="var(--text-muted)" />
                      <span style={styles.infoText}>{order.customer.name} (收)</span>
                    </div>
                    <div style={styles.infoRow}>
                      <Truck size={13} color="var(--text-muted)" />
                      <span style={styles.infoText}>{order.carrier} | {order.trackingNumber}</span>
                    </div>
                    <div style={styles.infoRow}>
                      <MapPin size={13} color="var(--text-muted)" />
                      <span style={styles.infoText}>{order.customer.address.slice(0, 16)}...</span>
                    </div>
                  </div>

                  <div style={styles.cardFooter}>
                    {renderBarcode()}
                    <div style={{ color: 'var(--success)', fontSize: '0.72rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '3px' }}>
                      <CheckCircle size={12} />
                      <span>配送已完成</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* 訂單詳情彈窗 */}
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
  statsSummaryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '20px',
  },
  summaryCard: {
    padding: '16px 20px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    background: 'var(--card-bg)',
  },
  summaryTextWrapper: {
    display: 'flex',
    flexDirection: 'column',
  },
  summaryLabel: {
    fontSize: '0.72rem',
    fontWeight: '700',
    color: 'var(--text-secondary)',
    letterSpacing: '0.05em',
  },
  summaryVal: {
    fontSize: '1.25rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    marginTop: '2px',
  },
  kanbanBoard: {
    display: 'flex',
    gap: '20px',
    alignItems: 'flex-start',
    overflowX: 'auto',
    minHeight: '600px',
    paddingBottom: '20px',
    '@media (max-width: 1024px)': {
      flexDirection: 'column',
    }
  },
  kanbanCol: {
    flexGrow: 1,
    flexBasis: '300px',
    background: 'rgba(0,0,0,0.1)',
    borderRadius: '12px',
    border: '1px solid var(--border-color)',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    alignSelf: 'stretch',
  },
  colHeader: {
    borderTop: '4px solid',
    paddingTop: '10px',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  colTitleRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  statusDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
  },
  colTitle: {
    fontSize: '0.88rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  colSub: {
    fontSize: '0.7rem',
    color: 'var(--text-secondary)',
    fontWeight: '500',
    paddingLeft: '16px',
  },
  cardsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    overflowY: 'auto',
    maxHeight: '70vh',
    padding: '2px',
  },
  kanbanCard: {
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    cursor: 'pointer',
    background: 'var(--card-bg)',
    borderLeft: '3px solid var(--warning)',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderId: {
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    fontSize: '0.82rem',
    color: 'var(--text-primary)',
  },
  cardContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  infoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  infoText: {
    fontSize: '0.78rem',
    color: 'var(--text-secondary)',
    fontWeight: '500',
  },
  cardFooter: {
    borderTop: '1px dashed var(--border-color)',
    paddingTop: '12px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  barcodeContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '1px',
  },
  quickShipBtn: {
    padding: '6px 12px',
    borderRadius: '6px',
    fontSize: '0.72rem',
    fontWeight: '700',
    height: '28px',
    gap: '4px',
    boxShadow: '0 4px 10px rgba(99, 102, 241, 0.15)',
  },
  emptyColCard: {
    padding: '30px 16px',
    textAlign: 'center',
    border: '1px dashed var(--border-color)',
    borderRadius: '8px',
    fontSize: '0.78rem',
    color: 'var(--text-secondary)',
    fontWeight: '500',
  }
};
