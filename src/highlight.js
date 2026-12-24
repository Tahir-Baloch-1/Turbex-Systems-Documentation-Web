const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const token = /(\/\/.*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|`[^`]*`)|(<\/?[A-Za-z][\w-]*|\/?>)|\b(va|fn|useState|derived|fetch|loop|cue|mount|cleanup|watch|grab|Global|Send|return|as)\b|\b(\d+(?:\.\d+)?|true|false|null)\b/g;
const kinds = ['com', 'str', 'tag', 'key', 'num'];
export function highlight(code) {
  let out = '', last = 0;
  for (const m of code.matchAll(token)) {
    const kind = kinds[m.slice(1).findIndex(Boolean)];
    out += esc(code.slice(last, m.index)) + `<span class="${kind}">${esc(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  return out + esc(code.slice(last));
}
