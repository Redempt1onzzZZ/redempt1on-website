import PropTypes from 'prop-types';
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import Analytics from '../components/Template/Analytics';
import ScrollToTop from '../components/Template/ScrollToTop';
import Glyph from './Glyph';
import Highlights from './Highlights';
import { useMotion, arrangePapers, switchPalette } from './motion';
import papers from './papers.json';
import './terminal.css';
import { markFor, venueDetail } from './venueInfo';

const navigation = ['About', 'News', 'Publications', 'Education', 'Honors', 'Service'];
const filters = {
  Selected: (p) => p.selected,
  All: () => true,
  'First author': (p) => p.authors[0] === 'Zhiyuan Li',
  Conference: (p) => p.type === 'Conference',
  Journal: (p) => p.type === 'Journal',
  Preprint: (p) => p.type === 'Preprint',
};
const email = 'lizhiyuan2021@iscas.ac.cn';
const socials = [
  ['mail', 'Email', `mailto:${email}`],
  [
    'scholar',
    'Google Scholar',
    'https://scholar.google.com/citations?hl=en&user=mjuFWcoAAAAJ',
  ],
  ['git', 'GitHub', 'https://github.com/Redempt1onzzZZ'],
  [
    'linkedin',
    'LinkedIn',
    'https://www.linkedin.com/in/%E5%BF%97%E8%BF%9C-%E6%9D%8E-9a7063340/',
  ],
];

const Heading = ({ children }) => (
  <h2>
    <span aria-hidden="true">./</span>
    {children}
  </h2>
);

const Header = ({ dark, switchMode }) => {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState('About');
  const toggle = useRef();
  useEffect(() => {
    const onScroll = () => {
      const current = navigation.filter(
        (name) => document.getElementById(name.toLowerCase()).getBoundingClientRect().top <= 115,
      );
      const scrollEnd = document.documentElement.scrollHeight - 3;
      const atEnd = window.scrollY + window.innerHeight >= scrollEnd;
      const target = navigation.find((name) => window.location.hash === `#${name.toLowerCase()}`);
      const visible = target && document.getElementById(target.toLowerCase())
        .getBoundingClientRect().top >= 56;
      if (atEnd && visible) setActive(target);
      else setActive(atEnd ? 'Service' : current.pop() || 'About');
    };
    const close = (e) => {
      if (e.key === 'Escape' && menu) {
        setMenu(false);
        toggle.current.focus();
      }
      if (e.type === 'pointerdown' && !e.target.closest('.z-nav')) setMenu(false);
    };
    onScroll();
    const size = window.ResizeObserver ? new ResizeObserver(onScroll) : null;
    size?.observe(document.getElementById('publications'));
    window.addEventListener('scroll', onScroll);
    window.addEventListener('hashchange', onScroll);
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', close);
    return () => {
      size?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', onScroll);
      document.removeEventListener('keydown', close);
      document.removeEventListener('pointerdown', close);
    };
  }, [menu]);
  return (
    <header className="z-nav">
      <div className="z-wrap bar">
        <a className="brand" href="#about" onClick={() => setMenu(false)}>
          <Glyph name="prompt" />
          zanelee.site
        </a>
        <nav className={menu ? 'open' : ''} id="z-links" aria-label="Main">
          {navigation.map((name) => (
            <a
              key={name}
              href={`#${name.toLowerCase()}`}
              aria-current={active === name ? 'location' : undefined}
              onClick={() => setMenu(false)}
            >
              {name}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="switch"
          aria-label={dark ? 'Use light mode' : 'Use dark mode'}
          onClick={(event) => switchPalette(event, switchMode)}
        >
          <Glyph name={dark ? 'sun' : 'moon'} />
        </button>
        <button
          type="button"
          className="mobile"
          ref={toggle}
          aria-label="Navigation"
          aria-expanded={menu}
          aria-controls="z-links"
          onClick={() => setMenu(!menu)}
        >
          <Glyph name={menu ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  );
};

const About = () => (
  <section id="about" className="intro">
    <div className="identity">
      <h1>
        <span className="latin">Zhiyuan Li</span>
        <span className="cursor" aria-hidden="true" />
        <span lang="zh-Hant">李志遠</span>
      </h1>
      <p className="role">
        Ph.D. Candidate <span>@</span> <a href="https://www.iscas.ac.cn/">ISCAS</a> &amp;{' '}
        <a href="https://english.ucas.ac.cn/">UCAS</a>
      </p>
    </div>
    <div className="portrait">
      <img src="./images/me.jpg" width="800" height="800" alt="Zhiyuan Li (Zane Lee)" />
    </div>
    <div className="bio">
      <p>
        I study <strong>AI systems security</strong>, from deep learning libraries and
        compilers to LLM agents. I also use <strong>fuzz testing</strong> to find bugs in
        software and hardware.
      </p>
      <p>
        I’m advised by{' '}
        <a href="https://people.ucas.ac.cn/~jingzheng">Jingzheng&nbsp;Wu</a>{' '}
        and{' '}
        <a href="https://ryderling.github.io/">Xiang&nbsp;Ling</a>{' '}
        at the Institute of Software, Chinese Academy of Sciences.
      </p>
      <div className="socials">
        {socials.map(([icon, label, url]) => (
          <a key={icon} href={url} title={icon === 'mail' ? email : label}>
            <Glyph name={icon} />
            {label}
          </a>
        ))}
      </div>
    </div>
  </section>
);

const news = [
  [
    '2026.12.18',
    'authdiff',
    'AuthDiff',
    'on authorization drift in LLM agents',
    'ICLR 2027',
  ],
  [
    '2026.10.16',
    'from-history-to-future-and-back-again',
    'bidirectional fuzzing',
    'for deep learning libraries',
    'EMSE',
  ],
  [
    '2026.06.27',
    'confused-deputy-attack-against-model-context-protocol',
    'Puppet',
    'on confused deputy attacks in MCP',
    'TOSEM',
  ],
];

const News = ({ reveal }) => (
  <section id="news" className="zone">
    <Heading>News</Heading>
    <ul className="entries">
      {news.map(([date, id, label, topic, venue]) => (
        <li key={id}>
          <time dateTime={date.replaceAll('.', '-')}>{date}</time>
          <span>
            {id.startsWith('from-history') && 'Our paper on '}
            <a href={`#${id}`} onClick={() => reveal(id)}>
              {label}
            </a>{' '}
            {topic} was accepted {venue === 'ICLR 2027' ? 'to' : 'by'}{' '}
            <strong>{venue}</strong>.
          </span>
        </li>
      ))}
    </ul>
  </section>
);

const Citation = ({ paper }) => {
  const [button, setButton] = useState('Copy');
  const el = useRef();
  const citation = `${paper.authors.join(', ')}. “${paper.title}.” ${paper.venue.replace(/^In Proceedings of the /, 'Proceedings of the ')}, ${paper.year}. ${paper.url}`;
  async function copy() {
    try {
      await navigator.clipboard.writeText(citation);
      setButton('Copied');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(el.current);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      setButton(document.execCommand('copy') ? 'Copied' : 'Selected');
    }
  }
  return (
    <div className="citation">
      <p ref={el}>{citation}</p>
      <button type="button" onClick={copy} aria-live="polite">
        <Glyph name="copy" />
        {button}
      </button>
    </div>
  );
};

const Paper = ({ paper: p }) => {
  const [cite, setCite] = useState(false);
  const symbol = markFor(p.abbr, p.year);
  const detail = venueDetail(p);
  return (
    <article id={p.id} className="paper">
      <time className="pub-year">{p.year}</time>
      <div className="record">
        <h3>
          <a href={p.url}>{p.title}</a>
        </h3>
        <p className="authors">
          {p.authors.map((name, i) => (
            <React.Fragment key={name}>
              {i > 0 && ', '}
              {name === 'Zhiyuan Li' ? <strong>{name}</strong> : name}
            </React.Fragment>
          ))}
        </p>
        {p.award && (
          <a
            className="award"
            href="https://www.sigsoft.org/awards/distinguishedPaperAward.html"
          >
            <Glyph name="trophy" />
            ACM SIGSOFT Distinguished Paper Award
          </a>
        )}
        <div className="pub-line">
          <div className="venue" title={p.venue}>
            {symbol && <span className="z-mark" data-venue={symbol} aria-hidden="true" />}
            <strong>{p.abbr}</strong>
            <time className="inline-year">{p.year}</time>
            {detail && <span className="city">· {detail}</span>}
          </div>
          <div className="resources">
            <a href={p.url}>
              <Glyph name="paper" />
              Paper
            </a>
            {p.code && (
            <a href={p.code}>
              <Glyph name="git" />
              Code
            </a>
            )}
            <button type="button" aria-expanded={cite} onClick={() => arrangePapers(() => setCite(!cite))}>
              <Glyph name="cite" />
              {cite ? 'Hide citation' : 'Cite'}
            </button>
          </div>
        </div>
        {cite && <Citation paper={p} />}
      </div>
    </article>
  );
};

const Publications = ({
  filter, setFilter, query, setQuery,
}) => {
  const [search, setSearch] = useState(false);
  const input = useRef();
  useEffect(() => {
    if (search) input.current.focus();
  }, [search]);
  const list = papers
    .filter(filters[filter])
    .filter((p) => [p.title, ...p.authors, p.abbr, p.year, p.venue]
      .join(' ')
      .toLowerCase()
      .includes(query.toLowerCase().trim()));
  function close() {
    setSearch(false);
    setQuery('');
  }
  function openSearch() {
    setFilter('All');
    setSearch(true);
  }
  return (
    <section id="publications" className="zone">
      <div className="pub-head">
        <Heading>Publications</Heading>
        <Highlights />
        <button
          type="button"
          className="search-toggle"
          onClick={() => (search ? close() : openSearch())}
          aria-label={search ? 'Close search' : 'Search publications'}
          aria-expanded={search}
        >
          <Glyph name={search ? 'close' : 'search'} />
        </button>
      </div>
      <div className="filters" role="group" aria-label="Filter publications">
        {Object.entries(filters).map(([name, match]) => (
          <button
            type="button"
            key={name}
            aria-pressed={filter === name}
            onClick={() => arrangePapers(() => setFilter(name))}
          >
            {name}
            <span>{papers.filter(match).length}</span>
          </button>
        ))}
      </div>
      {search && (
        <div className="search">
          <Glyph name="search" />
          <input
            type="search"
            ref={input}
            value={query}
            onKeyDown={(e) => {
              if (e.key === 'Escape') close();
            }}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search the current list"
            placeholder="Search by title, author, venue or year"
          />
        </div>
      )}
      <div role="status" className="count">
        {list.length} results
      </div>
      {list.map((p) => (
        <Paper key={p.id} paper={p} />
      ))}
      {!list.length && (
        <div className="empty">
          No matches in this list.{' '}
          <button
            type="button"
            onClick={() => {
              setFilter('All');
              setQuery('');
            }}
          >
            Show all papers
          </button>
        </div>
      )}
    </section>
  );
};

const Education = () => (
  <section className="zone study" id="education">
    <Heading>Education</Heading>
    <ul>
      <li>
        <span className="study-date">
          <time dateTime="2022">2022</time>–Present
        </span>
        <strong>Ph.D. Candidate</strong>
        <div className="schools">
          <a href="https://english.ucas.ac.cn/" aria-label="University of Chinese Academy of Sciences">
            <span className="school-mark ucas" aria-hidden="true" />
            <span className="full-school">University of Chinese Academy of Sciences</span>
            <span className="short-school">UCAS</span>
          </a>
          <a href="https://www.iscas.ac.cn/" title="Institute of Software, Chinese Academy of Sciences">
            ISCAS
          </a>
        </div>
      </li>
      <li>
        <span className="study-date">
          <time dateTime="2018">2018</time>–<time dateTime="2022">2022</time>
        </span>
        <strong>Bachelor</strong>
        <div className="schools">
          <a href="https://www.xidian.edu.cn/">
            <span className="school-mark xidian" aria-hidden="true" />
            Xidian University
          </a>
          <span className="department">School of Artificial Intelligence</span>
        </div>
      </li>
    </ul>
  </section>
);

const Background = ({ reveal }) => (
  <div className="zone summary">
    <section id="honors">
      <Heading>Honors</Heading>
      <ul>
        <li>
          <time>2025</time>
          <a
            href="#the-seeds-of-the-future-sprout-from-history"
            onClick={() => reveal('the-seeds-of-the-future-sprout-from-history')}
          >
            ACM SIGSOFT Distinguished Paper Award
          </a>
        </li>
        <li>
          <time>2025</time>
          <span>
            First place, <a href="https://hackthesilicon.com/date25/">HACK@DATE</a> · Hass&nbsp;Lab
          </span>
        </li>
        <li>
          <time>2025</time>
          <span>
            Phase 1 top performer,{' '}
            <a href="https://hackthesilicon.com/dac25/">HACK@DAC</a> · Hass&nbsp;Lab
          </span>
        </li>
        <li>
          <time>2024</time>National Scholarship
        </li>
      </ul>
      <details>
        <summary>More honors</summary>
        <ul>
          <li>
            <time>2024</time>
            <a href="https://www.datacon.org.cn/datacon2024-en">
              DataCon · AI Security Track
            </a>
          </li>
          <li>
            <time>2022–26</time>Merit Student Awards
          </li>
          <li>
            <time>2022–25</time>Outstanding Student Cadre Awards
          </li>
        </ul>
      </details>
    </section>
    <section id="service">
      <Heading>Service</Heading>
      <dl>
        <dt>
          <Glyph name="conference" />
          <strong>Conferences</strong>
          <span>Program committee &amp; reviewing</span>
        </dt>
        <dd>AAAI 2026 <span aria-hidden="true">·</span> AAAI 2027</dd>
        <dt>
          <Glyph name="journal" />
          <strong>Journals</strong>
          <span>Peer review</span>
        </dt>
        <dd>TOSEM <span aria-hidden="true">·</span> TSE</dd>
      </dl>
    </section>
  </div>
);

const Index = () => {
  useMotion();
  const [filter, setFilter] = useState('Selected');
  const [query, setQuery] = useState('');
  const [dark, setDark] = useState(false);
  const reveal = (id) => {
    setFilter(papers.find((p) => p.id === id)?.selected ? 'Selected' : 'All');
    setQuery('');
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  };
  useEffect(() => {
    let mode;
    try {
      mode = localStorage.getItem('zane-appearance');
    } catch {
      mode = null;
    }
    setDark(
      mode
        ? mode === 'dark'
        : window.matchMedia?.('(prefers-color-scheme: dark)')?.matches || false,
    );
    const id = window.location.hash.slice(1);
    if (papers.some((p) => p.id === id)) reveal(id);
  }, []);
  const switchMode = () => {
    try {
      localStorage.setItem('zane-appearance', dark ? 'light' : 'dark');
    } catch {
      /* Session only. */
    }
    setDark(!dark);
  };
  return (
    <div className={dark ? 'zane night' : 'zane'}>
      <HelmetProvider>
        <Analytics />
        <ScrollToTop />
        <Helmet defer={false}>
          <title>Zane Lee</title>
          <meta
            name="description"
            content="Zhiyuan Li, Ph.D. candidate at ISCAS and UCAS. AI systems security, LLM agents and fuzz testing."
          />
        </Helmet>
      </HelmetProvider>
      <Header dark={dark} switchMode={switchMode} />
      <main className="z-wrap">
        <About />
        <News reveal={reveal} />
        <Publications
          filter={filter}
          setFilter={setFilter}
          query={query}
          setQuery={setQuery}
        />
        <Education />
        <Background reveal={reveal} />
      </main>
      <div className="z-wrap z-archive">
        <Link to="/about">Full profile</Link>
        <Link to="/publications">Publication archive</Link>
        <Link to="/honors">All honors</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <footer className="z-wrap">
        <div className="signature">
          <span>© Zhiyuan Li<span className="alias"> · Zane Lee</span></span>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
        <div className="lyric">
          “I’m sure we’re taller in another dimension.” <cite>— Frank Ocean</cite>
        </div>
        <a className="back-up" href="#about" aria-label="Back to top">
          <Glyph name="up" />
        </a>
      </footer>
    </div>
  );
};

const paperType = PropTypes.shape({
  authors: PropTypes.arrayOf(PropTypes.string).isRequired,
  title: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  venue: PropTypes.string.isRequired,
  abbr: PropTypes.string.isRequired,
  year: PropTypes.string.isRequired,
  url: PropTypes.string.isRequired,
  code: PropTypes.string,
  award: PropTypes.bool,
});
Heading.propTypes = { children: PropTypes.node.isRequired };
Header.propTypes = {
  dark: PropTypes.bool.isRequired,
  switchMode: PropTypes.func.isRequired,
};
News.propTypes = { reveal: PropTypes.func.isRequired };
Background.propTypes = { reveal: PropTypes.func.isRequired };
Citation.propTypes = { paper: paperType.isRequired };
Paper.propTypes = { paper: paperType.isRequired };
Publications.propTypes = {
  filter: PropTypes.string.isRequired,
  setFilter: PropTypes.func.isRequired,
  query: PropTypes.string.isRequired,
  setQuery: PropTypes.func.isRequired,
};

export default Index;
