import type { StoryFlags } from './types/story';

const INITIAL_FLAGS_PREVIEW: StoryFlags = {
  LAB_INFO: false,
  BOX_EVIDENCE: false,
  ALICE_SUPPORT: false,
  BELL_EVIDENCE: false,
  EINSTEIN_TRUST: false,
  ALICE_TRUST: false,
};

export function App() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        backgroundColor: '#0a0d14',
        color: '#e6ecf5',
        padding: '2rem',
        textAlign: 'center',
      }}
    >
      <section>
        <p style={{ letterSpacing: '0.2em', opacity: 0.7, fontSize: '0.85rem' }}>
          CCST9077 INTERACTIVE STORY V2
        </p>
        <h1 style={{ fontSize: '2.25rem', margin: '0.5rem 0' }}>DEUS // 1955</h1>
        <p style={{ opacity: 0.8, maxWidth: '34rem', margin: '0 auto' }}>
          Phase 0 scaffold initialized ({Object.keys(INITIAL_FLAGS_PREVIEW).length} tracked story
          flags ready).
        </p>
      </section>
    </main>
  );
}

export default App;
