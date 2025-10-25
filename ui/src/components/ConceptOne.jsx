import React from 'react';

const conversations = [
  {
    subject: 'Partnership: Launching AI Co-Lab',
    stake: '320 USDC',
    expiresIn: '2h 14m',
    sender: 'Atlas Growth',
    status: 'Awaiting engagement'
  },
  {
    subject: 'Referral boost for early adopters',
    stake: '150 USDC',
    expiresIn: '6h 02m',
    sender: 'Loop Signals',
    status: 'Opened • soft engagement'
  },
  {
    subject: 'Podcast invite: Proof-of-Attention Spotlight',
    stake: '500 USDC',
    expiresIn: '1d 3h',
    sender: 'Edgewave Media',
    status: 'High engagement – reply triggered refund'
  }
];

const timeline = [
  {
    label: 'Staked',
    description: 'Atlas Growth locked 320 USDC into escrow to guarantee delivery.'
  },
  {
    label: 'Opened',
    description: 'User opened message after inbox agent priced at mid-tier engagement.'
  },
  {
    label: 'PartialRefund',
    description: 'Inbox agent submitted soft engagement → 45% returned to sender.'
  },
  {
    label: 'SettlementComplete',
    description: 'TTL expired, remaining stake routed to recipient attention pool.'
  }
];

export default function ConceptOne() {
  return (
    <div>
      <div className="layout-title">
        <h2>Stake-to-Speak Inbox Console</h2>
        <span className="badge">Live proof-of-attention feed</span>
      </div>
      <div className="layout-grid columns-3">
        <aside className="panel">
          <h3>Staked Conversations</h3>
          <div className="message-list">
            {conversations.map((conversation) => (
              <article key={conversation.subject} className="message-card">
                <strong>{conversation.subject}</strong>
                <div className="message-meta">
                  <span className="badge">Stake {conversation.stake}</span>
                  <span>TTL {conversation.expiresIn}</span>
                </div>
                <div className="message-meta">
                  <span>Sender · {conversation.sender}</span>
                </div>
                <p style={{ margin: 0, color: '#4c5d7b', fontSize: '0.85rem' }}>{conversation.status}</p>
              </article>
            ))}
          </div>
        </aside>

        <main className="panel" style={{ minHeight: '100%' }}>
          <h3>Message Detail &amp; Engagement Actions</h3>
          <p style={{ margin: 0, color: '#42536b' }}>
            When a sender stakes to reach your inbox, the inbox agent prices the attention window. Use the quick actions below
            to simulate the engagement outcome and watch the escrow status update in real time.
          </p>
          <div className="button-group">
            <button>Open Message</button>
            <button>Click Call-to-Action</button>
            <button>Reply with Template</button>
            <button className="secondary">Mark as Ignored</button>
          </div>
          <div className="panel" style={{ background: '#fff' }}>
            <h3>Escrow Snapshot</h3>
            <p style={{ margin: 0, color: '#4a5d80' }}>Current stake: 320 USDC · Exposure: 18 hours</p>
            <p style={{ margin: 0, color: '#7385a4', fontSize: '0.85rem' }}>
              Inbox agent confidence score: 0.82 · dynamic price curve trending upward after last refund.
            </p>
          </div>
        </main>

        <aside className="panel">
          <h3>Settlement Timeline</h3>
          <div className="timeline">
            {timeline.map((entry) => (
              <div key={entry.label} className="timeline-entry">
                <div>
                  <strong>{entry.label}</strong>
                  <p>{entry.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="panel" style={{ background: '#fff' }}>
            <h3>Demo Hook</h3>
            <p style={{ margin: 0, color: '#415170' }}>
              Lead with: “Senders must put their money where their mouth is. If I open this now, watch the refund trigger.”
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
