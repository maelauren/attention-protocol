import React from 'react';

const steps = [
  {
    title: 'Quote',
    description: 'Sender agent pings inbox agent for current attention price based on engagement history.',
    action: 'Demo move: Click “Request Quote” and mention the pricing curve reacts to past refunds.'
  },
  {
    title: 'Stake & Send',
    description: 'Sender stakes tokens into the settlement contract, locking funds against the message hash.',
    action: 'Demo move: Drag tokens into escrow slot; highlight on-chain event emission.'
  },
  {
    title: 'Engagement',
    description: 'Recipient opens, clicks, or replies. Inbox agent submits engagement proof.',
    action: 'Demo move: Toggle engagement outcome buttons to show refund tiers lighting up.'
  },
  {
    title: 'Settle',
    description: 'Contract validates proof and routes stake: refund, partial, or forfeit based on engagement.',
    action: 'Demo move: Flip card to reveal where the escrow flows under each scenario.'
  },
  {
    title: 'Reputation',
    description: 'Agents update reputation models and future pricing for this sender-recipient pair.',
    action: 'Demo move: Show sparkline of pricing history trending up after positive outcomes.'
  }
];

export default function ConceptThree() {
  return (
    <div>
      <div className="layout-title">
        <h2>Narrative Walkthrough Carousel</h2>
        <span className="badge">Guided storytelling mode</span>
      </div>
      <div className="carousel">
        {steps.map((step) => (
          <div key={step.title} className="carousel-step">
            <h4>{step.title}</h4>
            <p>{step.description}</p>
            <div className="step-action">{step.action}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '1.5rem', display: 'grid', gap: '1.5rem', gridTemplateColumns: '2fr 1fr' }}>
        <div className="panel" style={{ background: '#fff' }}>
          <h3>Interactive Widgets</h3>
          <p style={{ margin: 0, color: '#4a5d80' }}>
            Layer this walkthrough on top of your existing dummy inbox actions. Each slide wires the same buttons (“Open”,
            “Click”, “Reply”) but frames the story for investors or judges who need the economic intuition quickly.
          </p>
          <p style={{ margin: '1rem 0 0', color: '#5b6d8d', fontSize: '0.9rem' }}>
            Optional add-on: embed the Envio dashboard iframe or screenshot in the Settle slide to prove the on-chain loop.
          </p>
        </div>
        <div className="pitch-card">
          <h3>Pitch Overlay</h3>
          <p style={{ margin: 0, fontStyle: 'italic' }}>
            “Messages must put their money where their mouth is. Engage and they win it back — ignore it and you get paid.”
          </p>
          <ul>
            <li>Use as the closing slide after showing live engagement.</li>
            <li>Pair with hackathon scope checklist to show completeness.</li>
            <li>Add CTA button to launch smart contract explorer.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
