import { useEffect, useRef, useState } from 'react';
import { typeCode } from './typing.js';

const demo = `fn Counter() {
  useState(Count, setCount, 0);
  derived Double = Count * 2;

  return (
    <button cue={() => setCount(Count + 1)}>
      {Count} x 2 = {Double}
    </button>
  );
}`;
const features = [
  ['Zero boilerplate', 'Koi import ya export default nahi. fn likho, component tayyar.'],
  ['Custom keywords', 'va, fn, useState, derived aur fetch pehle se built-in.'],
  ['Built-in routing', 'route, jump, guard, catch. Alag router nahi.'],
  ['API fetching', 'fetch ke saath loading, error aur pagination automatic.'],
  ['Smart events', 'cue likho, compiler sahi event khud lagata hai.'],
  ['Reactive state', 'useState, derived, Global aur Send ek hi jagah.'],
];

export default function Hero({ start, language = 'english' }) {
  const [n, setN] = useState(0);
  const code = useRef(null);
  const romanUrdu = language === 'roman-urdu';
  useEffect(() => typeCode([code.current]), []);
  return (
    <section className="hero">
      <div className="brand">
        <img src="/favicon/favicon-32x32.png" alt="" />
        <span>Turbex</span>
      </div>
      <p className="hero-kicker">{romanUrdu ? 'Web ke liye zyada clear tareeqa' : 'A clearer way to build for the web'}</p>
      <h1>{romanUrdu ? 'JavaScript ko HTML jaisa likhein' : 'Write JavaScript like HTML'}</h1>
      <p className="hero-lead">{romanUrdu ? 'Ek modern, simple frontend library jo aapka code clean aur aasaan rakhti hai.' : 'A modern, simple frontend library that keeps your code clean and approachable.'}</p>
      <a className="cta" href={start}>{romanUrdu ? 'Seekhna shuru karein' : 'Start learning'}</a>
      <div className="demo">
        <pre><code ref={code}>{demo}</code></pre>
        <div>
          <small>{romanUrdu ? 'Is ka nateeja (React mein simulate kiya hua)' : 'Result (simulated in React)'}</small>
          <button onClick={() => setN(n + 1)}>{n} x 2 = {n * 2}</button>
        </div>
      </div>
      <div className="cards">
        {features.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
      </div>
    </section>
  );
}
