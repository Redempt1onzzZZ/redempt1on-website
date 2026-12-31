import React, { useEffect, useRef, useState } from 'react';
import papers from './papers.json';
import './highlights.css';

const stories = {
  authdiff: {
    title: 'AuthDiff',
    text: 'When an agent acts for a user, how closely do its actions match the permission it received? AuthDiff measures that gap and studies how to limit it.',
    labels: ['Permission', 'Actions', 'Drift'],
    paths: ['M52 96H540', 'M52 96H216Q262 96 300 74T401 44H540', 'M525 44V96'],
    anchors: [
      [52, 96],
      [216, 96],
      [401, 44],
      [525, 96],
    ],
  },
  'from-history-to-future-and-back-again': {
    title: 'Bidirectional fuzzing',
    text: 'A test from an older library release can reveal a bug in a newer one. Can the same idea work in reverse? This study explores both directions.',
    labels: ['Earlier release', 'Tests', 'Later release'],
    paths: [
      'M75 94H525',
      'M75 94C170 3 430 3 525 94l-26 -6M525 94l-8 -24',
      'M525 94C430 169 170 169 75 94l26 4M75 94l12 23',
    ],
    anchors: [
      [75, 94],
      [300, 94],
      [525, 94],
    ],
  },
  'confused-deputy-attack-against-model-context-protocol': {
    title: 'Puppet',
    text: 'Who authorizes a tool call? Puppet examines how a component in the Model Context Protocol can exercise its permissions on behalf of another party.',
    labels: ['Request', 'Deputy', 'Tool'],
    paths: ['M60 88H540', 'M60 88H298V41H408', 'M298 88H540l-16 -12M540 88l-16 12'],
    anchors: [
      [60, 88],
      [298, 88],
      [540, 88],
      [408, 41],
    ],
  },
  'the-seeds-of-the-future-sprout-from-history': {
    title: 'FUTURE',
    text: 'Past releases of a deep learning library can guide tests for the next one. FUTURE turns that history into inputs for testing newer versions.',
    labels: ['Past releases', 'Test inputs', 'New release'],
    paths: [
      'M48 40H147Q181 40 216 88M48 136H147Q181 136 216 88',
      'M48 88H300',
      'M300 88H539l-16 -12M539 88l-16 12',
    ],
    anchors: [
      [48, 40],
      [48, 88],
      [48, 136],
      [216, 88],
      [300, 88],
      [539, 88],
    ],
  },
};
const slides = papers.filter((p) => stories[p.id] && p.selected);

const Highlights = () => {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const view = dialog.current;
    if (!view) return undefined;
    const onKey = (event) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        const step = event.key === 'ArrowRight' ? 1 : -1;
        setIndex((i) => (i + step + slides.length) % slides.length);
      }
    };
    view.addEventListener('keydown', onKey);
    return () => view.removeEventListener('keydown', onKey);
  }, []);
  if (!slides.length) return null;
  const paper = slides[index];
  const scene = stories[paper.id];
  const move = (step) => setIndex((i) => (i + step + slides.length) % slides.length);
  const open = () => {
    setIndex(0);
    setPlaying(false);
    dialog.current.showModal();
  };
  return (
    <>
      <button
        className="story-trigger"
        type="button"
        aria-haspopup="dialog"
        onClick={open}
      >
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 2L14 8L3 14Z" fill="currentColor" />
        </svg>
        Highlights
      </button>
      <dialog
        className="showcase"
        ref={dialog}
        aria-label="Research highlights"
        onClose={() => setPlaying(false)}
      >
        <div className="deck-top">
          <span>./Highlights</span>
          <button
            type="button"
            aria-label="Close highlights"
            onClick={() => dialog.current.close()}
          >
            ×
          </button>
        </div>
        <div className="scene" key={paper.id} aria-live={playing ? 'off' : 'polite'}>
          <div className="sketch" aria-hidden="true">
            <svg viewBox="0 0 600 172">
              {scene.paths.map((d, i) => (
                <path d={d} key={d} pathLength="1" className={`route r${i}`} />
              ))}
              {scene.anchors.map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="7" />
              ))}
            </svg>
            <div>
              {scene.labels.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
          </div>
          <div className="story-text">
            <div className="deck-meta">
              {paper.abbr} {paper.year}
            </div>
            <h3>{scene.title}</h3>
            <p>{scene.text}</p>
            <a href={paper.url}>Read paper ↗</a>
          </div>
        </div>
        <div className="deck-controls">
          <button type="button" aria-label="Previous highlight" onClick={() => move(-1)}>
            ←
          </button>
          <span>
            0{index + 1} / 0{slides.length}
          </span>
          <button type="button" aria-label="Next highlight" onClick={() => move(1)}>
            →
          </button>
          <button
            type="button"
            className="play-stories"
            aria-pressed={playing}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? 'Pause' : 'Auto play'}
          </button>
        </div>
        {playing && (
          <div className="story-timer" key={index} onAnimationEnd={() => move(1)} />
        )}
      </dialog>
    </>
  );
};

export default Highlights;
