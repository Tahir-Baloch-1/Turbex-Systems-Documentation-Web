import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { marked } from 'marked';
import { englishPages, pages } from '../pages.js';
import { highlight } from '../highlight.js';
import { typeCode } from '../typing.js';

marked.use({ renderer: { code: ({ text }) => `<pre><code>${highlight(text)}</code></pre>` } });

const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const save = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
};

export default function Documentation() {
  const { pageId } = useParams();
  const [language, setLanguage] = useState(() => load('documentation-language', 'english'));
  const [showLanguageModal, setShowLanguageModal] = useState(() => !localStorage.getItem('documentation-language'));
  const [query, setQuery] = useState('');
  const [read, setRead] = useState(() => load('read', []));
  const [toc, setToc] = useState([]);
  const [menu, setMenu] = useState(false);
  const article = useRef(null);
  const activePages = language === 'english' ? englishPages : pages;
  const index = Math.max(activePages.findIndex(page => page.id === pageId), 0);
  const page = activePages[index];
  const localizedMarkdown = useMemo(() => page?.md || '', [page]);
  const html = useMemo(() => ({ __html: marked.parse(localizedMarkdown) }), [localizedMarkdown]);

  const chooseLanguage = nextLanguage => {
    setLanguage(nextLanguage);
    save('documentation-language', nextLanguage);
    setShowLanguageModal(false);
  };

  useEffect(() => {
    if (!article.current || !page) return;
    document.title = `Turbex ${page.title} - Documentation`;
    setRead(previous => {
      const next = [...new Set([...previous, page.id])];
      save('read', next);
      return next;
    });
    const el = article.current;
    el.querySelectorAll('pre').forEach(pre => {
      if (pre.querySelector('button')) return;
      const text = pre.innerText;
      const button = document.createElement('button');
      button.textContent = 'Copy';
      button.onclick = () => navigator.clipboard.writeText(text).then(() => { button.textContent = 'Copied'; });
      pre.appendChild(button);
    });
    setToc([...el.querySelectorAll('h3, p > strong:only-child')].map((heading, i) => {
      heading.id = `h${i}`;
      return { id: heading.id, text: heading.textContent };
    }));
    scrollTo(0, 0);
    return typeCode(el.querySelectorAll('pre code'));
  }, [page]);

  const q = query.toLowerCase();
  const found = activePages.filter(item => (item.title + item.md).toLowerCase().includes(q));
  const groups = [...new Set(found.map(item => item.group))];

  return (
    <div className="docs-layout">
      {showLanguageModal && (
        <div className="language-modal-backdrop" role="presentation">
          <section className="language-modal" role="dialog" aria-modal="true" aria-labelledby="language-title">
            <p className="eyebrow">Documentation language</p>
            <h2 id="language-title">Choose how you want to learn</h2>
            <p>English is selected by default. You can switch to Roman Urdu at any time.</p>
            <div className="language-options">
              <button className={language === 'english' ? 'selected' : ''} onClick={() => chooseLanguage('english')}>
                <strong>English</strong><span>Read documentation in English</span>
              </button>
              <button className={language === 'roman-urdu' ? 'selected' : ''} onClick={() => chooseLanguage('roman-urdu')}>
                <strong>Roman Urdu</strong><span>Roman Urdu mein documentation parhein</span>
              </button>
            </div>
          </section>
        </div>
      )}
      <aside className={`docs-nav ${menu ? 'open' : ''}`}>
        <progress max={activePages.length} value={read.length} />
        <small>{read.length} / {activePages.length} pages read</small>
        <input type="search" placeholder="Search documentation" value={query} onChange={event => setQuery(event.target.value)} />
        {groups.map(group => (
          <details key={group} open={Boolean(q) || group === page.group}>
            <summary>{group}</summary>
            {found.filter(item => item.group === group).map(item => (
              <Link key={item.id} className={item.id === page.id ? 'active' : ''} to={`/docs/${item.id}`}>{item.title}</Link>
            ))}
          </details>
        ))}
      </aside>
      <main className="docs-main">
        <button className="docs-menu" onClick={() => setMenu(!menu)}>Documentation Menu</button>
        <div className="language-switch" aria-label="Documentation language">
          <button className={language === 'english' ? 'active' : ''} onClick={() => chooseLanguage('english')}>English</button>
          <button className={language === 'roman-urdu' ? 'active' : ''} onClick={() => chooseLanguage('roman-urdu')}>Roman Urdu</button>
        </div>
        <small>Documentation &gt; {page.group}{page.title !== page.group && ` > ${page.title}`}</small>
        <h1>{page.title}</h1>
        <article ref={article} dangerouslySetInnerHTML={html} />
        <div className="pager">
          {index > 0 ? <Link to={`/docs/${activePages[index - 1].id}`}>Previous: {activePages[index - 1].title}</Link> : <span />}
          {index < activePages.length - 1 && <Link to={`/docs/${activePages[index + 1].id}`}>Next: {activePages[index + 1].title}</Link>}
        </div>
      </main>
      <aside className="docs-toc">
        {toc.map(item => <button key={item.id} onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}>{item.text}</button>)}
      </aside>
    </div>
  );
}
