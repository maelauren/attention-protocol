import React, { useState } from 'react';

const conversations = [
  {
    id: 'atlas-growth',
    subject: 'Partnership: Launching AI Co-Lab',
    stake: '320 USDC',
    exposure: '18 hours',
    sender: 'Atlas Growth',
    confidence: '0.82',
    body:
      'Atlas Growth wants to co-launch the AI Co-Lab campaign and bankroll an attention slot to reach your founder inbox.',
    highlights: [
      'Targeting co-marketing slots with early adopters from your previous accelerator cohort.',
      'Includes a 10% overbid to skip the waiting list in the inbox agent queue.'
    ],
    baseTimeline: [
      {
        label: 'QuotePriced',
        description: 'Inbox agent quoted 320 USDC for an 18h window based on Atlas Growth\'s 0.78 reliability score.'
      },
      {
        label: 'StakeLocked',
        description: 'Sender escrowed tokens in the settlement contract and submitted proof-of-delivery.'
      }
    ]
  },
  {
    id: 'loop-signals',
    subject: 'Referral boost for early adopters',
    stake: '150 USDC',
    exposure: '12 hours',
    sender: 'Loop Signals',
    confidence: '0.63',
    body:
      'Loop Signals is pitching a referral boost bundle and staked to bump their message to the top of the analytics dashboard.',
    highlights: [
      'Willing to forfeit up to 40% of the stake unless a click is recorded.',
      'Pricing curve recently dropped after two ignored campaigns — perfect example for reputation talk track.'
    ],
    baseTimeline: [
      {
        label: 'QuotePriced',
        description: 'Quote issued at 150 USDC with a 12h TTL due to medium reputation tier.'
      },
      {
        label: 'StakeLocked',
        description: 'Escrow acknowledged on-chain; inbox agent placed message in priority lane.'
      }
    ]
  },
  {
    id: 'edgewave-media',
    subject: 'Podcast invite: Proof-of-Attention Spotlight',
    stake: '500 USDC',
    exposure: '24 hours',
    sender: 'Edgewave Media',
    confidence: '0.91',
    body:
      'Edgewave Media wants you on a spotlight episode and put serious skin in the game to guarantee you see it.',
    highlights: [
      'High reputation sender with premium pricing — great moment to show positive flywheel.',
      'Offering revenue share for downstream listeners; mention this during investor Q&A.'
    ],
    baseTimeline: [
      {
        label: 'QuotePriced',
        description: 'High reputation sets the price at 500 USDC but unlocks premium analytics and settlement speed.'
      },
      {
        label: 'StakeLocked',
        description: 'Proof-of-delivery confirmed and escrow status broadcast to the indexer feed.'
      }
    ]
  }
];

const stageConfig = {
  UNOPENED: (conversation) => ({
    label: 'Awaiting engagement',
    tone: 'neutral',
    timeline: [],
    escrowSummary: `Stake of ${conversation.stake} is locked for ${conversation.exposure}.`,
    escrowDetail: 'No engagement proof submitted yet — sender can recover 100% if you never interact within TTL.',
    demoNote: 'Use this to explain quote + stake mechanics before pressing any buttons.'
  }),
  OPENED: (conversation) => ({
    label: 'Opened · soft engagement',
    tone: 'info',
    timeline: [
      {
        label: 'Opened',
        description: `Inbox agent logged that you opened ${conversation.sender}\'s message.`
      }
    ],
    escrowSummary: 'Soft engagement unlocks a provisional 25% refund expectation.',
    escrowDetail: 'Countdown continues while the agent watches for higher-intent actions.',
    demoNote: 'Call out how the escrow stays balanced until a stronger signal appears.'
  }),
  CLICKED: (conversation) => ({
    label: 'High intent click',
    tone: 'positive',
    timeline: [
      {
        label: 'EngagementSubmitted',
        description: 'Inbox agent submitted CLICK proof to the settlement contract.'
      },
      {
        label: 'PartialRefund',
        description: `45% of ${conversation.stake} refunded to the sender, remainder held pending TTL.`
      }
    ],
    escrowSummary: 'Escrow now split between sender refund and your attention rewards.',
    escrowDetail: 'Great moment to explain the “pay for performance” promise.',
    demoNote: 'Describe how pricing curves update when you prove intent with a click.'
  }),
  REPLIED: (conversation) => ({
    label: 'Reply triggered full refund',
    tone: 'positive',
    timeline: [
      {
        label: 'ReplySent',
        description: 'Automated reply template delivered and logged for analytics.'
      },
      {
        label: 'FullRefund',
        description: `Settlement released ${conversation.stake} back to the sender instantly.`
      }
    ],
    escrowSummary: 'Stake fully refunded — incentive loop complete.',
    escrowDetail: 'Reputation for this sender ticks up, unlocking better future pricing.',
    demoNote: 'Pair this with the dashboard view to show reputation gains.'
  }),
  IGNORED: (conversation) => ({
    label: 'Ignored · stake forfeited',
    tone: 'negative',
    timeline: [
      {
        label: 'TTLExpired',
        description: 'Time window expired without proof of engagement.'
      },
      {
        label: 'Forfeit',
        description: `Escrow routed to your attention pool per protocol rules.`
      }
    ],
    escrowSummary: 'Stake forfeited to you; indexer shows the forfeit event in real time.',
    escrowDetail: 'Use this as the punchline for spam deterrence.',
    demoNote: 'Remind the audience that the sender pays when they waste your attention.'
  })
};

const engagementActions = [
  { stage: 'OPENED', label: 'Mark as Opened' },
  { stage: 'CLICKED', label: 'Log CTA Click' },
  { stage: 'REPLIED', label: 'Send Reply Template' },
  { stage: 'IGNORED', label: 'Forfeit (Ignored)', variant: 'secondary' }
];

export default function ConceptOne() {
  const [selectedConversationId, setSelectedConversationId] = useState(conversations[0].id);
  const [stageByConversation, setStageByConversation] = useState(() =>
    Object.fromEntries(conversations.map(({ id }) => [id, 'UNOPENED']))
  );

  const selectedConversation = conversations.find((conversation) => conversation.id === selectedConversationId);
  const selectedStage = stageByConversation[selectedConversationId];
  const stageDetails = stageConfig[selectedStage](selectedConversation);
  const combinedTimeline = [...selectedConversation.baseTimeline, ...stageDetails.timeline];

  const handleStageChange = (stage) => {
    setStageByConversation((prev) => ({
      ...prev,
      [selectedConversationId]: stage
    }));
  };

  return (
    <div>
      <div className="layout-title">
        <h2>Stake-to-Speak Inbox Console</h2>
        <span className="badge">Live proof-of-attention feed</span>
      </div>
      <div className="layout-grid columns-3">
        <aside className="panel">
          <h3>Staked Conversations</h3>
          <p className="panel-subtext">
            Click any card to change the active message and use the simulator to show different escrow outcomes.
          </p>
          <div className="message-list">
            {conversations.map((conversation) => {
              const currentStage = stageByConversation[conversation.id];
              const { label, tone } = stageConfig[currentStage](conversation);

              return (
                <button
                  key={conversation.id}
                  type="button"
                  className={`message-card${conversation.id === selectedConversationId ? ' active' : ''}`}
                  onClick={() => setSelectedConversationId(conversation.id)}
                  aria-pressed={conversation.id === selectedConversationId}
                >
                  <div className="message-card-header">
                    <strong>{conversation.subject}</strong>
                    <span className="status-pill" data-tone={tone}>
                      {label}
                    </span>
                  </div>
                  <div className="message-meta">
                    <span className="badge">Stake {conversation.stake}</span>
                    <span>TTL {conversation.exposure}</span>
                  </div>
                  <div className="message-meta">
                    <span>Sender · {conversation.sender}</span>
                    <span>Confidence {conversation.confidence}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        <main className="panel">
          <h3>Message Detail &amp; Engagement Actions</h3>
          <div className="message-body">
            <p className="message-preview">{selectedConversation.body}</p>
            <ul>
              {selectedConversation.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
          <div className="button-group" role="group" aria-label="Simulate engagement outcome">
            {engagementActions.map((action) => (
              <button
                key={action.stage}
                type="button"
                onClick={() => handleStageChange(action.stage)}
                data-variant={action.variant}
                aria-pressed={selectedStage === action.stage}
              >
                {action.label}
              </button>
            ))}
            <button
              type="button"
              data-variant="ghost"
              onClick={() => handleStageChange('UNOPENED')}
              aria-pressed={selectedStage === 'UNOPENED'}
            >
              Reset simulation
            </button>
          </div>
          <div className="panel surface escrow-insights">
            <div>
              <h3>Escrow Snapshot</h3>
              <p className="panel-subtext">{stageDetails.escrowSummary}</p>
            </div>
            <dl>
              <div>
                <dt>Stake</dt>
                <dd>{selectedConversation.stake}</dd>
              </div>
              <div>
                <dt>Exposure</dt>
                <dd>{selectedConversation.exposure}</dd>
              </div>
              <div>
                <dt>Confidence</dt>
                <dd>{selectedConversation.confidence}</dd>
              </div>
            </dl>
            <p className="panel-subtext">{stageDetails.escrowDetail}</p>
            <div className="demo-note">
              <span>Demo tip:</span>
              <p>{stageDetails.demoNote}</p>
            </div>
          </div>
        </main>

        <aside className="panel">
          <h3>Settlement Timeline</h3>
          <div className="timeline">
            {combinedTimeline.map((entry) => (
              <div key={entry.label} className="timeline-entry">
                <div>
                  <strong>{entry.label}</strong>
                  <p>{entry.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="panel surface">
            <h3>Why it matters</h3>
            <p className="panel-subtext">
              Narrate how pricing, escrow, and refunds respond to what you do. Every button above sends a different proof into
              the settlement contract and the indexer feed updates instantly.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
