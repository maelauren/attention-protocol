import React from 'react';
import { NavLink, Routes, Route, Navigate, useLocation, matchPath } from 'react-router-dom';
import ConceptOne from './components/ConceptOne.jsx';
import ConceptTwo from './components/ConceptTwo.jsx';
import ConceptThree from './components/ConceptThree.jsx';

const concepts = [
  {
    id: 'conceptone',
    label: 'Stake-to-Speak Inbox Console',
    tagline: 'Simulate escrow outcomes and narrate how inbox agents react to every engagement signal.',
    component: ConceptOne
  },
  {
    id: 'concepttwo',
    label: 'Engagement Meter Dashboard',
    tagline: 'Toggle analytics scenarios to update the gauge, event log, and reputation heatmap in sync.',
    component: ConceptTwo
  },
  {
    id: 'conceptthree',
    label: 'Narrative Walkthrough Carousel',
    tagline: 'Step through the full quote → stake → engage → settle loop with guided talk tracks.',
    component: ConceptThree
  }
];

function isConceptActive(conceptId, pathname) {
  return (
    matchPath({ path: conceptId, end: true }, pathname) ||
    matchPath({ path: `/${conceptId}`, end: true }, pathname)
  );
}

function useActiveConcept(locationPathname) {
  return concepts.find((concept) => isConceptActive(concept.id, locationPathname)) || concepts[0];
}

export default function App() {
  const location = useLocation();
  const activeConcept = useActiveConcept(location.pathname);

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Proof-of-Attention UI Playground</h1>
        <p>
          Explore three demo-ready interface concepts built around the proof-of-attention messaging protocol. Each layout
          highlights a different narrative for the hackathon pitch — from inbox operations to analytics and storytelling.
        </p>
        <div className="option-selector" role="tablist">
          {concepts.map((concept) => (
            <NavLink
              key={concept.id}
              to={`/${concept.id}`}
              role="tab"
              className={({ isActive }) => (isActive ? 'active' : '')}
              aria-selected={isConceptActive(concept.id, location.pathname) ? 'true' : 'false'}
            >
              {concept.label}
            </NavLink>
          ))}
        </div>
        <p className="option-tagline">{activeConcept.tagline}</p>
      </header>
      <section className="layout-wrapper">
        <Routes>
          <Route index element={<Navigate to={concepts[0].id} replace />} />
          {concepts.map((concept) => (
            <Route
              key={concept.id}
              path={concept.id}
              element={<concept.component />}
            />
          ))}
          <Route path="*" element={<Navigate to={concepts[0].id} replace />} />
        </Routes>
      </section>
    </div>
  );
}
