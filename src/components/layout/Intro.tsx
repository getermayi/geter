import type { CSSProperties } from "react";

/**
 * Opening motion graphic, shown once per visit (pure CSS, no JS needed to run it).
 * A tiny inline script marks repeat visits / reduced-motion users with `.intro-seen`,
 * which hides it instantly. See the "Intro" block in globals.css.
 */
export function IntroScript() {
  return (
    <script>
      {`try{var d=document.documentElement;if(sessionStorage.getItem('gm_intro')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro-seen')}else{sessionStorage.setItem('gm_intro','1')}}catch(e){}`}
    </script>
  );
}

export function Intro() {
  const name = "Geter Mayi";
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-inner">
        <p className="intro-word">
          {name.split("").map((ch, i) => (
            <span key={i} style={{ "--i": i } as CSSProperties}>
              {ch === " " ? " " : ch}
            </span>
          ))}
          <span className="intro-dot" style={{ "--i": name.length } as CSSProperties}>
            .
          </span>
        </p>
        <p className="intro-tag">AI agents · Software · Apps · Growth</p>
      </div>
      <div className="intro-foot">
        <span className="intro-count" />
        <span>Itanagar, India</span>
      </div>
      <div className="intro-bar">
        <span />
      </div>
    </div>
  );
}
