import React, { useMemo, useState } from 'react';

const steps = [
  {
    title: 'Quote',
    description: 'Sender agent requests a price based on engagement history and trust tier.',
    action: 'Demo move: click “Request Quote” and mention the pricing curve reacts to past refunds.',
    talkTrack: 'Highlight that pricing is dynamic, not a flat inbox fee — it rewards high quality senders.',
    checklist: ['Show pricing history sparkline in the dashboard view.', 'Mention TTL adjustments when demand spikes.'],
    evidence: 'Call out the quote parameters from the settlement contract payload.'
  },
  {
    title: 'Stake & Send',
    description: 'Sender stakes tokens into escrow and pushes the message to the inbox.',
    action: 'Demo move: drag tokens into the escrow slot; highlight on-chain event emission.',
    talkTrack: 'Emphasize “money where your mouth is” — the stake is locked before the message hits the inbox.',
    checklist: ['Reference the StakeQueued event in the Envio feed.', 'Explain how the inbox agent validates proofs.'],
    evidence: 'Point to the escrow balance updating in the dashboard.'
  },
  {
    title: 'Engagement',
    description: 'Recipient opens, clicks, or replies. Inbox agent submits engagement proof.',
    action: 'Demo move: toggle the simulator buttons to show refund tiers lighting up.',
    talkTrack: 'This is the trading moment — attention becomes measurable and the contract reacts.',
    checklist: ['Switch to the engagement meter dashboard for visual impact.', 'Narrate how refunds map to the gauge values.'],
    evidence: 'Show the EngagementSubmitted event and the updated escrow breakdown.'
  },
  {
    title: 'Settle',
    description: 'Settlement contract validates proof and routes the stake.',
    action: 'Demo move: flip the card to reveal refund, partial, or forfeit destinations.',
    talkTrack: 'Use this as the economic punchline — incentives align because the contract is the arbiter.',
    checklist: ['Call out the Forfeit/PartialRefund/FullRefund events in the timeline.', 'Tie the outcome to the sender reputation heatmap.'],
    evidence: 'Display the settlement receipt from the explorer or indexer dashboard.'
  },
  {
    title: 'Reputation',
    description: 'Agents update reputation models and future pricing for this sender-recipient pair.',
    action: 'Demo move: show the pricing history trending up after a successful engagement.',
    talkTrack: 'Close the loop: good actors get cheaper quotes, bad actors pay more or get filtered out.',
    checklist: ['Surface the heatmap deltas from the analytics view.', 'Revisit the inbox to show new price suggestions.'],
    evidence: 'Share how the updated score influences the next quote request.'
  }
];

export default function ConceptThree() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex];
  const progress = useMemo(() => Math.round((activeIndex / (steps.length - 1)) * 100), [activeIndex]);

  const goToStep = (index) => {
    setActiveIndex((prev) => {
      if (index < 0) return 0;
      if (index > steps.length - 1) return steps.length - 1;
      if (index === prev) return prev;
      return index;
    });
  };

  return (
    <div>
      <div className="layout-title">
        <h2>Narrative Walkthrough Carousel</h2>
        <span className="badge">Guided storytelling mode</span>
      </div>
      <div className="carousel" role="tablist">
        {steps.map((step, index) => (
          <button
            key={step.title}
            type="button"
            role="tab"
            className={`carousel-step${index === activeIndex ? ' active' : ''}`}
            onClick={() => goToStep(index)}
            aria-selected={index === activeIndex}
          >
            <span className="step-index">Step {index + 1}</span>
            <h4>{step.title}</h4>
            <p>{step.description}</p>
            <div className="step-action">{step.action}</div>
          </button>
        ))}
      </div>
      <div className="carousel-controls">
        <button type="button" onClick={() => goToStep(activeIndex - 1)} disabled={activeIndex === 0}>
          Previous
        </button>
        <div className="carousel-progress" aria-hidden="true">
          <div className="progress-track">
            <div className="progress-thumb" style={{ width: `${progress}%` }} />
          </div>
          <span>
            Step {activeIndex + 1} of {steps.length}
          </span>
        </div>
        <button type="button" onClick={() => goToStep(activeIndex + 1)} disabled={activeIndex === steps.length - 1}>
          Next
        </button>
      </div>
      <div className="layout-grid columns-2 narrative-breakdown">
        <div className="panel surface step-details">
          <h3>{activeStep.title} talk track</h3>
          <p className="panel-subtext">{activeStep.talkTrack}</p>
          <div className="step-notes">
            <h4>Checklist</h4>
            <ul>
              {activeStep.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="step-notes">
            <h4>Evidence to call out</h4>
            <p>{activeStep.evidence}</p>
          </div>
        </div>
        <div className="pitch-card">
          <h3>Pitch overlay</h3>
          <p className="pitch-quote">
            “Messages must put their money where their mouth is. Engage and they win it back — ignore it and you get paid.”
          </p>
          <ul>
            <li>Use after showing the simulator so the audience connects the story beats.</li>
            <li>Pair with the analytics dashboard heatmap to show reputation updates.</li>
            <li>Add a CTA that deep-links to your explorer or indexer proof.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
