import React, { useMemo, useState } from 'react';

const orderBook = [
  { sender: 'Atlas Growth', price: '320 USDC', confidence: '0.82', ttl: '18h', notes: 'Premium slot · co-marketing ask' },
  { sender: 'Loop Signals', price: '150 USDC', confidence: '0.63', ttl: '12h', notes: 'Medium tier · referral boost' },
  { sender: 'Edgewave Media', price: '500 USDC', confidence: '0.91', ttl: '24h', notes: 'Podcast invite · VIP exposure' }
];

const baseEvents = [
  { label: 'StakeQueued', description: '0x41df… locked stake in settlement escrow for msgHash 0xab12.' },
  { label: 'QuotePriced', description: 'Inbox agent priced 18h exposure using historical engagement data.' }
];

const heatmapData = [
  {
    tier: 'Atlas Growth',
    deltas: { open: '+6% stake efficiency', click: '+12% stake efficiency', reply: '+18% stake efficiency', ignore: '-9% stake efficiency' }
  },
  {
    tier: 'Loop Signals',
    deltas: { open: '+3% stake efficiency', click: '+8% stake efficiency', reply: '+14% stake efficiency', ignore: '-15% stake efficiency' }
  },
  {
    tier: 'Edgewave Media',
    deltas: { open: '+4% stake efficiency', click: '+10% stake efficiency', reply: '+16% stake efficiency', ignore: '-4% stake efficiency' }
  },
  {
    tier: 'Nova Capital',
    deltas: { open: '+2% stake efficiency', click: '+6% stake efficiency', reply: '+9% stake efficiency', ignore: '-11% stake efficiency' }
  }
];

const engagementModes = [
  {
    id: 'open',
    label: 'Opened',
    tagline: 'Soft engagement — show how partial refunds unlock.',
    gaugeValue: 42,
    caption: 'Partial refund window unlocked',
    thresholds: ['Open → 20% refund ready', 'Click → 60% refund target', 'Reply → 100% refund trigger'],
    narrative:
      'Explain how inbox agents treat an open as signal but still hold most of the stake in escrow. Great moment to bridge into pricing policies.',
    eventLog: [
      { label: 'Opened', description: 'Recipient opened the message — countdown continues.' },
      { label: 'PartialRefundPending', description: 'Settlement contract earmarks 20% for potential refund.' }
    ]
  },
  {
    id: 'click',
    label: 'CTA Clicked',
    tagline: 'High intent signal that drives partial refunds.',
    gaugeValue: 68,
    caption: 'High intent engagement',
    thresholds: ['Click registered → 60% refund initiated', 'Reply → 100% refund trigger', 'Ignore TTL → 0% refund'],
    narrative:
      'Use this to narrate how a verified click shifts the refund curve and accelerates sender reputation gains.',
    eventLog: [
      { label: 'EngagementSubmitted', description: 'Inbox agent posted CLICK proof on-chain.' },
      { label: 'PartialRefund', description: 'Settlement returned 60% of staked funds to the sender wallet.' }
    ]
  },
  {
    id: 'reply',
    label: 'Reply Sent',
    tagline: 'Full refund scenario when you engage deeply.',
    gaugeValue: 92,
    caption: 'Full refund executed',
    thresholds: ['Reply logged → 100% refund complete', 'Replay this with investors for the “win-win” story'],
    narrative:
      'Anchor your pitch here: a reply proves the sender delivered value, so all funds flow back immediately and their pricing drops next time.',
    eventLog: [
      { label: 'ReplySent', description: 'Template reply delivered via inbox automation.' },
      { label: 'FullRefund', description: 'Contract returned the entire stake — proof-of-attention satisfied.' }
    ]
  },
  {
    id: 'ignore',
    label: 'Ignored',
    tagline: 'Show the deterrent effect when you never engage.',
    gaugeValue: 8,
    caption: 'Stake forfeiture risk',
    thresholds: ['No engagement → stake forfeited', 'Indexer shows Forfeit event instantly'],
    narrative:
      'End the story with the deterrent: ignoring drains the stake into your attention pool and downgrades their future quotes.',
    eventLog: [
      { label: 'TTLExpired', description: 'Time-to-live ended without engagement proof.' },
      { label: 'Forfeit', description: 'Escrow routed to recipient reward pool; Envio emits Forfeit event.' }
    ]
  }
];

export default function ConceptTwo() {
  const [activeMode, setActiveMode] = useState(engagementModes[0].id);
  const mode = useMemo(() => engagementModes.find((entry) => entry.id === activeMode) ?? engagementModes[0], [activeMode]);
  const gaugeAngle = Math.round((mode.gaugeValue / 100) * 360);

  const heatmapCells = heatmapData.map((cell) => {
    const delta = cell.deltas[mode.id];
    return {
      tier: cell.tier,
      delta,
      tone: delta.startsWith('-') ? 'negative' : 'positive'
    };
  });

  const timelineEntries = [...baseEvents, ...mode.eventLog];

  return (
    <div>
      <div className="layout-title">
        <h2>Engagement Meter Dashboard</h2>
        <span className="badge">Analytics-first narrative</span>
      </div>
      <div className="layout-grid columns-2">
        <section className="panel">
          <h3>Stake Order Book</h3>
          <p className="panel-subtext">Contrast quotes, TTL, and notes to show how inbox agents price attention.</p>
          <div className="orderbook">
            {orderBook.map((order) => (
              <article key={order.sender} className="order-card">
                <h4>{order.sender}</h4>
                <p className="order-price">{order.price}</p>
                <p className="order-meta">Confidence {order.confidence} · TTL {order.ttl}</p>
                <p className="order-notes">{order.notes}</p>
              </article>
            ))}
          </div>
          <div className="panel surface narrative-panel">
            <h3>Pricing narrative</h3>
            <p className="panel-subtext">
              Start here to explain economic filtering: every quote is a prediction of how much attention this sender will earn.
            </p>
          </div>
        </section>

        <section className="panel dashboard-panel">
          <div>
            <h3>Engagement simulator</h3>
            <p className="panel-subtext">Toggle scenarios to update the meter, event log, and reputation heatmap.</p>
            <div className="engagement-controls" role="tablist">
              {engagementModes.map((engagementMode) => (
                <button
                  key={engagementMode.id}
                  type="button"
                  role="tab"
                  className={engagementMode.id === mode.id ? 'active' : ''}
                  aria-selected={engagementMode.id === mode.id}
                  onClick={() => setActiveMode(engagementMode.id)}
                >
                  <strong>{engagementMode.label}</strong>
                  <span>{engagementMode.tagline}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="meter-stack">
            <div className="engagement-meter">
              <div className="meter-ring" style={{ '--meter-angle': `${gaugeAngle}deg` }}>
                <div className="meter-center">
                  <span className="meter-value">{mode.gaugeValue}%</span>
                  <span className="meter-caption">{mode.caption}</span>
                </div>
              </div>
            </div>
            <ul className="threshold-list">
              {mode.thresholds.map((threshold) => (
                <li key={threshold}>{threshold}</li>
              ))}
            </ul>
            <div className="insight-card">
              <span>Talk track</span>
              <p>{mode.narrative}</p>
            </div>
          </div>

          <div>
            <h3>Reputation heatmap</h3>
            <div className="heatmap">
              {heatmapCells.map((cell) => (
                <div key={cell.tier} className="heatmap-cell" data-tone={cell.tone}>
                  <strong>{cell.tier}</strong>
                  <span className="heatmap-trend">{cell.delta}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3>Event log (Envio feed)</h3>
            <div className="timeline compact">
              {timelineEntries.map((entry) => (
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
