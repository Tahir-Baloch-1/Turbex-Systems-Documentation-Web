import raw from './content.md?raw';

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const clean = s => s.replace(/[`*]/g, '').trim();

// Poora prompt paste ho to sirf SECTION 1 se design instructions tak ka hissa lo
const start = Math.max(raw.search(/^## SECTION 1:/m), 0);
const body = raw.slice(start).split(/^## (?:🎨|📌)/m)[0];

export const pages = body.split(/^## SECTION \d+:\s*/m).filter(s => s.trim()).flatMap(section => {
  const [head, ...rest] = section.split('\n');
  // "CORE KEYWORDS (..)" ko "Core Keywords" banao
  const group = clean(head).replace(/\s*\(.*\)$/, '').toLowerCase()
    .replace(/\b[a-z]/g, c => c.toUpperCase()).replace(/\b(Ui|Html|Css|Faq)\b/g, w => w.toUpperCase());
  return rest.join('\n').split(/^(?=### \d+\.\d+ )/m).filter(p => p.replace(/-{3}/g, '').trim()).map(part => {
    const sub = part.match(/^### \d+\.\d+ (.*)\n/);
    const title = sub ? clean(sub[1]) : group;
    let md = sub ? part.slice(sub[0].length) : part;
    // Home par hero aur cards pehle se hain, is liye comparison table se shuru karo
    const table = md.indexOf('**"Turbex vs React"');
    if (table > 0) md = md.slice(table);
    // AI ke liye likhe notes website par na dikhein
    md = md.replace(/ \((?:homepage|website) par[^)]*\)/g, '').replace(/ — Short paragraph/g, '');
    return { group, title, md, id: slug(sub ? `${group} ${title}` : group) };
  });
});
