import React from 'react';

const orderBook = [
  { sender: 'Atlas Growth', price: '320 USDC', confidence: '0.82', ttl: '18h' },
  { sender: 'Loop Signals', price: '150 USDC', confidence: '0.63', ttl: '12h' },
  { sender: 'Edgewave Media', price: '500 USDC', confidence: '0.91', ttl: '24h' }
];

const eventLog = [
  { label: 'Staked', description: '0x41df… staked 320 USDC for msgHash 0xab12.' },
  { label: 'EngagementSubmitted', description: 'InboxAgent → engagementType: CLICK.' },
  { label: 'PartialRefund', description: 'SettlementContract refunded 45% back to 0x41df…' },
  { label: 'ReputationUpdated', description: 'Inbox agent increased sender trust tier to Silver.' }
];

const heatmapCells = [
  { tier: 'Atlas Growth', delta: '+8% stake efficiency' },
  { tier: 'Loop Signals', delta: '-12% stake efficiency' },
  { tier: 'Edgewave Media', delta: '+3% stake efficiency' },
  { tier: 'Nova Capital', delta: '+15% stake efficiency' }
];

export default function ConceptTwo() {
  return (
    <div>
      <div className="layout-title">
        <h2>Engagement Meter Dashboard</h2>
        <span className="badge">Analytics-first narrative</span>
      </div>
      <div className="layout-grid columns-2">
        <section className="panel">
          <h3>Stake Order Book</h3>
          <div className="orderbook">
            {orderBook.map((order) => (
              <div key={order.sender} className="order-card">
                <h4>{order.sender}</h4>
                <p style={{ margin: '0 0 0.2rem', color: '#42536b' }}>Quoted Price · {order.price}</p>
                <p style={{ margin: '0 0 0.2rem', color: '#5c6f90', fontSize: '0.85rem' }}>
                  Confidence {order.confidence} · TTL {order.ttl}
                </p>
                <p style={{ margin: 0, fontSize: '0.8rem', color: '#6f83a5' }}>
                  Auto-adjusted after last settlement via inbox agent policy.
                </p>
              </div>
            ))}
          </div>
          <div className="panel" style={{ marginTop: '1.5rem', background: '#fff' }}>
            <h3>Pricing Narrative</h3>
            <p style={{ margin: 0, color: '#4a5d80' }}>
              “We price attention like an exchange desk. Engagement is the market signal.” Use this line when switching from
              technical explainer to pitch mode.
            </p>
          </div>
        </section>

        <section className="panel" style={{ gap: '1.5rem' }}>
          <div className="engagement-meter">
            <span>68%</span>
            <p style={{ margin: 0 }}>Current Engagement Index</p>
            <p style={{ margin: 0, fontSize: '0.85rem' }}>Hover to reveal refund thresholds</p>
          </div>
          <div>
            <h3>Reputation Heatmap</h3>
            <div className="heatmap">
              {heatmapCells.map((cell) => (
                <div key={cell.tier} className="heatmap-cell">
                  <strong>{cell.tier}</strong>
                  <p style={{ margin: '0.25rem 0 0', fontSize: '0.85rem' }}>{cell.delta}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3>Event Log (Envio Feed)</h3>
            <div className="timeline">
              {eventLog.map((entry) => (
                <div key={entry.label} className="timeline-entry">
                  <div>
                    <strong>{entry.label}</strong>
                    <p>{entry.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
