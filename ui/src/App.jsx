import React, { useState } from 'react';
import ConceptOne from './components/ConceptOne.jsx';
import ConceptTwo from './components/ConceptTwo.jsx';
import ConceptThree from './components/ConceptThree.jsx';

const options = [
  {
    id: 'concept-one',
    label: 'Stake-to-Speak Inbox Console',
    tagline: 'Economic filtering inbox that visualizes stake, engagement triggers, and settlement events.'
  },
  {
    id: 'concept-two',
    label: 'Engagement Meter Dashboard',
    tagline: 'Trading-terminal style dashboard with stake order book, engagement gauge, and reputation heatmap.'
  },
  {
    id: 'concept-three',
    label: 'Narrative Walkthrough Carousel',
    tagline: 'Guided story mode that walks through quote → stake → engage → settle with interactive prompts.'
  }
];

const layoutMap = {
  'concept-one': ConceptOne,
  'concept-two': ConceptTwo,
  'concept-three': ConceptThree
};

export default function App() {
  const [selected, setSelected] = useState(options[0].id);
  const SelectedLayout = layoutMap[selected];

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Proof-of-Attention UI Playground</h1>
        <p>
          Explore three demo-ready interface concepts built around the proof-of-attention messaging protocol. Each layout
          highlights a different narrative for the hackathon pitch — from inbox operations to analytics and storytelling.
        </p>
        <div className="option-selector">
          {options.map((option) => (
            <button
              key={option.id}
              className={selected === option.id ? 'active' : ''}
              onClick={() => setSelected(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <p style={{ color: '#64738f', marginTop: '0.25rem' }}>
          {options.find((option) => option.id === selected)?.tagline}
        </p>
      </header>
      <section className="layout-wrapper">
        <SelectedLayout />
      </section>
    </div>
  );
}
