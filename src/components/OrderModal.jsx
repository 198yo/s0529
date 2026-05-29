import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  X, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  CreditCard, 
  Truck, 
  Calendar,
  AlertTriangle,
  ClipboardList,
  Check
} from 'lucide-react';

export const OrderModal = ({ orderId, onClose }) => {
  const { 
    orders, 
    updatePaymentStatus, 
    updateShipmentStatus, 
    cancelOrder 
  } = useDashboard();

  // 尋找當前訂單
  const order = orders.find(o => o.id === orderId);

  if (!order) return null;

  // 物流編輯局部狀態
  const [carrier, setCarrier] = useState(order.carrier || '黑貓宅急便');
  const [trackingNumber, setTrackingNumber] = useState(order.trackingNumber || '');

  // 1. 物流時間軸進度判斷
  const getTimelineSteps = () => {
    const isPaid = order.paymentStatus === 'paid';
    const isRefunded = order.paymentStatus === 'refunded';
    const s = order.shipmentStatus;

    return [
      { key: 'placed', title: '訂單已下單', time: new Date(order.createdAt).toLocaleString('zh-TW', { hour12: false }), done: true },
      { key: 'paid', title: isRefunded ? '訂單已辦退款' : '買家付款完成', time: isPaid ? '金流核帳完成' : '等待金流核帳...', done: isPaid || isRefunded, current: !isPaid && s !== 'cancelled' },
      { key: 'processing', title: '商品倉庫配貨中', time: (s === 'processing' || s === 'shipped' || s === 'delivered') ? '配貨完成' : '排單配貨中...', done: s === 'processing' || s === 'shipped' || s === 'delivered', current: s === 'processing' },
      { key: 'shipped', title: '物流中心已攬件', time: (s === 'shipped' || s === 'delivered') ? `已發貨【${order.carrier || carrier}】` : '等待發貨中...', done: s === 'shipped' || s === 'delivered', current: s === 'shipped' },
      { key: 'delivered', title: '貨件配達簽收', time: s === 'delivered' ? '已送達買家' : '配送中...', done: s === 'delivered', current: s === 'delivered' }
    ];
  };

  const steps = getTimelineSteps();

  // 2. 出貨提交
  const handleShip = (e) => {
    e.preventDefault();
    if (!trackingNumber.trim()) {
      // 點擊出貨但無單號，產生隨機單號
      const randomNo = (carrier === '順豐速運' ? 'SF' : 'TC') + Math.floor(100000000 + Math.random() * 900000000);
      updateShipmentStatus(order.id, 'shipped', randomNo, carrier);
    } else {
      updateShipmentStatus(order.id, 'shipped', trackingNumber, carrier);
    }
  };

  // 3. 物流送達簽收
  const handleMarkDelivered = () => {
    updateShipmentStatus(order.id, 'delivered');
  };

  // 4. 變更付款
  const handleTogglePayment = () => {
    if (order.paymentStatus === 'unpaid') {
      updatePaymentStatus(order.id, 'paid');
    } else if (order.paymentStatus === 'paid') {
      updatePaymentStatus(order.id, 'refunded');
    } else {
      updatePaymentStatus(order.id, 'paid');
    }
  };

  return (
    <div style={styles.modalOverlay} onClick={onClose}>
      <div style={styles.modalContent} className="glass-card animate-slide-up" onClick={(e) => e.stopPropagation()}>
        
        {/* 頂部 Header */}
        <div style={styles.modalHeader}>
          <div style={styles.headerTitleRow}>
            <ClipboardList size={20} color="var(--primary)" />
            <h3 style={styles.modalTitle}>訂單詳情：{order.id}</h3>
            {order.shipmentStatus === 'cancelled' && (
              <span className="badge badge-danger">已取消</span>
            )}
          </div>
          <button onClick={onClose} style={styles.closeBtn}>
            <X size={18} />
          </button>
        </div>

        {/* 核心內容區 (多欄排版) */}
        <div style={styles.modalBody}>
          
          {/* 左欄：明細與物流進度 */}
          <div style={styles.leftCol}>
            
            {/* 購買商品明細 */}
            <div style={styles.sectionCard}>
              <h4 style={styles.sectionTitle}>商品清單 ({order.items.length})</h4>
              <div style={styles.itemsList}>
                {order.items.map((item, idx) => (
                  <div key={idx} style={styles.itemRow}>
                    <img src={item.image} alt={item.name} style={styles.itemImg} />
                    <div style={styles.itemMeta}>
                      <span style={styles.itemName}>{item.name}</span>
                      <span style={styles.itemCategory}>{item.category} | 單價 NT$ {item.price.toLocaleString()}</span>
                    </div>
                    <div style={styles.itemQuantity}>x {item.quantity}</div>
                    <div style={styles.itemPrice}>NT$ {(item.price * item.quantity).toLocaleString()}</div>
                  </div>
                ))}
              </div>

              {/* 結算金額 */}
              <div style={styles.summaryBox}>
                <div style={styles.summaryRow}>
                  <span>小計</span>
                  <span>NT$ {order.totalAmount.toLocaleString()}</span>
                </div>
                <div style={styles.summaryRow}>
                  <span>運費</span>
                  <span style={{ color: 'var(--success)', fontWeight: '600' }}>免運費</span>
                </div>
                <div style={{ ...styles.summaryRow, ...styles.summaryTotal }}>
                  <span>總金額</span>
                  <span style={styles.totalVal}>NT$ {order.totalAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* 精緻物流時間軸 */}
            <div style={styles.sectionCard}>
              <h4 style={styles.sectionTitle}>物流履歷與即時追蹤</h4>
              <div style={styles.timeline}>
                {order.shipmentStatus === 'cancelled' ? (
                  <div style={styles.cancelledTimeline}>
                    <AlertTriangle size={24} color="var(--danger)" />
                    <div>
                      <div style={{ fontWeight: '700', color: 'var(--danger)', fontSize: '0.85rem' }}>此訂單已被安全取消</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '2px' }}>所有的配送與付款流程均已終止，若有已收付款項將自動原路退款。</div>
                    </div>
                  </div>
                ) : (
                  steps.map((step, idx) => (
                    <div key={idx} style={styles.timelineNode}>
                      {/* 線條 */}
                      {idx < steps.length - 1 && (
                        <div 
                          style={{
                            ...styles.timelineLine,
                            background: step.done && steps[idx+1].done ? 'var(--success)' : 'var(--border-color)'
                          }} 
                        />
                      )}
                      
                      {/* 圖標/圓點 */}
                      <div 
                        style={{
                          ...styles.nodeDot,
                          backgroundColor: step.done ? 'var(--success-glow)' : 'var(--bg-tertiary)',
                          borderColor: step.done ? 'var(--success)' : 'var(--border-color)',
                          boxShadow: step.current ? '0 0 10px var(--success)' : 'none',
                        }}
                      >
                        {step.done && <Check size={10} color="var(--success)" />}
                      </div>

                      {/* 文字 */}
                      <div style={styles.nodeTextWrapper}>
                        <div style={{
                          ...styles.nodeTitle,
                          color: step.done ? 'var(--text-primary)' : 'var(--text-muted)',
                          fontWeight: step.current || step.done ? '700' : '500'
                        }}>
                          {step.title}
                        </div>
                        <div style={styles.nodeTime}>{step.time}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* 右欄：顧客資訊與控制面板 */}
          <div style={styles.rightCol}>
            
            {/* 顧客資料 */}
            <div style={styles.sectionCard}>
              <h4 style={styles.sectionTitle}>顧客配送資料</h4>
              <div style={styles.customerGrid}>
                <div style={styles.infoField}>
                  <User size={14} color="var(--text-muted)" />
                  <div style={styles.infoContent}>
                    <span style={styles.infoLabel}>顧客姓名</span>
                    <span style={styles.infoValue}>{order.customer.name}</span>
                  </div>
                </div>
                <div style={styles.infoField}>
                  <Phone size={14} color="var(--text-muted)" />
                  <div style={styles.infoContent}>
                    <span style={styles.infoLabel}>聯絡電話</span>
                    <span style={styles.infoValue}>{order.customer.phone}</span>
                  </div>
                </div>
                <div style={styles.infoField}>
                  <Mail size={14} color="var(--text-muted)" />
                  <div style={styles.infoContent}>
                    <span style={styles.infoLabel}>電子郵件</span>
                    <span style={styles.infoValue}>{order.customer.email}</span>
                  </div>
                </div>
                <div style={styles.infoField}>
                  <MapPin size={14} color="var(--text-muted)" />
                  <div style={styles.infoContent}>
                    <span style={styles.infoLabel}>配送地址</span>
                    <span style={styles.infoValue}>{order.customer.address}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 控制面板 */}
            <div style={styles.sectionCard}>
              <h4 style={styles.sectionTitle}>出貨與金流中控面板</h4>
              
              <div style={styles.controlSection}>
                {/* 金流狀態變更 */}
                <div style={styles.controlRow}>
                  <div style={styles.statusDisplay}>
                    <CreditCard size={16} color="var(--text-secondary)" />
                    <span style={{ fontSize: '0.82rem', fontWeight: '600' }}>付款狀態：</span>
                    {order.paymentStatus === 'paid' ? (
                      <span className="badge badge-success">已付款</span>
                    ) : order.paymentStatus === 'refunded' ? (
                      <span className="badge badge-danger">已退款</span>
                    ) : (
                      <span className="badge badge-warning">未付款</span>
                    )}
                  </div>
                  {order.shipmentStatus !== 'cancelled' && (
                    <button onClick={handleTogglePayment} style={styles.actionLink}>
                      {order.paymentStatus === 'unpaid' ? '確認已收款' : '辦理退款'}
                    </button>
                  )}
                </div>

                {/* 物流狀態與編輯 */}
                <div style={styles.controlRow}>
                  <div style={styles.statusDisplay}>
                    <Truck size={16} color="var(--text-secondary)" />
                    <span style={{ fontSize: '0.82rem', fontWeight: '600' }}>出貨狀態：</span>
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
                  </div>
                </div>

                {/* 出貨表單與快捷操作 */}
                {order.shipmentStatus !== 'cancelled' && (
                  <div style={styles.shippingFormWrapper}>
                    {(order.shipmentStatus === 'pending' || order.shipmentStatus === 'processing') ? (
                      <form onSubmit={handleShip} style={styles.shipForm}>
                        <div style={styles.formGroup}>
                          <label style={styles.label}>指定快遞商</label>
                          <select 
                            value={carrier} 
                            onChange={(e) => setCarrier(e.target.value)}
                            style={styles.select}
                          >
                            <option value="黑貓宅急便">黑貓宅急便</option>
                            <option value="順豐速運">順豐速運</option>
                            <option value="大榮貨運">大榮貨運</option>
                          </select>
                        </div>
                        <div style={styles.formGroup}>
                          <label style={styles.label}>快遞追蹤單號 (留空則自動隨機配單)</label>
                          <input 
                            type="text" 
                            value={trackingNumber} 
                            onChange={(e) => setTrackingNumber(e.target.value)}
                            placeholder="請輸入宅配單號..."
                            style={styles.input}
                          />
                        </div>
                        <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                          確認出貨（指派快遞）
                        </button>
                      </form>
                    ) : order.shipmentStatus === 'shipped' ? (
                      <div style={styles.shippedTrackBox}>
                        <div style={styles.trackInfoText}>
                          <span>【{order.carrier}】物流單號：</span>
                          <span style={styles.trackNo}>{order.trackingNumber}</span>
                        </div>
                        <button onClick={handleMarkDelivered} className="btn-primary" style={{ width: '100%', justifyContent: 'center', background: 'var(--success)' }}>
                          確認貨件已送達簽收
                        </button>
                      </div>
                    ) : (
                      <div style={styles.deliveredMsg}>
                        <Check size={16} />
                        <span>商品已順利送達，流程已完美結束。</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* 終止或取消操作 */}
              {order.shipmentStatus !== 'cancelled' && order.shipmentStatus !== 'delivered' && (
                <div style={styles.dangerZone}>
                  <button onClick={() => cancelOrder(order.id)} style={styles.cancelBtn}>
                    <AlertTriangle size={14} />
                    <span>取消此筆交易 (整單取消)</span>
                  </button>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

const styles = {
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    background: 'rgba(5, 8, 16, 0.65)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
    padding: '20px',
  },
  modalContent: {
    width: '920px',
    maxWidth: '100%',
    maxHeight: '90vh',
    background: 'var(--bg-secondary)',
    borderRadius: '16px',
    border: '1px solid var(--card-border)',
    boxShadow: 'var(--shadow-glass)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  modalHeader: {
    padding: '16px 24px',
    borderBottom: '1px solid var(--border-color)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: 'rgba(0, 0, 0, 0.15)',
  },
  headerTitleRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  modalTitle: {
    fontSize: '1rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: 'var(--text-secondary)',
    padding: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '4px',
    ':hover': {
      background: 'rgba(255,255,255,0.05)',
      color: 'var(--text-primary)',
    }
  },
  modalBody: {
    padding: '24px',
    overflowY: 'auto',
    display: 'flex',
    gap: '24px',
    '@media (max-width: 768px)': {
      flexDirection: 'column',
    }
  },
  leftCol: {
    flexGrow: 2,
    flexBasis: '400px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  rightCol: {
    flexGrow: 1,
    flexBasis: '300px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  sectionCard: {
    background: 'var(--bg-primary)',
    border: '1px solid var(--border-color)',
    borderRadius: '12px',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  sectionTitle: {
    fontSize: '0.85rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    borderLeft: '3px solid var(--primary)',
    paddingLeft: '8px',
  },
  itemsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  itemRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    paddingBottom: '12px',
    borderBottom: '1px solid var(--border-color)',
  },
  itemImg: {
    width: '42px',
    height: '42px',
    borderRadius: '6px',
    objectFit: 'cover',
    border: '1px solid var(--border-color)',
  },
  itemMeta: {
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
  },
  itemName: {
    fontSize: '0.82rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  itemCategory: {
    fontSize: '0.72rem',
    color: 'var(--text-secondary)',
    marginTop: '2px',
  },
  itemQuantity: {
    fontSize: '0.82rem',
    fontWeight: '600',
    color: 'var(--text-secondary)',
  },
  itemPrice: {
    fontSize: '0.85rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    minWidth: '70px',
    textAlign: 'right',
  },
  summaryBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    background: 'rgba(0, 0, 0, 0.1)',
    padding: '12px',
    borderRadius: '8px',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
  },
  summaryTotal: {
    borderTop: '1px solid var(--border-color)',
    paddingTop: '8px',
    marginTop: '4px',
    color: 'var(--text-primary)',
    fontWeight: '700',
  },
  totalVal: {
    fontSize: '1rem',
    color: 'var(--primary)',
  },
  customerGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  infoField: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
  },
  infoContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  infoLabel: {
    fontSize: '0.68rem',
    color: 'var(--text-muted)',
    fontWeight: '600',
  },
  infoValue: {
    fontSize: '0.82rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
    lineHeight: '1.4',
  },
  controlSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  controlRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: '10px',
    borderBottom: '1px solid var(--border-color)',
  },
  statusDisplay: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  actionLink: {
    background: 'none',
    border: 'none',
    color: 'var(--primary)',
    fontSize: '0.78rem',
    fontWeight: '600',
    cursor: 'pointer',
    ':hover': {
      textDecoration: 'underline',
    }
  },
  shippingFormWrapper: {
    marginTop: '4px',
  },
  shipForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  label: {
    fontSize: '0.72rem',
    fontWeight: '700',
    color: 'var(--text-secondary)',
  },
  select: {
    background: 'var(--input-bg)',
    border: '1px solid var(--border-color)',
    borderRadius: '6px',
    padding: '8px 12px',
    color: 'var(--text-primary)',
    fontSize: '0.82rem',
    outline: 'none',
  },
  input: {
    background: 'var(--input-bg)',
    border: '1px solid var(--border-color)',
    borderRadius: '6px',
    padding: '8px 12px',
    color: 'var(--text-primary)',
    fontSize: '0.82rem',
    outline: 'none',
  },
  shippedTrackBox: {
    background: 'rgba(6, 182, 212, 0.05)',
    border: '1px solid rgba(6, 182, 212, 0.2)',
    padding: '12px',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  trackInfoText: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
  },
  trackNo: {
    fontWeight: '700',
    color: 'var(--secondary)',
    fontFamily: 'var(--font-mono)',
  },
  deliveredMsg: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: 'var(--success)',
    background: 'var(--success-glow)',
    padding: '10px 14px',
    borderRadius: '8px',
    fontSize: '0.8rem',
    fontWeight: '600',
  },
  dangerZone: {
    borderTop: '1px solid var(--border-color)',
    paddingTop: '14px',
    display: 'flex',
    justifyContent: 'center',
  },
  cancelBtn: {
    background: 'none',
    border: '1px solid rgba(239, 68, 68, 0.2)',
    backgroundColor: 'var(--danger-glow)',
    color: 'var(--danger)',
    padding: '8px 14px',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.78rem',
    fontWeight: '600',
    width: '100%',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
    ':hover': {
      backgroundColor: 'var(--danger)',
      color: '#ffffff',
    }
  },
  timeline: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    paddingLeft: '10px',
  },
  cancelledTimeline: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    background: 'rgba(239, 68, 68, 0.05)',
    border: '1px solid rgba(239, 68, 68, 0.1)',
    padding: '14px',
    borderRadius: '8px',
  },
  timelineNode: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '14px',
    position: 'relative',
  },
  timelineLine: {
    position: 'absolute',
    left: '8px',
    top: '16px',
    bottom: '-16px',
    width: '2px',
    zIndex: 1,
  },
  nodeDot: {
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    border: '2px solid',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    flexShrink: 0,
    background: 'var(--bg-primary)',
    transition: 'all 0.3s ease',
  },
  nodeTextWrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  nodeTitle: {
    fontSize: '0.82rem',
  },
  nodeTime: {
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
  }
};
