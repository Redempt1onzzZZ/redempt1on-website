// Read the same publication blocks as the existing About and Publications routes.
function readPapers(markdown) {
  const strip = (s) => s.replace(/<[^>]+>/g, '').trim();
  const section = (name) => markdown.split('# ' + name + '\n')[1]?.split('\n# ')[0] || '';
  const picked = section('Selected Publications');
  const papers = ['Publications', 'Journal', 'Preprint'].flatMap((heading) =>
    section(heading)
      .split(/^- <span class="pub-body">/m)
      .slice(1)
      .map((block) => {
        const [first, authors, venue] = block.split(/<br\s*\/?>/);
        const [, label, title] = strip(first).match(/^\[([^\]]+)\]\s*(.+?)\s*\[Paper\]/);
        const [url, code] = Array.from(first.matchAll(/href="([^"]+)"/g), (m) => m[1]);
        const [abbr, year] = label.split("'");
        const type = heading === 'Publications' ? 'Conference' : heading;
        const id = title
          .toLowerCase()
          .split(':')[0]
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/-$/, '');
        return {
          id,
          title,
          authors: strip(authors).split(/,\s*/),
          venue: strip(venue).replace('41th', '41st'),
          type,
          abbr: type === 'Preprint' ? 'arXiv' : abbr,
          year: year ? '20' + year : '20' + url.match(/abs\/(\d{2})/)[1],
          url: new URL(url, 'https://zanelee.site').href,
          code,
          selected: picked.includes(title),
          award: block.includes('ACM SIGSOFT Distinguished Paper Award'),
        };
      }),
  );
  return papers.sort(
    (a, b) =>
      b.year - a.year ||
      Number(b.selected) - Number(a.selected) ||
      Number(b.authors[0] === 'Zhiyuan Li') - Number(a.authors[0] === 'Zhiyuan Li'),
  );
}
module.exports = readPapers;
