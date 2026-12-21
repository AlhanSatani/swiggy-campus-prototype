import { ArrowLeft, Award, Check, ChevronRight, Clock, MapPin, PackageCheck, Store, Users } from 'lucide-react';
import { formatRupees, REWARD_POINTS_PER_ORDER } from '../domain/pricing';
import type { OrderStatus, SimulatedOrder } from '../types/campus';

interface OrderTrackingViewProps {
  order: SimulatedOrder;
  onAdvanceStatus: (orderId: string) => void;
  onBackToCampus: () => void;
}

const STEPS: Array<{ status: OrderStatus; label: string; detail: string }> = [
  { status: 'placed', label: 'Order placed', detail: 'Confirmed by campus kitchen' },
  { status: 'preparing', label: 'Preparing fresh', detail: 'Kitchen is packing your student order' },
  { status: 'ready', label: 'Ready for handoff', detail: 'Show short code at pickup or hostel gate' },
  { status: 'completed', label: 'Collected & completed', detail: `+${REWARD_POINTS_PER_ORDER} Campus Rewards pts credited` },
];

export function OrderTrackingView({ order, onAdvanceStatus, onBackToCampus }: OrderTrackingViewProps) {
  const activeIdx = STEPS.findIndex(s => s.status === order.status);

  return (
    <div style={{ paddingBottom: 40 }}>
      <header className="page-top-bar">
        <button type="button" className="icon-circle-btn" onClick={onBackToCampus} aria-label="Back to Campus">
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 style={{ margin: 0, fontSize: 16.5, fontWeight: 800 }}>Order {order.id}</h1>
          <div style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>Live order tracking</div>
        </div>
      </header>

      {/* Hero Status Card */}
      <section
        className="grouped-card"
        style={{
          background: order.status === 'completed' ? 'var(--rating-mint-bg)' : '#1b1e24',
          color: order.status === 'completed' ? 'var(--ink-primary)' : '#ffffff',
          borderColor: order.status === 'completed' ? '#9de0bd' : '#1b1e24',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <div>
            <div style={{ fontSize: 11.5, fontWeight: 700, opacity: 0.84 }}>
              {order.fulfillment === 'pickup'
                ? 'Skip-Queue Pickup'
                : order.fulfillment === 'pool'
                  ? 'Hostel Pool'
                  : 'Campus Gate Drop'}
            </div>
            <h2 style={{ margin: '4px 0 2px', fontSize: 19, fontWeight: 800 }}>
              {STEPS[activeIdx]?.label ?? 'Order placed'}
            </h2>
            <div style={{ fontSize: 12.5, opacity: 0.88 }}>{STEPS[activeIdx]?.detail}</div>
          </div>
          {order.status === 'completed' ? (
            <PackageCheck size={34} color="#127A4A" aria-hidden="true" />
          ) : (
            <Clock size={30} color="#FFE135" aria-hidden="true" />
          )}
        </div>

        {/* Short Collection / Handoff Code */}
        {order.pickupCode && (
          <div
            style={{
              marginTop: 14,
              padding: '10px 14px',
              borderRadius: 12,
              background: order.status === 'completed' ? '#ffffff' : 'rgba(255,255,255,0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div style={{ flexShrink: 0 }}>
              <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.78 }}>Collection code</div>
              <div className="tabular" style={{ fontFamily: 'var(--font-display)', fontSize: 21, fontWeight: 800, letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>
                {order.pickupCode}
              </div>
            </div>
            <div style={{ textAlign: 'right', fontSize: 12, minWidth: 0 }}>
              <div style={{ fontWeight: 700 }}>{order.fulfillment === 'pickup' ? 'Show at counter' : 'Show at gate'}</div>
              <div style={{ opacity: 0.8, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {order.pickupSlot ?? order.destinationLabel.replace(/^Hostel [A-Z]\s*·\s*/i, '')}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* One-time Reward Credit Notice */}
      {order.status === 'completed' && order.rewardsCredited && (
        <div className="savings-banner" role="status">
          <Award size={18} aria-hidden="true" />
          <span>+{REWARD_POINTS_PER_ORDER} Campus Rewards points added to your balance</span>
        </div>
      )}

      {/* Lifecycle Stepper (C-16 fixed: clean Check icon + vertical connector track!) */}
      <section className="grouped-card" aria-label="Order progress steps">
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 10,
              top: 14,
              bottom: 14,
              width: 2,
              background: order.status === 'completed' ? 'var(--action-green)' : '#e4e7ec',
            }}
          />
          {STEPS.map((step, idx) => {
            const done = idx <= activeIdx;
            return (
              <div key={step.status} style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'flex-start', gap: 11 }}>
                <span
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 999,
                    background: done ? 'var(--action-green)' : '#ffffff',
                    border: done ? '2px solid var(--action-green)' : '2px solid #d4d8e0',
                    color: done ? '#ffffff' : 'var(--ink-muted)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 11,
                    fontWeight: 800,
                    flexShrink: 0,
                    marginTop: 1,
                  }}
                >
                  {done ? <Check size={13} strokeWidth={3} aria-hidden="true" /> : idx + 1}
                </span>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: done ? 700 : 600, color: done ? '#16181d' : '#686b78' }}>
                    {step.label}
                  </div>
                  <div style={{ fontSize: 12, color: '#686b78' }}>{step.detail}</div>
                </div>
              </div>
            );
          })}
        </div>

        {order.status !== 'completed' && (
          <button
            type="button"
            className="primary-cta-btn orange"
            style={{ width: '100%', marginTop: 14 }}
            onClick={() => onAdvanceStatus(order.id)}
          >
            <span>Move to next stage</span>
            <ChevronRight size={17} aria-hidden="true" />
          </button>
        )}
      </section>

      {/* Receipt & Destination Summary */}
      <section className="grouped-card" aria-label="Order receipt">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          {order.fulfillment === 'pickup' ? (
            <Store size={16} color="#127A4A" aria-hidden="true" />
          ) : order.fulfillment === 'pool' ? (
            <Users size={16} color="#C93E00" aria-hidden="true" />
          ) : (
            <MapPin size={16} color="#C93E00" aria-hidden="true" />
          )}
          <div>
            <div style={{ fontSize: 14, fontWeight: 800 }}>{order.vendorName}</div>
            <div style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>{order.destinationLabel}</div>
          </div>
        </div>

        {order.items.map(item => {
          const parenIdx = item.name.indexOf(' (');
          const dishTitle = parenIdx > 0 ? item.name.slice(0, parenIdx) : item.name;
          const customNote = parenIdx > 0 ? item.name.slice(parenIdx + 2, -1) : null;
          return (
            <div key={item.name} className="bill-row" style={{ alignItems: 'flex-start' }}>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontWeight: 700, color: '#16181d' }}>
                  {item.quantity} × {dishTitle}
                </div>
                {customNote && <div style={{ fontSize: 11.5, color: '#686b78', marginTop: 1 }}>{customNote}</div>}
              </div>
              <span className="tabular" style={{ fontWeight: 700, color: '#16181d', flexShrink: 0 }}>
                {formatRupees(item.unitPaise * item.quantity)}
              </span>
            </div>
          );
        })}
        <div className="bill-row">
          <span>Delivery fee</span>
          <span className="tabular" style={{ color: order.deliveryFeePaise === 0 ? 'var(--rating-mint-text)' : undefined, fontWeight: 700 }}>
            {order.deliveryFeePaise === 0 ? 'FREE' : formatRupees(order.deliveryFeePaise)}
          </span>
        </div>
        {order.poolBonusDiscountPaise && order.poolBonusDiscountPaise > 0 ? (
          <div className="bill-row" style={{ color: 'var(--rating-mint-text)', fontWeight: 700 }}>
            <span>Hostel Pool extra discount (3/3)</span>
            <span className="tabular">−{formatRupees(order.poolBonusDiscountPaise)}</span>
          </div>
        ) : null}
        <div className="bill-row">
          <span>Platform &amp; packaging</span>
          <span className="tabular">{formatRupees(order.platformFeePaise)}</span>
        </div>
        {order.rewardDiscountPaise > 0 && (
          <div className="bill-row" style={{ color: 'var(--rating-mint-text)', fontWeight: 700 }}>
            <span>Campus Rewards redeemed</span>
            <span className="tabular">−{formatRupees(order.rewardDiscountPaise)}</span>
          </div>
        )}
        <div className="bill-row total">
          <span>Grand Total</span>
          <span className="tabular">{formatRupees(order.totalPaise)}</span>
        </div>

        {order.splitSummary && (
          <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px dashed var(--border-control)' }}>
            <div style={{ fontSize: 12, fontWeight: 800, marginBottom: 6 }}>Split Bill shares</div>
            {order.splitSummary.participants.map(p => (
              <div key={p.name} className="bill-row" style={{ padding: '2px 0' }}>
                <span>{p.name}</span>
                <span className="tabular">
                  {formatRupees(p.sharePaise)} · {p.paid ? 'Accepted' : 'Pending'}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <div style={{ padding: '14px 14px 0' }}>
        <button type="button" className="secondary-cta-btn" style={{ width: '100%' }} onClick={onBackToCampus}>
          Back to Campus Home
        </button>
      </div>
    </div>
  );
}
