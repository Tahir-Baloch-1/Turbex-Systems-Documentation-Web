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

export default function Hero({ start }) {
  const [n, setN] = useState(0);
  const code = useRef(null);
  useEffect(() => typeCode([code.current]), []);
  return (
    <section className="hero">
      <div className="brand">
        <img src="/favicon/favicon-32x32.png" alt="" />
        <span>Turbex</span>
      </div>
      <p className="hero-kicker">A clearer way to build for the web</p>
      <h1>JavaScript ko HTML jaisa likho</h1>
      <p className="hero-lead">Ek modern, simple frontend library jo aapke code ko clean aur aasan rakhti hai.</p>
      <a className="cta" href={start}>Seekhna shuru karein</a>
      <div className="demo">
        <pre><code ref={code}>{demo}</code></pre>
        <div>
          <small>Is ka nateeja (React mein simulate kiya hua)</small>
          <button onClick={() => setN(n + 1)}>{n} x 2 = {n * 2}</button>
        </div>
      </div>
      <div className="cards">
        {features.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
      </div>
    </section>
  );
}
