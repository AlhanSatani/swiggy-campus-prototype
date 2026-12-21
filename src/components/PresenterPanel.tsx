import { RefreshCw, RotateCcw, Server, Sparkles } from 'lucide-react';
import { formatCountdown, getPoolParticipantCount } from '../domain/pricing';
import type { DemoScenario, HostelPool, McpReceipt, SimulatedOrder } from '../types/campus';

interface PresenterPanelProps {
  scenario: DemoScenario;
  primaryPool: HostelPool | null;
  activeOrder: SimulatedOrder | null;
  mcpReceipt: McpReceipt | null;
  onSelectScenario: (s: DemoScenario) => void;
  onFillPool: () => void;
  onAdvanceClock: () => void;
  onExpirePool: () => void;
  onAdvanceOrder: () => void;
  onRefreshMcp: (domain: 'food' | 'instamart' | 'dineout' | 'scenes') => void;
  onResetDemo: () => void;
}

export function PresenterPanel({
  scenario,
  primaryPool,
  activeOrder,
  mcpReceipt,
  onSelectScenario,
  onFillPool,
  onAdvanceClock,
  onExpirePool,
  onAdvanceOrder,
  onRefreshMcp,
  onResetDemo,
}: PresenterPanelProps) {
  const poolCount = primaryPool ? getPoolParticipantCount(primaryPool) : 0;
  const target = primaryPool?.targetParticipants ?? 3;

  return (
    <aside className="presenter-panel" aria-label="Competition prototype presenter controls">
      <div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 700, color: '#ff8a4c', marginBottom: 4 }}>
          <Sparkles size={13} aria-hidden="true" />
          PRIVATE COMPETITION PROTOTYPE
        </div>
        <h2 className="presenter-title">Swiggy Campus Mode · Presenter Controls</h2>
        <p className="presenter-sub">
          Controls sit outside the phone frame. All menus, pools, rewards, and orders run on local deterministic fixtures.
        </p>
      </div>

      <div className="presenter-section">
        <span className="presenter-label">Campus Scenario</span>
        <div className="presenter-btn-row" role="group" aria-label="Demo scenario switcher">
          <button
            type="button"
            className="presenter-btn"
            aria-pressed={scenario === 'normal'}
            onClick={() => onSelectScenario('normal')}
          >
            Normal
          </button>
          <button
            type="button"
            className="presenter-btn"
            aria-pressed={scenario === 'fest'}
            onClick={() => onSelectScenario('fest')}
          >
            Fest Mode
          </button>
          <button
            type="button"
            className="presenter-btn"
            aria-pressed={scenario === 'late-night'}
            onClick={() => onSelectScenario('late-night')}
          >
            AfterDark
          </button>
        </div>
      </div>

      <div className="presenter-section">
        <span className="presenter-label">
          Hostel Pool ({poolCount}/{target} · {primaryPool ? formatCountdown(primaryPool.cutoffSecondsRemaining) : '00:00'})
        </span>
        <div className="presenter-btn-grid2">
          <button type="button" className="presenter-btn" onClick={onFillPool}>
            +Peers (Meet 3/3)
          </button>
          <button type="button" className="presenter-btn" onClick={onAdvanceClock}>
            Clock +2m
          </button>
          <button type="button" className="presenter-btn" onClick={onExpirePool}>
            Expire Pool Window
          </button>
          <button
            type="button"
            className="presenter-btn"
            disabled={!activeOrder || activeOrder.status === 'completed'}
            onClick={onAdvanceOrder}
          >
            Move Order Stage
          </button>
        </div>
      </div>

      <div className="presenter-section">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span className="presenter-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Server size={12} aria-hidden="true" />
            Local MCP Fixture Status
          </span>
          <button
            type="button"
            className="presenter-btn"
            style={{ minHeight: 26, padding: '2px 8px', fontSize: 11 }}
            onClick={() => onRefreshMcp('food')}
          >
            <RefreshCw size={11} style={{ marginRight: 4, verticalAlign: 'middle' }} aria-hidden="true" />
            Call MCP
          </button>
        </div>
        <div className="mcp-receipt-box">
          <div>
            <span className="mcp-receipt-dot" aria-hidden="true" />
            <strong>{mcpReceipt ? mcpReceipt.mode : 'Checking local MCP adapter…'}</strong>
          </div>
          <div style={{ marginTop: 4, color: '#9ba1b0' }}>
            Transactions: <strong>{mcpReceipt?.transactions ? 'enabled' : 'disabled (local fixtures)'}</strong>
          </div>
          {mcpReceipt && (
            <>
              <div style={{ marginTop: 3 }}>
                Tool: <code>{mcpReceipt.tool}</code>
                {mcpReceipt.domain ? ` (${mcpReceipt.domain})` : ''}
              </div>
              <div style={{ marginTop: 3 }}>{mcpReceipt.summary}</div>
              <div style={{ marginTop: 3, fontSize: 10.5, color: '#8a91a2' }}>
                Source: {mcpReceipt.source}
              </div>
            </>
          )}
        </div>
        <div className="presenter-btn-grid2">
          <button type="button" className="presenter-btn" onClick={() => onRefreshMcp('instamart')}>
            Query Instamart
          </button>
          <button type="button" className="presenter-btn" onClick={() => onRefreshMcp('dineout')}>
            Query Dineout
          </button>
        </div>
      </div>

      <div className="presenter-section">
        <button type="button" className="presenter-btn danger" onClick={onResetDemo} style={{ width: '100%' }}>
          <RotateCcw size={13} style={{ marginRight: 6, verticalAlign: 'middle' }} aria-hidden="true" />
          Reset deterministic demo state
        </button>
      </div>
    </aside>
  );
}
