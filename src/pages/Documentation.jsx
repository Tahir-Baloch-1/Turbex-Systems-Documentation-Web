import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { marked } from 'marked';
import { pages } from '../pages.js';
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
  const index = Math.max(pages.findIndex(page => page.id === pageId), 0);
  const page = pages[index];
  const [query, setQuery] = useState('');
  const [read, setRead] = useState(() => load('read', []));
  const [toc, setToc] = useState([]);
  const [menu, setMenu] = useState(false);
  const article = useRef(null);
  const html = useMemo(() => ({ __html: marked.parse(page?.md || '') }), [page]);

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
  const found = pages.filter(item => (item.title + item.md).toLowerCase().includes(q));
  const groups = [...new Set(found.map(item => item.group))];

  return (
    <div className="docs-layout">
      <aside className={`docs-nav ${menu ? 'open' : ''}`}>
        <progress max={pages.length} value={read.length} />
        <small>{read.length} / {pages.length} pages read</small>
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
        <small>Documentation &gt; {page.group}{page.title !== page.group && ` > ${page.title}`}</small>
        <h1>{page.title}</h1>
        <article ref={article} dangerouslySetInnerHTML={html} />
        <div className="pager">
          {index > 0 ? <Link to={`/docs/${pages[index - 1].id}`}>Previous: {pages[index - 1].title}</Link> : <span />}
          {index < pages.length - 1 && <Link to={`/docs/${pages[index + 1].id}`}>Next: {pages[index + 1].title}</Link>}
        </div>
      </main>
      <aside className="docs-toc">
        {toc.map(item => <button key={item.id} onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}>{item.text}</button>)}
      </aside>
    </div>
  );
}
