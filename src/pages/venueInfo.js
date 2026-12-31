import './venues.css';

const editions = new Set(['ICSE-2025', 'ICSME-2025', 'DATE-2026']);
const series = new Set(['ICLR', 'AAAI', 'EMSE', 'TOSEM', 'arXiv']);

export function markFor(abbr, year) {
  const edition = [abbr, year].join('-');
  if (editions.has(edition)) return edition;
  return series.has(abbr) ? abbr : '';
}

export function venueDetail(paper) {
  if (paper.type === 'Conference') {
    // Some names (e.g. Design, Automation and Test in Europe) contain a comma.
    const location = paper.venue.split(/Conference, /).pop();
    return location !== paper.venue ? location.split(', ')[0] : paper.venue.split(', ')[1];
  }
  if (paper.abbr === 'EMSE') return 'Springer';
  if (paper.abbr === 'TOSEM') return 'ACM';
  return paper.abbr === 'arXiv' ? 'Preprint' : '';
}

// Keep original Markdown pages and the new homepage on the same set of marks.
export function addVenueMarks(markdown) {
  return markdown.replace(
    /(<span class="pub-body">)(?=<span[^>]*>\[([A-Za-z]+)(?:'(\d{2}))?\])/g,
    (tag, start, abbr, year) => {
      const key = markFor(abbr === 'Preprint' ? 'arXiv' : abbr, `20${year}`);
      return key ? `${start}<span class="z-mark" aria-hidden="true" data-venue="${key}"></span>` : tag;
    },
  );
}
