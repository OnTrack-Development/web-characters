/*
  Characters: people, animals and scenes for any web page. One file, no libraries, nothing loaded from outside.

    <div id="scene" style="height: 420px"></div>
    <script src="characters.js"></script>
    <script>Characters.mount("#scene", { people: ["translator", "tourist"], animals: { cat: 2 }, scenes: ["tourist", "chat"] });</script>

  Make the settings with index.html (the generator), and see guide.html for everything else.
  The order in this file: 1 drawings, 2 characters, 3 what they say, 4 styles, 5 the engine, 6 the scenes, 7 mount.
  No flag, emblem or symbol of any country, army, religion or party in any drawing or line here: please keep it so.
*/
(function charactersFile() {
  /* Characters. MIT License, Copyright (c) 2026 OnTrack Development. https://github.com/OnTrack-Development/web-characters */
  "use strict";
  const rnd = (a, b) => a + Math.random() * (b - a), any = (list) => list[Math.floor(Math.random() * list.length)], clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const mix = (list) => { const l = [...list]; for (let i = l.length; i-- > 1;) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const times = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const safe = (c, d) => (/^#[0-9a-f]{3,8}$/i.test(c ?? "") ? c : d);       // only a plain colour may reach a drawing
  const shade = (c, by) => {                                               // the same colour, darker (by < 0) or lighter
    const h = c.length < 6 ? [...c.slice(1, 4)].map((x) => x + x).join("") : c.slice(1, 7);
    return `#${[0, 2, 4].map((i) => { const v = parseInt(h.slice(i, i + 2), 16); return Math.round(by < 0 ? v * (1 + by) : v + (255 - v) * by).toString(16).padStart(2, "0"); }).join("")}`;
  };

  /* ==================== 1. Drawings ==================== */
  const O = 'stroke="var(--out)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  const ink = (d, w = 2, c = "var(--out)") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const rows = (n, f) => times(n, f).join("");
  const thick = (d, c, w = 5.5) => ink(d, w + 4.5) + ink(d, w, c);
  const MOUTH = '<ellipse class="mouth" cx="63" cy="47" rx="4" ry="2.8" fill="#7a0c11"/>';
  const LOOK = {
    body: {
      thin: (c) => `<rect x="32" y="56" width="35" height="43" rx="15" fill="${c}" ${O}/>`,
      wide: (c) => `<path d="M35 62q3-7 13-7 12 0 16 7 9 9 9 22 0 15-14 15H41q-11 0-11-13 0-14 5-24z" fill="${c}" ${O}/>`,
      dress: (c) => `<path d="M37 60q12-7 26 0 1 16 11 45-24 9-48 0 9-25 11-45z" fill="${c}" ${O}/>`,
      coat: (c) => `<path d="M34 62q14-10 32 0l6 48q-20 5-43 0z" fill="${c}" ${O}/><path d="M50 58l6 14v38" fill="none" ${O}/><path d="M59 90h9" ${O}/>`,
      suit: (c) => `<rect x="31" y="56" width="37" height="45" rx="13" fill="${c}" ${O}/><path d="M46 57h15l-6 21z" fill="#fff" stroke="var(--out)" stroke-width="1.5"/><path d="M53 60h5l1 11-3 5-3-5z" fill="#c81d24"/>`,
    },
    hair: {
      none: () => "",
      short: (c) => `<path d="M29 37q-2-23 21-23 20 0 21 15-9-5-17-4-12 1-16 5 0 6-3 8z" fill="${c}" ${O}/>`,
      curly: (c) => `<g fill="${c}" ${O}><circle cx="33" cy="26" r="8"/><circle cx="41" cy="17" r="8.5"/><circle cx="53" cy="14" r="8.5"/><circle cx="64" cy="19" r="8"/><circle cx="31" cy="35" r="5.5"/></g><path d="M34 25h30v3H34z" fill="${c}"/>`,
      spiky: (c) => `<path d="M29 36l-5-9 8-1-3-11 10 5 2-12 9 8 7-9 5 10 10-4-3 11 5 5q-10-3-18-3-13 1-18 5 0 5-3 7z" fill="${c}" ${O}/>`,
      sides: (c) => `<path d="M29 41q-3-13 5-17 3 7 2 15z" fill="${c}" ${O}/>`,
      long: (c) => LOOK.hair.short(c), bun: (c) => LOOK.hair.short(c), ponytail: (c) => LOOK.hair.short(c),
    },
    behind: {
      long: (c) => `<path d="M28 34Q27 13 50 13q18 1 20 16l-22 8q3 22-1 33-14 7-24-3 6-14 5-33z" fill="${c}" ${O}/>`,
      bun: (c) => `<circle cx="31" cy="15" r="10" fill="${c}" ${O}/>`,
      ponytail: (c) => `<path d="M34 24q-25-3-23 31 11-3 12-14 5-6 13-8z" fill="${c}" ${O}/>`,
    },
    hat: {
      none: () => "",
      helmet: (c) => `<path d="M28 27a22 22 0 0 1 44 0z" fill="${c}" ${O}/><path d="M46 6h8v20h-8z" fill="${shade(c, 0.7)}" ${O}/>${thick("M25 27h57", c, 3.5)}`,
      cap: (c) => `<path d="M29 29a21 21 0 0 1 42 0z" fill="${c}" ${O}/>${thick("M62 28h22", c, 3.5)}`,
      straw: (c) => `<ellipse cx="50" cy="22" rx="33" ry="7" fill="${c}" ${O}/><path d="M34 21Q36 2 50 2t16 19z" fill="${c}" ${O}/><path d="M34 17h32" stroke="${shade(c, -0.35)}" stroke-width="4"/>`,
      chef: (c) => `<path d="M34 26V14q-10-2-7-11 5-8 13-3 4-7 12-6 8 0 11 6 9-3 12 5 1 8-8 9v12z" fill="${c}" ${O}/><path d="M34 21h33" stroke="${shade(c, -0.2)}" stroke-width="2.5"/>`,
      beanie: (c) => `<path d="M29 28Q29 6 50 6t21 22z" fill="${c}" ${O}/><path d="M27 23h46v8H27z" fill="${shade(c, 0.35)}" ${O}/><circle cx="50" cy="5" r="5" fill="${shade(c, 0.35)}" ${O}/>`,
      party: (c) => `<path d="M34 22L52-8l15 30q-16 6-33 0z" fill="${c}" ${O}/><path d="M41 11l20 1M46 2l11 1" stroke="#fff" stroke-width="3"/><circle cx="52" cy="-8" r="5" fill="#f2c14e" ${O}/>`,
      graduate: (c) => `<path d="M32 18v10q18 7 36 0V18z" fill="${c}" ${O}/><path d="M50 2l36 12-36 12-36-12z" fill="${c}" ${O}/><path d="M50 14l27 4v12" fill="none" stroke="#f2c14e" stroke-width="2.5"/><circle cx="77" cy="32" r="3.5" fill="#f2c14e"/>`,
    },
    beard: {
      none: () => MOUTH,
      tache: (c) => `${MOUTH}<path d="M52 44q5-5 10-1 5-4 10 1-5 1-10-1-5 2-10 1z" fill="${c}"/>`,
      big: (c) => `${MOUTH}<path d="M47 45q2-7 9-6 4 0 6 2 2-2 6-2 7-1 9 6-5-3-9-1-3 1-6-1-3 2-6 1-4-2-9 1z" fill="${c}" stroke="var(--out)" stroke-width="1.5"/>`,
      full: (c) => `<path d="M33 40q3 17 18 17 17 0 19-15-9 4-19 1-9 3-18-3z" fill="${c}"/>${MOUTH}`,
      smile: () => '<path class="mouth" d="M57 45q6 7 12 0-1 7-6 7t-6-7z" fill="#7a0c11" stroke="var(--out)" stroke-width="1.5"/>',
    },
    glasses: {
      none: () => "",
      round: () => `<g fill="#fff" fill-opacity="0.35" ${O}><circle cx="54.5" cy="36" r="7"/><circle cx="69" cy="36" r="6.5"/></g><path d="M47 35l-9 1" ${O}/>`,
      square: () => `<g fill="#fff" fill-opacity="0.35" ${O}><rect x="47" y="30" width="14" height="12" rx="3"/><rect x="63.5" y="30" width="12" height="12" rx="3"/></g><path d="M47 34l-9 2" ${O}/>`,
      sun: () => `<path d="M46 31h31v5q-1 7-7 7t-7-7h-2q-1 7-7 7-8 0-8-8z" fill="#22242a" ${O}/><path d="M46 33l-8 2" ${O}/>`,
    },
    /* What a person wears besides the clothes: "neck" goes on the body, "head" on the head, "back" behind it all */
    gear: {
      headset: { head: `<path d="M33 37a18 20 0 0 1 33-13" fill="none" stroke="var(--out)" stroke-width="7"/><path d="M33 37a18 20 0 0 1 33-13" fill="none" stroke="#5a5f69" stroke-width="3"/><rect x="30" y="31" width="11" height="15" rx="5" fill="#c81d24" ${O}/><path d="M36 46q3 11 19 8" fill="none" ${O}/><circle cx="57" cy="53" r="3" fill="#2a2c33"/>` },
      headphones: { head: `<path d="M34 37Q30 13 50 12t19 14" fill="none" stroke="var(--out)" stroke-width="8"/><path d="M34 37Q30 13 50 12t19 14" fill="none" stroke="#f2c14e" stroke-width="3.5"/><rect x="28" y="29" width="14" height="19" rx="6" fill="#f2c14e" ${O}/>` },
      tie: { neck: `<path d="M50 59h9l-2 7 4 17-6 7-6-7 3-17z" fill="#c81d24" ${O}/>` },
      bow: { neck: `<path d="M54 63l-12-6v12zM54 63l12-6v12z" fill="#c81d24" ${O}/><circle cx="54" cy="63" r="3.5" fill="#c81d24" ${O}/>` },
      scarf: { neck: `<path d="M34 58q18 9 34-1l1 8q-18 9-35 1z" fill="#e07b2c" ${O}/><path d="M58 65l3 23h9l-3-25z" fill="#e07b2c" ${O}/>` },
      stethoscope: { neck: `<path d="M41 59q0 20 10 20t9-20M51 79v7" fill="none" stroke="#3a3d44" stroke-width="3.5" stroke-linecap="round"/><circle cx="51" cy="89" r="5" fill="#b9bec7" ${O}/>` },
      apron: { neck: `<path d="M42 58l1 14h16l1-14M38 72h28l3 34H34z" fill="#fffaf2" ${O}/><path d="M43 85h17v9H43z" fill="none" stroke="var(--out)" stroke-width="1.5"/>` },
      badge: { neck: `<path d="M41 58l9 20 9-20" fill="none" stroke="#3c86c4" stroke-width="3"/><rect x="43" y="77" width="15" height="18" rx="2" fill="#fff" ${O}/><circle cx="50.5" cy="83" r="3" fill="#c98d61"/><path d="M46 91h9" stroke="var(--out)" stroke-width="1.5"/>` },
      camera: { neck: `<path d="M39 58l8 18M64 58l-6 18" stroke="#3a3d44" stroke-width="3"/><rect x="40" y="74" width="28" height="19" rx="4" fill="#3a3d44" ${O}/><circle cx="55" cy="83.5" r="6.5" fill="#a9dce8" ${O}/><path d="M43 74v-4h7v4" fill="#3a3d44" ${O}/>` },
      vest: { neck: `<path d="M34 60l9-3 4 42h-9q-7-2-7-13zM66 60l-7-3-3 42h7q7-2 7-13z" fill="#e07b2c" ${O}/><path d="M32 80h14M57 80h13" stroke="#ffe9a8" stroke-width="4"/>` },
      backpack: { back: `<rect x="14" y="56" width="26" height="42" rx="10" fill="#8f623e" ${O}/><path d="M16 76h18" ${O}/>`, neck: '<path d="M39 58q6 14 2 30" fill="none" stroke="#6d4829" stroke-width="4.5"/>' },
    },
    /* In the hand. Drawn around 0,0, the middle of the hand */
    hold: {
      none: () => "",
      stick: () => `<g class="hang">${thick("M-4-14l15 62", "#c98f4a")}</g>`,
      book: () => `<path d="M-3-17h25v31H-3z" fill="#a3141a" ${O}/><path d="M2-17v31" stroke="var(--out)" stroke-width="1.5"/><path d="M7-9h10M7-3h10" stroke="#f2c14e" stroke-width="2.5"/>`,
      dictionary: () => `<path d="M9 8Q0 2-15 5v-22q15-3 24 3 9-6 24-3V5Q18 2 9 8z" fill="#fffaf2" ${O}/><path d="M9-13V8M-10-10q8-1 14 2M-10-4q8-1 14 2M28-10q-8-1-14 2M28-4q-8-1-14 2" fill="none" stroke="var(--out)" stroke-width="1.5"/>`,
      papers: () => `<path d="M-2-20l22 3-4 30-22-3z" fill="#fff" ${O}/><path d="M3-13l12 2M2-7l12 2M1-1l8 1" stroke="#8a8f98" stroke-width="2.5"/>`,
      pen: () => `<path d="M-3 6l3-9L12-24l6 4L6 1z" fill="#c81d24" ${O}/><path d="M-3 6l3-9 6 4z" fill="#f3e2c4" stroke="var(--out)" stroke-width="1.5"/>`,
      stamp: () => `<path d="M2-4h9v-9a6.5 6.5 0 1 0-9 0z" fill="#8f623e" ${O}/><path d="M-6-4h25v9H-6z" fill="#a5713f" ${O}/><path d="M-5 8h23" stroke="#c81d24" stroke-width="4"/>`,
      laptop: () => `<path d="M-8 4h30l6 5H-12z" fill="#b9bec7" ${O}/><path d="M-5-16h26V4H-5z" fill="#3a3d44" ${O}/><path d="M-1-11h13M-1-6h18M-1-1h9" stroke="#8fd3ff" stroke-width="2"/>`,
      mic: () => `${thick("M0 6l6-16", "#3a3d44", 4)}<circle cx="8" cy="-16" r="7" fill="#b9bec7" ${O}/><path d="M3-18l9 5M4-13l8-6" stroke="var(--out)" stroke-width="1.2"/>`,
      phone: () => `<rect x="-3" y="-18" width="14" height="25" rx="3" fill="#2a2c33" ${O}/><path d="M0-14h8V2H0z" fill="#8fd3ff"/>`,
      cup: () => `<path d="M-4-12h18l-2 17H-2z" fill="#fff" ${O}/><path d="M14-8q8 0 6 6-2 4-7 3" fill="none" ${O}/><path d="M2-16q-3-4 0-8M8-16q-3-4 0-8" stroke="#b9bec7" stroke-width="2" fill="none"/>`,
      box: () => `<path d="M-10-20h34V8h-34z" fill="#c98f4a" ${O}/><path d="M3-20h8v11H3z" fill="#ecd2a4" stroke="var(--out)" stroke-width="1.5"/><path d="M-5 2h9" stroke="var(--out)" stroke-width="2"/>`,
      briefcase: () => `<path d="M3-1v-6h12v6" fill="none" ${O}/><rect x="-8" y="-1" width="34" height="23" rx="4" fill="#6d3b1f" ${O}/><path d="M-8 9h34" stroke="var(--out)" stroke-width="2"/><path d="M6 7h6v5H6z" fill="#f2c14e"/>`,
      plan: () => `<path d="M-12-16h38V8h-38z" fill="#3c6fa8" ${O}/><path d="M-7 3v-14h28V3zM4 3v-7M11-11v5" fill="none" stroke="#cfe2f5" stroke-width="1.8"/>`,
      pan: () => `${thick("M-2 0h14", "#8a4b2a", 4)}<path d="M10-8h28l-4 13q-10 4-20 0z" fill="#4a4e57" ${O}/>`,
      spanner: () => `<path d="M-4 7L10-12q-3-9 4-14l1 8 7 2 5-6q3 10-6 13-3 1-6 0L2 11q-4 2-6-4z" fill="#b9bec7" ${O}/>`,
      umbrella: () => `${ink("M4 8V-34", 5)}<path d="M-26-30Q-20-58 4-58t30 28q-5-6-10 0-5-6-10 0-5-6-10 0-5-6-10 0-5-6-10 0-5-6-10 0z" fill="#c81d24" ${O}/>`,
      flowers: () => `<path d="M-6-8h22L8 12H2z" fill="#f4c6cf" ${O}/><g ${O}><circle cx="-3" cy="-16" r="6" fill="#e0353c"/><circle cx="6" cy="-21" r="6.5" fill="#f2c14e"/><circle cx="14" cy="-14" r="6" fill="#8779bd"/></g>`,
      sign: () => `${thick("M4 10V-22", "#c98f4a", 4)}<rect x="-18" y="-50" width="44" height="28" rx="3" fill="#fffaf2" ${O}/><path d="M-10-41h28M-10-34h20" stroke="#8a8f98" stroke-width="3"/>`,
    },
  };
  const PERSON = (l) => {
    const c = safe(l.shirt, "#44709f"), skin = safe(l.skin, "#e6b48a"), hair = safe(l.hairColor, "#1c1413"), hat = safe(l.hatColor, "#f2c14e"), legs = safe(l.legs, "#4b5468"), gear = (l.gear ?? []).map((g) => LOOK.gear[g]).filter(Boolean);
    const arm = shade(c, 0.16), far = shade(c, -0.28), part = (kind, name, ...more) => (LOOK[kind][name] ?? LOOK[kind][Object.keys(LOOK[kind])[0]])(...more), has = LOOK.hold[l.hold] && l.hold !== "none";
    const leg = (n, x) => `<g class="limb leg-${n}">${thick(`M${x} 94v26h8`, legs, 7.5)}</g>`, face = l.alien
      ? `<ellipse cx="52" cy="36" rx="6.5" ry="9" fill="#140304" transform="rotate(-14 52 36)"/><ellipse cx="67" cy="36" rx="5.5" ry="9" fill="#140304" transform="rotate(14 67 36)"/><circle cx="54" cy="32" r="2" fill="#fff"/><circle cx="68" cy="32" r="2" fill="#fff"/>${MOUTH}`
      : `<g class="eyes" fill="var(--out)"><ellipse cx="55" cy="36" rx="2.6" ry="3.6"/><ellipse cx="68" cy="36" rx="2.6" ry="3.6"/>${l.lashes ? '<path d="M52 33l-3-3M54.5 32l-1.5-4M71 33l3-3" stroke="var(--out)" stroke-width="1.8" stroke-linecap="round"/>' : ""}</g><path class="brow" d="M51 27l7 0M65 27l7 0" stroke="var(--out)" stroke-width="3" stroke-linecap="round"/>`;
    return `<svg viewBox="0 0 100 130" aria-hidden="true">${gear.map((g) => g.back ?? "").join("")}
      <g class="head">${LOOK.behind[l.hair]?.(hair) ?? ""}</g>
      <g class="limb arm-a">${ink("M39 68l-7 21", 14)}${ink("M39 68l-7 21", 9, far)}<circle cx="31" cy="92" r="5.5" fill="${skin}" ${O}/></g>
      ${leg("a", 43)}${leg("b", 54)}${part("body", l.body, c)}${gear.map((g) => g.neck ?? "").join("")}
      <g class="head"><circle cx="50" cy="36" r="20" fill="${skin}" ${O}/>${face}${l.alien ? "" : part("beard", l.beard, hair) + part("glasses", l.glasses)}
        ${l.alien ? `<path d="M42 17L36 2M58 17L66 2" stroke="var(--out)" stroke-width="3" stroke-linecap="round"/><circle cx="36" cy="2" r="4.5" fill="#f2c14e" ${O}/><circle cx="66" cy="2" r="4.5" fill="#f2c14e" ${O}/>` : `<circle cx="37" cy="38" r="4" fill="${skin}" ${O}/>${part("hair", l.hair, hair)}${part("hat", l.hat, hat)}`}${gear.map((g) => g.head ?? "").join("")}
        <g class="hurt"><ellipse cx="68" cy="36" rx="7" ry="7.5" fill="#6b3f78" opacity="0.75"/><ellipse cx="68" cy="36" rx="2.6" ry="1.3" fill="var(--out)"/>${thick("M42 23l13 7", "#f3e2c4")}</g></g>
      <g class="limb arm-b">${has ? `<g class="item"><g transform="translate(66 92)">${LOOK.hold[l.hold]()}</g></g>` : ""}${ink("M60 68l5 21", 14)}${ink("M60 68l5 21", 9, arm)}<circle cx="66" cy="92" r="5.5" fill="${skin}" ${O}/></g></svg>`;
  };

  const paw = (c, x, tint) => `<path class="limb leg-${c}" d="M${x} 50v14" stroke="${tint}" stroke-width="7" stroke-linecap="round"/>`;
  const CAT = ({ a, b, m = "", face = a, tail = a, eye = "#140304" }) => `<svg viewBox="0 0 92 68">
    <path class="tail" d="M16 42Q2 34 8 14" fill="none" stroke="${tail}" stroke-width="7" stroke-linecap="round"/>${paw("a", 24, b)}${paw("c", 48, b)}
    <rect x="13" y="30" width="52" height="25" rx="12.5" fill="${a}"/>${m === "patch" ? '<path d="M20 31q10-4 14 5-2 9-11 7-8-5-3-12z" fill="#e8984e"/><path d="M42 30h12q4 8-4 11-9 0-8-11z" fill="#2a2c33"/>' : m ? `<path d="M27 31v8M36 31v10M45 31v8" stroke="${m}" stroke-width="3.5" stroke-linecap="round"/>` : ""}
    ${paw("b", 32, a)}${paw("d", 56, a)}<path d="M56 20l1-14 11 8zM82 20l-1-14-11 8z" fill="${tail}" stroke="${tail}" stroke-width="3" stroke-linejoin="round"/><circle cx="69" cy="28" r="15" fill="${a}"/>${face === a ? "" : `<ellipse cx="71" cy="31" rx="9" ry="8" fill="${face}"/>`}
    <g class="eyes" fill="${eye}"><ellipse cx="65" cy="26" rx="2.6" ry="3.6"/><ellipse cx="77" cy="26" rx="2.6" ry="3.6"/></g>
    <path d="M69.5 31h4l-2 2.5z" fill="#c0474d"/><ellipse class="mouth" cx="71.5" cy="36" rx="2" ry="1.3" fill="#7a0c11"/><path d="M58 31l-9-2M58 34l-9 2M84 31l7-2M84 34l7 2" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></svg>`;
  const DOG = ({ a, b, ear }) => `<svg viewBox="0 0 92 68"><path class="tail" d="M16 38Q6 26 12 14" fill="none" stroke="${a}" stroke-width="7" stroke-linecap="round"/>${paw("a", 24, b)}${paw("c", 48, b)}<rect x="13" y="28" width="50" height="24" rx="11" fill="${a}"/><path d="M26 28h14q4 10-6 12-10 0-8-12z" fill="${b}"/>${paw("b", 32, a)}${paw("d", 56, a)}<circle cx="66" cy="24" r="14" fill="${a}"/><path d="M68 22h18q6 2 5 8-2 6-12 6H68z" fill="${a}"/><circle cx="89" cy="24" r="4" fill="#140304"/><path d="M56 12q-8 4-6 22 8 4 11-6l2-14z" fill="${ear}"/><path d="M52 40l20 2" stroke="#c81d24" stroke-width="5" stroke-linecap="round"/><g class="eyes" fill="#140304"><ellipse cx="71" cy="20" rx="2.6" ry="3.6"/></g><ellipse class="mouth" cx="78" cy="33" rx="5" ry="2" fill="#7a0c11"/><path d="M76 34q1 10 7 8 3-3 0-9z" fill="#e8776f"/><path d="M72 32l3 5 3-5 3 5 3-5" fill="#fff"/></svg>`;
  const SHEEP = ({ wool = "#fbf6ec", skin = "#4a3d38" }) => `<svg viewBox="0 0 92 68">${paw("a", 28, skin)}${paw("c", 48, skin)}${paw("b", 34, skin)}${paw("d", 54, skin)}<g fill="${wool}" stroke="var(--out)" stroke-width="2"><circle cx="18" cy="36" r="10"/><circle cx="27" cy="24" r="11"/><circle cx="43" cy="20" r="12"/><circle cx="57" cy="28" r="11"/><circle cx="54" cy="44" r="10"/><circle cx="38" cy="48" r="10"/><circle cx="24" cy="46" r="9"/></g><ellipse cx="39" cy="34" rx="22" ry="15" fill="${wool}"/><path d="M64 14q16-4 20 14 1 14-9 14-14-2-14-16z" fill="${skin}"/><path d="M64 20q-12-2-12 6 8 6 14 0z" fill="${skin}"/><circle cx="68" cy="13" r="8" fill="${wool}" stroke="var(--out)" stroke-width="2"/><g class="eyes" fill="#fff"><ellipse cx="74" cy="25" rx="3" ry="4"/></g><circle cx="75" cy="26" r="1.5"/><ellipse class="mouth" cx="78" cy="37" rx="3" ry="1.5" fill="#e8776f"/></svg>`;
  const DUCKLING = ({ a = "#f2c14e", b = "#e07b2c" }) => `<svg viewBox="0 0 92 68" aria-hidden="true">${paw("a", 34, b)}${paw("d", 46, b)}<path d="M8 34q10 4 17-3 9-7 24-4 6-4 3-10-4-17 14-18 18 0 16 17-1 8-7 12 8 9 4 18-7 12-34 12Q9 58 8 34z" transform="translate(0 3)" fill="${a}" ${O}/><path d="M80 18l12 4-12 5q-3-4 0-9z" fill="${b}" ${O}/><path d="M32 40q11-4 20 1-4 10-13 9-7-2-7-10z" fill="${shade(a, -0.12)}" ${O}/><g class="eyes" fill="#140304"><ellipse cx="70" cy="17" rx="2.6" ry="3.4"/></g><ellipse class="mouth" cx="84" cy="26" rx="2.5" ry="1" fill="#7a0c11"/></svg>`;
  const BEASTS = {
    cat: { w: 80, h: 59, max: 10, draw: (l) => CAT(l), sound: "meow", looks: [
      { a: "#e8984e", b: "#c97a33", m: "#b8641f" }, { a: "#f3d060", b: "#d3ab35", m: "#c49a22" }, { a: "#7f9ab8", b: "#5f7b9a", eye: "#f7e07a" }, { a: "#3a3437", b: "#241f22", eye: "#9fe07a" }, { a: "#f7f3ec", b: "#d8d1c5", m: "patch" },
      { a: "#a9a39f", b: "#85807c", m: "#6b6663" }, { a: "#efe0c8", b: "#6b4b3a", face: "#6b4b3a", tail: "#6b4b3a", eye: "#8fd3ff" }, { a: "#8f623e", b: "#6d4829", m: "#50331b" }, { a: "#fffdf9", b: "#dcd6cc", eye: "#3c86c4" }] },
    dog: { w: 104, h: 77, max: 6, draw: (l) => DOG(l), sound: "bark", looks: [{ a: "#a5713f", b: "#7d5128", ear: "#5a3a22" }, { a: "#e9dcc4", b: "#c98f4a", ear: "#8f623e" }, { a: "#3a3437", b: "#6b6663", ear: "#241f22" }, { a: "#c9c2b6", b: "#8a8f98", ear: "#5a5f69" }] },
    sheep: { w: 100, h: 74, max: 8, draw: (l) => SHEEP(l), sound: "baa", looks: [{}, { wool: "#f0e2c8" }, {}, { wool: "#6b5a52", skin: "#241f22" }, {}, { wool: "#f7f0e4", skin: "#c98d61" }] },
    duck: { w: 62, h: 46, max: 8, draw: (l) => DUCKLING(l), sound: "quack", looks: [{}, { a: "#fffdf6" }, { a: "#e8c15a" }, { a: "#9c8a6e" }] },
    alien: { w: 88, h: 114, max: 5, person: true, sound: "talk", looks: times(5, (i) => ({ alien: true, body: "thin", skin: ["#8fd67a", "#a5e08a", "#74c98f", "#9ad0e0", "#c9a5e0"][i], shirt: ["#7a5fb0", "#3f8f86", "#b3476b", "#e07b2c", "#44709f"][i], legs: "#5a5f69", voice: 420 + i * 40 })) },
  };

  const THINGS = {
    brick: [46, 26, `<svg viewBox="0 0 46 26"><rect x="3" y="3" width="40" height="20" rx="3" fill="#b9512f" ${O}/><path d="M4 13h38M18 4v9M29 13v9" stroke="#8c3a20" stroke-width="2.5"/></svg>`],
    spanner: [60, 24, `<svg viewBox="0 0 60 24"><path d="M4 7q7-6 14 1h26q5-6 13-3l-7 5v4l7 5q-8 3-13-3H18Q11 23 4 17l8-3v-4z" fill="#b9bec7" ${O}/></svg>`],
    tomato: [32, 32, `<svg viewBox="0 0 32 32"><circle cx="16" cy="18" r="12" fill="#e0353c" ${O}/><path d="M10 8q6 5 12 0-3-1-5 0l-1-5-1 5q-2-1-5 0z" fill="#3d7a55"/></svg>`],
    keys: [54, 28, `<svg viewBox="0 0 54 28"><rect x="3" y="4" width="48" height="20" rx="4" fill="#f0ece4" ${O}/><path d="M9 10h36M9 14h36M15 19h24" stroke="#8a8f98" stroke-width="2.5" stroke-dasharray="4 3"/></svg>`],
    pan: [66, 30, `<svg viewBox="0 0 66 30">${thick("M36 13h26", "#8a4b2a", 4.5)}<path d="M3 8h36l-4 17q-14 5-28 0z" fill="#4a4e57" ${O}/></svg>`],
    chair: [48, 66, `<svg viewBox="0 0 48 66"><path d="M9 10h4M9 20h4" ${O}/>${thick("M9 4v58M39 36v26M9 36h30", "#c98f4a")}</svg>`],
    table: [104, 60, `<svg viewBox="0 0 104 60">${thick("M18 16v40M86 16v40", "#a86f36", 6)}<rect x="3" y="4" width="98" height="14" rx="4" fill="#c98f4a" ${O}/></svg>`],
    fridge: [62, 108, `<svg viewBox="0 0 62 108"><rect x="4" y="4" width="54" height="98" rx="7" fill="#dfe6ea" ${O}/><path d="M4 40h54M14 20v11M14 50v20" stroke="var(--out)" stroke-width="3.5" stroke-linecap="round"/><path d="M38 12h10M38 17h7" stroke="#c81d24" stroke-width="3" stroke-linecap="round"/></svg>`],
    paper: [40, 50, `<svg viewBox="0 0 40 50"><path d="M3 3h26l8 8v36H3z" fill="#fff" ${O}/><path d="M9 15h16M9 23h21M9 31h21M9 39h12" stroke="#8a8f98" stroke-width="2.5"/></svg>`],
    stamped: [40, 50, `<svg viewBox="0 0 40 50"><path d="M3 3h26l8 8v36H3z" fill="#fff" ${O}/><path d="M9 13h16M9 20h21" stroke="#8a8f98" stroke-width="2.5"/><g transform="rotate(-14 22 34)" fill="none" stroke="#c81d24"><rect x="9" y="26" width="25" height="15" rx="3" stroke-width="2.5"/><path d="M15 33l4 4 8-8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`],
    box: [56, 46, `<svg viewBox="0 0 56 46"><path d="M3 3h50v40H3z" fill="#c98f4a" ${O}/><path d="M22 3h12v15H22z" fill="#ecd2a4" stroke="var(--out)" stroke-width="1.5"/><path d="M9 36h13" stroke="var(--out)" stroke-width="2.5"/></svg>`],
    fish: [58, 34, `<svg viewBox="0 0 58 34"><path d="M3 17Q18-3 40 17 18 37 3 17zM39 17L56 5v24z" fill="#7f9ab8" ${O}/><circle cx="13" cy="14" r="2.5"/></svg>`],
    bone: [58, 26, `<svg viewBox="0 0 58 26"><path d="M12 9h34q-1-8 6-7 5 2 3 8 3 9-4 12-6 0-6-6H12q0 7-6 6-6-3-3-11-2-9 4-9 6 0 5 7z" fill="#fffaf2" ${O}/></svg>`],
    tea: [44, 48, `<svg viewBox="0 0 44 48"><path d="M14 4q-5 5 0 10M24 4q-5 5 0 10" fill="none" stroke="#b9bec7" stroke-width="2.5" stroke-linecap="round"/><path d="M8 18h26l-3 24H11z" fill="#a83c12" ${O}/><path d="M8 18h26l-1 7H9z" fill="#fffaf2" opacity="0.7"/><path d="M4 45h34" stroke="var(--out)" stroke-width="5" stroke-linecap="round"/></svg>`],
    bulb: [70, 90, `<svg viewBox="0 0 70 90"><path d="M35 1v8M8 12l6 6M62 12l-6 6M1 38h8M69 38h-8" stroke="#f2c14e" stroke-width="5" stroke-linecap="round"/><path d="M35 16q21 1 21 22 0 12-10 20v9H24v-9q-10-8-10-20 0-21 21-22z" fill="#f2c14e" ${O}/><path d="M24 70h22M26 77h18M30 84h10" ${O}/></svg>`],
  };
  const TANK = `<svg viewBox="0 0 260 130">${thick("M150 38h94", "#6f7d4a", 13)}<path d="M62 62q4-40 52-40 46 0 50 40z" fill="#7f8f55" ${O}/><path d="M18 62h214l-14 26H30z" fill="#6f7d4a" ${O}/><rect x="14" y="84" width="222" height="38" rx="19" fill="#3a3d44" ${O}/>${rows(5, (i) => `<circle cx="${38 + i * 43.5}" cy="103" r="12" fill="#8a8f98" ${O}/>`)}</svg>`;
  const ROCK = `<svg viewBox="0 0 150 190"><path d="M75 4q10 40 34 60 26 26 26 64a60 56 0 0 1-120 0q0-40 26-66Q66 40 75 4z" fill="#f2c14e"/><path d="M75 44q8 26 24 42 18 18 18 44a42 42 0 0 1-84 0q0-28 18-46 16-16 24-40z" fill="#e0353c"/><path d="M42 118l20-20 28 2 20 22-4 30-26 20-30-6-14-24z" fill="#6b5a52" ${O}/><circle cx="68" cy="128" r="7" fill="#4a3d38"/><circle cx="90" cy="146" r="5" fill="#4a3d38"/></svg>`;
  const BOMB = [58, 70, `<svg viewBox="0 0 58 70"><path d="M34 20q2-14 14-12" fill="none" stroke="var(--out)" stroke-width="6" stroke-linecap="round"/><path d="M34 20q2-14 14-12" fill="none" stroke="#e8d7b5" stroke-width="2.5" stroke-linecap="round"/><path class="spark" d="M49 0q8 7 6 13-2 5-7 5t-6-5q0-4 3-7 1 3 3 3 2-4 1-9z" fill="#f2c14e" stroke="#c81d24" stroke-width="1.5"/><circle cx="27" cy="44" r="23" fill="#2a2c33" ${O}/><rect x="24" y="17" width="15" height="9" rx="2" fill="#4a4e57" transform="rotate(14 31 21)" ${O}/><path d="M13 38q3-9 11-11" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity="0.6"/></svg>`];
  const UFO = `<svg viewBox="0 0 240 120"><path d="M72 54q2-48 48-48t48 48z" fill="#a9dce8" opacity="0.9" ${O}/><circle cx="120" cy="38" r="15" fill="#8fd67a" ${O}/><ellipse cx="114" cy="36" rx="4" ry="6"/><ellipse cx="127" cy="36" rx="4" ry="6"/><path d="M4 74q0-26 116-26t116 26q0 28-116 28T4 74z" fill="#b9bec7" ${O}/><path d="M12 80q108 30 216 0" fill="none" stroke="#7d828c" stroke-width="5"/>${rows(6, (i) => `<circle class="lamp" cx="${30 + i * 36}" cy="${[72, 80, 84, 84, 80, 72][i]}" r="8" fill="${["#f2c14e", "#e0353c", "#3c86c4"][i % 3]}" ${O}/>`)}</svg>`;
  const PODIUM = `<svg viewBox="0 0 90 96"><path d="M8 10h74l-6 20H14z" fill="#c98f4a" ${O}/><path d="M18 30h54l-4 64H22z" fill="#a5713f" ${O}/><path d="M30 44h30v30H30z" fill="none" ${O}/>${thick("M45 10V-8", "#3a3d44", 3)}<circle cx="45" cy="-12" r="6" fill="#b9bec7" ${O}/></svg>`;
  const BOOTH = `<svg viewBox="0 0 130 100"><path d="M4 52h122v46H4z" fill="#5b7a94" ${O}/><path d="M4 52V4h122v48" fill="none" ${O}/><path d="M7 7h116v43H7z" fill="#cfe8f2" opacity="0.35"/><path d="M18 64h94v22H18z" fill="#6f90ab" ${O}/><circle cx="34" cy="75" r="5" fill="#e0353c" ${O}/><path d="M50 71h50M50 79h34" stroke="var(--out)" stroke-width="3"/></svg>`;
  const DESK = `<svg viewBox="0 0 150 74">${thick("M20 20v50M130 20v50", "#a86f36", 7)}<rect x="3" y="8" width="144" height="16" rx="5" fill="#c98f4a" ${O}/><rect x="84" y="24" width="38" height="26" rx="3" fill="#b9834a" ${O}/><circle cx="103" cy="37" r="3" fill="#f2c14e"/></svg>`;
  const CROPS = [
    [46, 74, `<svg viewBox="0 0 46 74">${ink("M12 73q0-30-4-48M23 73V18M34 73q0-30 4-48", 4, "#b8902f")}${[[8, 20], [23, 12], [38, 20]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="12" fill="#f2c14e" ${O}/>`).join("")}</svg>`],
    [44, 84, `<svg viewBox="0 0 44 84">${ink("M22 83V8", 6, "#3d7a55")}<path d="M22 50Q4 40 4 20q16 8 18 26zM22 60q18-8 20-28-18 6-20 24z" fill="#4f9a6a" ${O}/><ellipse cx="28" cy="34" rx="7" ry="14" fill="#f2c14e" ${O}/></svg>`],
    [52, 44, `<svg viewBox="0 0 52 44"><path d="M4 43Q0 16 16 14 20 2 32 8q16 0 14 16 6 10 2 19z" fill="#86c06a" ${O}/>${ink("M26 42V18M26 30l-12-8M26 30l13-7", 2.5, "#e4f3d6")}</svg>`],
    [34, 56, `<svg viewBox="0 0 34 56"><path d="M17 30Q4 18 6 2q9 6 11 18Q19 6 28 2q2 16-11 28z" fill="#4f9a6a" ${O}/><path d="M7 32q10-8 20 0l-6 23h-8z" fill="#e07b2c" ${O}/></svg>`],
    [50, 92, `<svg viewBox="0 0 50 92">${ink("M25 91V30", 5, "#3d7a55")}<path d="M25 70q-18-2-20-16 16 0 20 16zM25 62q16-2 20-16-16 0-20 16z" fill="#4f9a6a" ${O}/>${rows(10, (i) => `<ellipse cx="25" cy="7" rx="5" ry="8" fill="#f2c14e" stroke="var(--out)" stroke-width="1.5" transform="rotate(${i * 36} 25 22)"/>`)}<circle cx="25" cy="22" r="10" fill="#6d3b1f" ${O}/></svg>`],
  ];

  /* What they build. Every floor is a block of its own, so a building can fall floor by floor */
  const WIN = (x, y, w, h) => `<rect class="win" x="${x}" y="${y}" width="${w}" height="${h}" rx="2" ${O}/><path d="M${x + w / 2} ${y}v${h}" stroke="var(--out)" stroke-width="2"/>`;
  const WALL = (c) => `<rect x="7" y="2" width="106" height="73" fill="${c}" ${O}/><path d="M3 73h114" stroke="var(--out)" stroke-width="5" stroke-linecap="round"/>`;
  const FLOORS = [
    () => WIN(20, 20, 24, 30) + WIN(76, 20, 24, 30),
    () => `${WIN(36, 14, 48, 34)}<path d="M26 52h68v16H26zM38 52v16M50 52v16M62 52v16M74 52v16M86 52v16" fill="none" ${O}/><path d="M14 40h20M86 40h20" stroke="var(--out)" stroke-width="2"/><path d="M16 40h7v14h-7z" fill="#e0353c"/><path d="M25 40h6v10h-6z" fill="#fff"/><path d="M89 40h7v12h-7z" fill="#f2c14e"/><path d="M98 40h6v15h-6z" fill="#3c86c4"/>`,
    () => `${WIN(16, 18, 20, 26)}${WIN(50, 18, 20, 26)}${WIN(84, 18, 20, 26)}<rect x="47" y="50" width="26" height="14" rx="2" fill="#e8e4de" ${O}/><path d="M52 55h16M52 59h16" stroke="var(--out)" stroke-width="2"/>`,
    () => `${WIN(18, 16, 40, 36)}<circle cx="31" cy="38" r="8" fill="#d79f74" ${O}/><path d="M20 52q1-9 11-9t11 9z" fill="#44709f" ${O}/>${WIN(78, 20, 22, 28)}<path d="M74 54h30v7H74z" fill="#3d7a55" ${O}/>`,
  ];
  const DOOR = (sign, c) => `<path d="M22 75V38h24v37z" fill="#6d3b1f" ${O}/><circle cx="40" cy="57" r="2" fill="#f2c14e"/>${WIN(62, 40, 40, 24)}<path d="M56 26h54l5 12H51z" fill="${c}" ${O}/><path d="M66 26l-3 12M78 26v12M90 26l1 12M101 26l4 12" stroke="#fff" stroke-width="4"/><rect x="12" y="7" width="60" height="17" rx="3" fill="#fffaf2" ${O}/><text x="42" y="20" font-size="13" font-weight="700" text-anchor="middle" fill="#140304">${sign}</text>`;
  const ROOFS = [
    { h: 46, svg: `<path d="M1 45L60 3l59 42z" fill="#b9512f" ${O}/><path d="M34 32h52M46 22h28M22 40h76" stroke="#8c3a20" stroke-width="3"/>` },
    { h: 50, flat: 42, svg: `<path d="M7 42h106v8H7z" fill="#cfc6c5" ${O}/><rect x="18" y="16" width="26" height="24" rx="4" fill="#3c86c4" ${O}/><path d="M20 24h22M20 32h22" stroke="var(--out)" stroke-width="2"/><path d="M84 42V26" stroke="var(--out)" stroke-width="4"/><path d="M70 14q4 18 24 16z" fill="#f0ece4" ${O}/><path d="M82 23l9-10" stroke="var(--out)" stroke-width="2.5"/>` },
    { h: 74, svg: `<path d="M36 74l6-52h36l6 52z" fill="#c98f4a" ${O}/><path d="M38 20h44L60 2z" fill="#8f623e" ${O}/>${[34, 50, 64].map((y) => `<circle cx="51" cy="${y}" r="4"/><circle cx="69" cy="${y}" r="4"/>`).join("")}<path d="M7 72h106" stroke="var(--out)" stroke-width="5" stroke-linecap="round"/>` },
    { h: 52, svg: `<path d="M78 34V8h14v26z" fill="#8c3a20" ${O}/><path d="M12 51V38q0-10 12-10h72q12 0 12 10v13z" fill="#c98f4a" ${O}/><path d="M30 30v19M50 30v19M70 30v19M90 30v19" stroke="#8f623e" stroke-width="3"/><path d="M6 50h108" stroke="var(--out)" stroke-width="5" stroke-linecap="round"/>` },
    { h: 56, svg: `<path d="M8 55q0-20 24-22 4-16 24-16t24 16q26 2 32 22z" fill="#fffaf2" ${O}/><circle cx="58" cy="10" r="9" fill="#c81d24" ${O}/>${ink("M60 3q2-6 10-3", 2.5)}` },
    { h: 50, svg: `<path d="M60 48V20" stroke="var(--out)" stroke-width="5"/><path d="M10 26Q14 2 60 2t50 24q-10-8-20 0-10-8-20 0-10-8-20 0-10-8-20 0-10-8-20 0z" fill="#e07b2c" ${O}/><path d="M4 48h112" stroke="var(--out)" stroke-width="5" stroke-linecap="round"/>` },
    { h: 44, svg: `<path d="M60 40L34 3M60 40L88 5" stroke="var(--out)" stroke-width="4" stroke-linecap="round"/><circle cx="34" cy="4" r="4" fill="#c81d24"/><circle cx="88" cy="5" r="4" fill="#c81d24"/><path d="M42 43q0-12 18-12t18 12z" fill="#5a5f69" ${O}/>` },
    { h: 60, svg: `<path d="M34 59L28 16h64l-6 43z" fill="#a83c12" ${O}/><path d="M28 16h64l-2 11H30z" fill="#fffaf2" ${O}/><path d="M90 26q18 0 14 14-3 10-16 8" fill="none" stroke="var(--out)" stroke-width="5"/>${ink("M48 10q-5-5 0-10M66 10q-5-5 0-10", 3, "#fff")}` },
    { h: 58, svg: `<path d="M52 57V34h16v23z" fill="#8f623e" ${O}/><path d="M60 2q20 0 22 14 18 2 14 16-4 10-22 8H44q-18 0-20-10 0-12 14-14Q42 2 60 2z" fill="#4f9a6a" ${O}/><circle cx="44" cy="26" r="4" fill="#e0353c"/><circle cx="66" cy="14" r="4" fill="#e0353c"/><circle cx="80" cy="28" r="4" fill="#e0353c"/>` },
    { h: 40, svg: `<path d="M60 12Q36-2 6 8v30q30-8 54 0 24-8 54 0V8Q84-2 60 12z" fill="#fffaf2" ${O}/>${ink("M60 12v26M18 16q16-3 30 2M18 25q16-3 30 2M72 18q14-5 30-2M72 27q14-5 30-2", 2)}` },
  ];
  const box = (c, more = "", r = 3) => `<rect x="7" y="2" width="106" height="72" rx="${r}" fill="${c}" ${O}/>${more}`;
  const KINDS = {
    plain: { c: ["#d9a05b", "#c8674a", "#6fa3b8", "#86b096", "#a99fce", "#e3c07a"], wall: WALL, floors: FLOORS },
    brick: { c: ["#b9512f", "#a8583f", "#c98a72"], wall: (c) => box(c, ink("M8 16h104M8 30h104M8 44h104M8 58h104M34 3v13M78 3v13M20 16v14M58 16v14M98 16v14M34 44v14M78 44v14M20 58v15M98 58v15", 1.5, "#7d3219")), floors: [() => WIN(44, 18, 32, 40), () => WIN(18, 22, 24, 34) + WIN(78, 22, 24, 34), () => `<path d="M42 62V36a18 18 0 0 1 36 0v26z" class="win" ${O}/>`] },
    crate: { c: ["#e07b2c", "#3c86c4", "#c81d24", "#4f9a6a", "#d8a92f"], tall: [0.42, 0.5], wall: (c) => box(c, ink(rows(11, (i) => `M${16 + i * 9} 9v58`), 2, "rgb(20 3 4 / 0.35)"), 1), floors: [() => WIN(40, 18, 40, 34), () => '<rect x="28" y="24" width="64" height="26" fill="#fffaf2"/><path d="M36 32h30M36 41h46" stroke="#140304" stroke-width="4"/>', () => WIN(16, 20, 22, 32) + ink("M64 10v56M88 10v56M64 40h8M88 40h-8", 3)] },
    books: { c: ["#44709f", "#a3473f", "#4f7f5b", "#8779bd", "#d08a3a"], tall: [0.3, 0.46], wall: (c) => `<path d="M10 3h100v69H10Q2 38 10 3z" fill="${c}" ${O}/><path d="M100 12h12v50h-12z" fill="#fffaf2" ${O}/>${ink("M102 24h9M102 37h9M102 50h9", 1.5)}`, floors: [() => ink("M24 26h56M24 38h56M24 50h34", 5, "#fffaf2"), () => ink("M36 30h36M24 46h58", 5, "#f2c14e")] },
    tv: { c: ["#8f623e", "#5a5f69", "#b3476b"], tall: [0.62, 0.72], wall: (c) => box(c, `<rect x="16" y="11" width="68" height="52" rx="12" class="win" ${O}/><circle cx="98" cy="22" r="6" fill="#e8e4de" ${O}/><circle cx="98" cy="40" r="6" fill="#e8e4de" ${O}/>${ink("M92 54h12M92 60h12")}`, 8), floors: [() => '<circle cx="50" cy="37" r="17" fill="#f2c14e"/><path d="M44 33v5M56 33v5M42 45q8 6 16 0" stroke="#140304" stroke-width="3" stroke-linecap="round" fill="none"/>', () => ink("M22 22h40M34 30h42M20 38h30M56 38h22M28 46h44M22 54h26", 3, "#cfd6e4"), () => '<path d="M30 40q14-16 30 0-16 16-30 0zM60 40l12-9v18z" fill="#e8984e"/><circle cx="38" cy="38" r="2" fill="#140304"/>'] },
    cake: { c: ["#f4c6cf", "#f3dcae", "#c98f6a", "#bfe0d2"], tall: [0.46, 0.6], wall: (c) => box(c, `<path d="M4 2h112v14q0 9-7 9t-7-8q0 18-8 18t-8-16q0 10-8 10t-8-10q0 22-8 22t-8-20q0 10-8 10t-8-10q0 16-8 16t-8-16q0 6-8 6-8 0-8-9z" fill="#fffaf2" ${O}/>`, 8), floors: [() => rows(6, (i) => `<circle cx="${20 + i * 16}" cy="58" r="5" fill="${["#c81d24", "#f2c14e", "#3c86c4"][i % 3]}" ${O}/>`), () => WIN(30, 40, 18, 24) + WIN(72, 40, 18, 24), () => ink("M10 54q12-10 25 0t25 0 25 0 25 0", 6, "#b3476b")] },
    logs: { c: ["#a5713f", "#8f623e", "#c98f4a"], wall: (c) => rows(5, (i) => `<rect x="4" y="${2 + i * 14.5}" width="112" height="14.5" rx="7" fill="${c}" ${O}/><circle cx="11" cy="${9.2 + i * 14.5}" r="4" fill="#ecd2a4" ${O}/>`), floors: [() => WIN(42, 18, 36, 36), () => WIN(24, 20, 24, 30) + WIN(72, 20, 24, 30), () => `<circle cx="60" cy="37" r="19" class="win" ${O}/>`] },
    glass: { c: ["#9fc3d6", "#b9d8cf", "#c9c4e6"], tall: [0.5, 0.7], wall: (c) => box(c, "", 1), floors: [() => rows(8, (i) => `<rect class="win" x="${14 + (i % 4) * 24}" y="${9 + (i >> 2) * 32}" width="20" height="26" stroke="var(--out)" stroke-width="1.5"/>`), () => rows(3, (i) => `<rect class="win" x="13" y="${9 + i * 21}" width="94" height="15" stroke="var(--out)" stroke-width="1.5"/>`)] },
    tank: { c: ["#7cc4d8", "#8fd0c0"], wall: (c) => box(c, `<path d="M8 16q13-7 26 0t26 0 26 0 26 0v57H8z" fill="#3c86c4" opacity="0.6"/><path d="M20 72q-5-14 2-24M27 72q6-9 0-18" fill="none" stroke="#3d7a55" stroke-width="4" stroke-linecap="round"/>`, 5), floors: [() => '<g class="swim"><path d="M44 40q16-17 34 0-18 17-34 0zM78 40l13-10v20z" fill="#e8984e" stroke="var(--out)" stroke-width="2.5"/><circle cx="53" cy="38" r="2.5"/></g>', () => '<g class="swim"><path d="M34 32q10-11 22 0-12 11-22 0zM56 32l9-7v14zM62 56q10-11 22 0-12 11-22 0zM84 56l9-7v14z" fill="#f2c14e" stroke="var(--out)" stroke-width="2"/></g>'] },
    pots: { c: ["#b9bec7", "#c97a4a", "#8fa3b8"], tall: [0.44, 0.58], wall: (c) => `<path d="M12 6h96l-6 60q-1 8-9 8H27q-8 0-9-8z" fill="${c}" ${O}/><path d="M7 6h106" stroke="var(--out)" stroke-width="7" stroke-linecap="round"/><path d="M12 26H2v14h12M108 26h10v14h-12" fill="none" stroke="var(--out)" stroke-width="5"/><path d="M28 18l4 42" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.5"/>`, floors: [() => WIN(46, 22, 28, 32), () => `<circle cx="44" cy="38" r="11" class="win" ${O}/><circle cx="78" cy="38" r="11" class="win" ${O}/>`] },
    drawers: { c: ["#c98f4a", "#e9e2d2", "#a86f52", "#87a5a0"], tall: [0.5, 0.75], wall: (c) => box(c, `<rect x="15" y="9" width="90" height="26" rx="3" fill="none" ${O}/><rect x="15" y="41" width="90" height="26" rx="3" fill="none" ${O}/><circle cx="60" cy="22" r="4" fill="#f2c14e" ${O}/><circle cx="60" cy="54" r="4" fill="#f2c14e" ${O}/>`), floors: [() => "", () => '<path d="M30 41q4-16 16-6 8-10 12 6z" fill="#e0353c" stroke="var(--out)" stroke-width="2"/>', () => '<path d="M70 9l2-9 7 5 7-5 2 9z" fill="#a9a39f" stroke="var(--out)" stroke-width="2"/>'] },
  };

  /* ==================== 2. Characters ====================
     A new character is one line here, or Characters.addRole("id", {...}) from your own page. Every field can be changed for one person in the settings too.
     body: thin wide dress coat suit | hair: none short curly spiky sides long bun ponytail | hat: none helmet cap straw chef beanie party graduate
     beard: none tache big full smile | glasses: none round square sun | hold: see LOOK.hold | gear: a list, see LOOK.gear | size: 0.7 to 1.4 | voice: 90 (deep) to 320 */
  const ROLES = {
    abdo: { pack: "ours", ar: "عبده", en: "Abdo", size: 1.12, voice: 128, body: "wide", shirt: "#44709f", hat: "helmet", hatColor: "#f2c14e", beard: "full", hairColor: "#2a1512" },
    mosaad: { pack: "ours", ar: "مسعد", en: "Mosaad", voice: 200, body: "thin", shirt: "#c81d24", hat: "helmet", hatColor: "#ffffff", beard: "tache", hairColor: "#2a1512" },
    fawzy: { pack: "ours", ar: "فوزي", en: "Fawzy", size: 1.18, voice: 100, body: "wide", shirt: "#3d7a55", hat: "cap", hatColor: "#2a2c33", beard: "big", hairColor: "#8d8a88", skin: "#d79f74" },
    hamada: { pack: "ours", ar: "حمادة", en: "Hamada", voice: 170, body: "thin", shirt: "#e07b2c", hair: "short", beard: "tache", hairColor: "#1c1413", skin: "#c98d61", hold: "stick" },
    shawky: { pack: "ours", ar: "شوقي", en: "Shawky", voice: 220, body: "thin", shirt: "#6b5ca5", hat: "cap", hatColor: "#f2c14e", hold: "stick" },
    lotfy: { pack: "ours", ar: "لطفي", en: "Lotfy", voice: 145, body: "wide", shirt: "#8a8f98", beard: "full", hairColor: "#6b4a2f", skin: "#e9bd97", hold: "stick" },
    karim: { pack: "ours", ar: "كريم", en: "Karim", voice: 185, body: "thin", shirt: "#f0ece4", hair: "short", hairColor: "#5a3a22", skin: "#a9714a" },
    rabea: { pack: "ours", ar: "ربيع", en: "Rabea", voice: 155, body: "wide", shirt: "#2f8f9d", hat: "helmet", hatColor: "#e07b2c", beard: "tache", hairColor: "#2a1512", hold: "stick" },
    fathy: { pack: "ours", ar: "فتحي", en: "Fathy", voice: 205, body: "thin", shirt: "#d8a92f", hair: "short", beard: "big", hairColor: "#8d8a88", skin: "#d79f74" },
    wael: { pack: "ours", ar: "وائل", en: "Wael", voice: 175, body: "thin", shirt: "#b3476b", hat: "cap", hatColor: "#44709f", beard: "full", hairColor: "#2a1512", skin: "#c98d61", hold: "stick" },

    translator: { pack: "translation", ar: "المترجم", en: "Translator", voice: 150, body: "suit", shirt: "#3f5a7d", hair: "short", hairColor: "#3a241a", glasses: "round", hold: "dictionary", skin: "#dba67c" },
    interpreter: { pack: "translation", ar: "المترجمة الفورية", en: "Interpreter", voice: 255, body: "coat", shirt: "#7a3b5e", hair: "long", hairColor: "#2b1a16", lashes: true, gear: ["headset"], hold: "mic", beard: "smile" },
    reviewer: { pack: "translation", ar: "المراجِعة", en: "Reviewer", voice: 235, body: "dress", shirt: "#4f8a78", hair: "bun", hairColor: "#6d3b1f", lashes: true, glasses: "square", hold: "pen", legs: "#7a4f42" },
    certifier: { pack: "translation", ar: "بتاع الختم", en: "Stamp keeper", size: 1.08, voice: 118, body: "wide", shirt: "#8f6a3f", hair: "sides", hairColor: "#8d8a88", beard: "big", gear: ["bow"], hold: "stamp", skin: "#d79f74" },
    subtitler: { pack: "translation", ar: "مترجم الأفلام", en: "Subtitler", voice: 190, body: "thin", shirt: "#2f3550", hair: "curly", hairColor: "#241816", gear: ["headphones"], hold: "laptop", skin: "#b87a4e" },
    speaker: { pack: "translation", ar: "صاحبة الكلمة", en: "Speaker", voice: 240, body: "suit", shirt: "#a3473f", hair: "ponytail", hairColor: "#5a3a22", lashes: true, hold: "mic", beard: "smile", skin: "#eec39d" },
    tourist: { pack: "translation", ar: "السايح", en: "Tourist", voice: 180, body: "wide", shirt: "#e07b2c", hat: "straw", hatColor: "#e3c07a", glasses: "sun", gear: ["backpack", "camera"], skin: "#f0c3a4", legs: "#c9b48a", beard: "smile" },
    client: { pack: "translation", ar: "صاحب الورق", en: "Client", voice: 165, body: "thin", shirt: "#7f9ab8", hair: "short", hairColor: "#1c1413", beard: "tache", hold: "papers", skin: "#c98d61" },
    student: { pack: "translation", ar: "الخرّيجة", en: "Graduate", voice: 265, body: "dress", shirt: "#3f4a86", hair: "long", hairColor: "#3a241a", lashes: true, hat: "graduate", hatColor: "#2a2f55", hold: "papers", beard: "smile", skin: "#dba67c" },

    doctor: { pack: "jobs", ar: "الدكتورة", en: "Doctor", voice: 245, body: "coat", shirt: "#f4f6f8", hair: "bun", hairColor: "#2b1a16", lashes: true, gear: ["stethoscope"], beard: "smile" },
    engineer: { pack: "jobs", ar: "المهندس", en: "Engineer", voice: 140, body: "thin", shirt: "#3c6fa8", hat: "helmet", hatColor: "#f2c14e", gear: ["vest"], hold: "plan", beard: "tache", hairColor: "#2a1512", skin: "#c98d61" },
    chef: { pack: "jobs", ar: "الشيف", en: "Chef", size: 1.1, voice: 112, body: "wide", shirt: "#e8e4de", hat: "chef", hatColor: "#ffffff", gear: ["scarf"], hold: "pan", beard: "big", hairColor: "#3a241a" },
    teacher: { pack: "jobs", ar: "المدرّسة", en: "Teacher", voice: 230, body: "dress", shirt: "#b3476b", hair: "short", hairColor: "#8f623e", lashes: true, glasses: "round", hold: "book", skin: "#e9bd97" },
    courier: { pack: "jobs", ar: "المندوب", en: "Courier", voice: 195, body: "thin", shirt: "#c81d24", hat: "cap", hatColor: "#c81d24", hold: "box", skin: "#a9714a", beard: "smile" },
    support: { pack: "jobs", ar: "خدمة العملاء", en: "Support", voice: 250, body: "thin", shirt: "#4f9a6a", hair: "ponytail", hairColor: "#1c1413", lashes: true, gear: ["headset", "badge"], hold: "laptop", beard: "smile", skin: "#dba67c" },
    photographer: { pack: "jobs", ar: "المصوّر", en: "Photographer", voice: 175, body: "thin", shirt: "#5a5f69", hat: "beanie", hatColor: "#a3473f", beard: "full", hairColor: "#5a3a22", gear: ["camera"] },
    mechanic: { pack: "jobs", ar: "الأسطى", en: "Mechanic", voice: 125, body: "wide", shirt: "#44709f", hair: "sides", hairColor: "#1c1413", beard: "tache", hold: "spanner", skin: "#b87a4e" },
    manager: { pack: "jobs", ar: "المدير", en: "Manager", size: 1.06, voice: 108, body: "suit", shirt: "#3a3d44", hair: "sides", hairColor: "#8d8a88", glasses: "square", hold: "briefcase", skin: "#e9bd97" },

    random: { pack: "random", ar: "عشوائي", en: "Random" },
    herder: { ar: "الراعي", en: "Shepherd", voice: 115, body: "coat", shirt: "#8fa3b8", hat: "straw", hatColor: "#e3c07a", beard: "tache", hairColor: "#2a1512", hold: "stick", skin: "#b87a4e" },
  };
  const PACKS = {
    ours: { ar: "بتوعنا", en: "Our crew" }, translation: { ar: "ترجمة", en: "Translation" }, jobs: { ar: "مهن وخدمات", en: "Jobs and services" }, random: { ar: "عشوائي للكل", en: "Random, for anything" },
  };
  /* The same number always gives the same person, so a random one that you liked can be kept */
  const stranger = (seed) => {
    let s = (Math.floor(Number(seed)) || 1) * 2654435761 >>> 0;
    const next = () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const one = (l) => l[Math.floor(next() * l.length)], she = next() < 0.5, hat = next() < 0.38, sort = (l) => (hat ? l.filter((h) => h !== "curly" && h !== "spiky") : l);
    return {
      name: she ? one([["منى", "Mona"], ["سلمى", "Salma"], ["نادية", "Nadia"], ["هنا", "Hana"], ["ريم", "Reem"], ["داليا", "Dalia"], ["لبنى", "Lobna"], ["شيرين", "Sherine"]]) : one([["سامي", "Samy"], ["طارق", "Tarek"], ["رامي", "Ramy"], ["هاني", "Hany"], ["عادل", "Adel"], ["نبيل", "Nabil"], ["بهاء", "Bahaa"], ["حازم", "Hazem"]]),
      size: 0.9 + next() * 0.28, voice: Math.round(she ? 215 + next() * 70 : 105 + next() * 100), body: one(she ? ["dress", "thin", "coat", "thin"] : ["thin", "wide", "suit", "thin", "coat"]),
      shirt: one(["#44709f", "#c81d24", "#3d7a55", "#e07b2c", "#6b5ca5", "#2f8f9d", "#d8a92f", "#b3476b", "#8a8f98", "#f0ece4", "#4f8a78", "#a3473f"]), legs: one(["#4b5468", "#3a3437", "#6d5a48", "#5a6f86"]), skin: one(["#f0c3a4", "#e6b48a", "#d79f74", "#c98d61", "#a9714a", "#8a5a3a"]),
      hair: one(sort(she ? ["long", "bun", "ponytail", "curly", "short"] : ["short", "curly", "spiky", "sides", "none"])), hairColor: one(["#1c1413", "#3a241a", "#6d3b1f", "#a5713f", "#8d8a88", "#c97a33"]), lashes: she,
      hat: hat ? one(["cap", "beanie", "straw", "helmet", "party"]) : "none", hatColor: one(["#f2c14e", "#c81d24", "#3c86c4", "#4f9a6a", "#e8e4de"]), beard: she ? one(["none", "smile"]) : one(["none", "tache", "big", "full", "smile"]), glasses: one(["none", "none", "none", "round", "square", "sun"]),
      gear: next() < 0.35 ? [one(["scarf", "backpack", "headphones", "badge", "bow", "camera", "tie"])] : [], hold: one(["none", "none", "none", "phone", "cup", "book", "umbrella", "flowers", "briefcase", "papers", "laptop"]),
    };
  };

  /* ==================== 3. What they say ==================== */
  const SAY = {
    ar: {
      lines: {
        ours: ["صباح الفل يا رجالة", "حد شاف الشاي بتاعي؟", "الشغل ماشي زي الفل", "ناولني دي يا مسعد", "أنا قلت كده من الأول", "على مهلك يا هندسة"],
        translation: ["الجملة دي ليها سبع معاني!", "الترجمة الحرفية خطر", "الفصلة دي غيّرت المعنى كله", "هات الأصل نقارن", "الكلمة دي مالهاش مقابل!", "خلّصت تلات صفحات", "المعنى الأول، الكلمة بعدين", "راجعناها مرتين"],
        jobs: ["تحت أمرك", "الطلب جاهز", "خمس دقايق ويبقى عندك", "سيبها عليّا", "كل حاجة في ميعادها", "نبدأ منين؟", "حد طلب حاجة؟"],
        random: ["إزيك عامل إيه؟", "الجو حلو النهارده", "أنا كنت معدّي وبس", "إيه الزحمة دي؟", "مين رايح نفس الطريق؟", "ثانية وراجع", "القعدة دي ناقصها شاي"],
      },
      talks: {
        ours: [["عملت اللي قلتلك عليه؟", "أيوه، بس طلع حاجة تانية"], ["هنتغدى إيه النهارده؟", "اللي إنت عازم عليه"], ["إنت واقف ليه؟", "مستني حد يقولّي أقعد"]],
        translation: [["دي بالعامية ولا بالفصحى؟", "العميل قال: الاتنين!"], ["كام كلمة في الملف ده؟", "كتير، بس حلوين"], ["ترجمتها إزاي دي؟", "قعدت مع الجملة لحد ما اتكلمت"], ["المصطلح ده صح؟", "راجعته في تلات قواميس"]],
        jobs: [["الطلب ده خلص؟", "خلص واتغلف كمان"], ["العميل مستعجل", "طب ما كلنا مستعجلين!"], ["مين عليه الدور؟", "أنا، من بدري"]],
        random: [["إنت من هنا؟", "لأ، أنا من الصفحة اللي قبلها"], ["شفتك فين قبل كده؟", "أنا واقف جنبك من الصبح"], ["الساعة كام؟", "وقت الشاي"]],
      },
      hello: ["أهلًا وسهلًا!", "نوّرتونا!", "اتفضلوا!"], bravo: ["تسلم إيدك!", "برافو!", "عاش!"], meow: ["مياو!", "مياااو!", "نياو؟"], bark: ["هاو هاو!", "عوووو!", "هَوْ!"], baa: ["ماااء!", "ماء!", "ماااء؟"], quack: ["كواك!", "كواك كواك!"], beep: ["بليب!", "زززت!", "بلوب بلوب!"],
      held: ["نزّلني يا عم!", "إيد مين دي؟!", "لا لا لا! إلا دي!"], ouch: ["آه يا ضهري!", "آي! راسي!", "مين اللي وقّعني؟"], back: "رجعت! فاتني إيه؟", look: "مش تفتّح!", pow: ["طاخ!", "بوم!", "دش!", "طراااخ!"],
      party: "شغّلوا الأغاني!", photo: "كله يبص هنا! واحد.. اتنين..", cheese: "بطاطس!", again: "حد رمّش! نعيدها؟", cats: "إيه كل القطط دي؟!", head: "شيلوها من على راسي!",
      lost: [["Where is the station?", "محدش فاهم حاجة!"], ["Où est la gare ?", "بيقول جار؟ جار مين؟"], ["¿Dónde está la estación?", "ده بيغنّي ولا بيسأل؟"], ["駅はどこですか？", "الراجل ده عايز إيه؟"], ["Wo ist der Bahnhof?", "بينده على حد؟"]], iKnow: "سيبوه عليّا!", means: "بيسأل المحطة فين!", there: "آه! أول شمال", thanks: ["Thank you!", "Merci !", "¡Gracias!", "ありがとう！", "Danke!"], easy: "كلمة واحدة وفرقت",
      talk: ["Ladies and gentlemen…", "Mesdames et messieurs…", "Señoras y señores…", "皆さん、こんにちは"], talkIs: "سيداتي سادتي..", joke: "Then he said: a joke!", jokeIs: "بيقول نكتة.. اضحكوا!", ha: "ههههه!",
      papers: "عايز أترجم الورقة دي", when: "محتاجها إمتى؟", now: "امبارح!", check: "استنى! فيه فصلة ناقصة", stampIt: "ابعدوا.. هختم!", done: "الورقة جاهزة!",
      letters: "الحروف بتمطّر!", catch: "امسكوا الضاد!", caught: "مسكتها!",
      literal: [["It's raining cats and dogs", "الدنيا بتمطّر قطط وكلاب!"], ["Break a leg!", "بيقولّك اكسر رجلك!"], ["Piece of cake", "حتة كيكة؟ فين الكيكة؟"], ["Hold your horses", "بيقول امسك الحصنة بتاعتك!"]], no: "لا لا! ده تعبير!", meant: ["قصده مطر جامد", "قصده بالتوفيق", "قصده سهلة جدًا", "قصده استنى شوية"],
      ring: "ألو؟ أيوه يا فندم", order: "فيه طلب جديد!", pack: "ناولني!", go: "طاير بيه!", gone: "وصل! والعميل مبسوط",
      idea: "عندي فكرة!", think: ["همم..", "نفكّر شوية..", "لأ، دي عملناها قبل كده"], yes: "دي حلوة! يلا بينا",
      build: "ما نبني لنا مكان هنا؟", work: ["ناولني طوبة!", "هات المونة!", "شد حيلك!", "الحيطة دي مايلة!"], up: "وهعلّيها كمان دور!", great: "شايفين؟ حضارة من الصفر!", signs: ["قهوة", "بقالة", "فول", "مكوجي", "سمك"], mine: ["بيتي!", "ده لسه متشطّب!"], quake: "نطّوا! وقّعوها كلها!", ruin: "يا خبر! كنا لسه مخلّصين", bigcat: "اجروا! القطة كبرت!", ball: "وسّعوا! الونش جاي!",
      why: [["إنت دست على رجلي!", "معلش، ما أخدتش بالي", "معلش؟! بتقولي أنا معلش؟!"], ["مين أكل السندوتش بتاعي؟", "كان ناقصه طحينة", "طحينة؟! طب خد!"], ["صباح الخير", "صباح النور يا كبير", "كبير؟! بتقول عليّا عجوز؟!"]], all: "طب كله يضرب كله!", shout: ["سيبني عليه!", "في وشي؟!", "تعالى هنا!", "كمان واحدة!"], peace: ["هو إحنا كنا بنتخانق على إيه؟", "مش فاكر خالص"],
      dogs: "كلااااب! اجروا!", bite: ["هَم!", "عضّة!"], bitten: ["البنطلون!", "سيب رجلي!", "إلحقوني!"], bone: "خد العضمة وامشي!", phew: "أنا ما كنتش خايف على فكرة",
      way: "وسّع يا كابتن، الخرفان معدّية", plant: "كل واحد ياخد نصيبه!", grow: "البلاط طلّع زرع!", fat: "حاسب! ده أكل زيادة!", pop: "بوووم!", small: "ماء.. أنا صغرت",
      plate: "إيه الطبق اللي طاير ده؟", upMe: "نزّلوني! عندي شغل!", bloop: ["بلوب! وريني المدير!", "بليب! بتتخانقوا على إيه؟"], shoot: "كله على الطبق!", mayday: "بليب! الضمان خلص!", bye: "كوكب متعب!", fried: ["أنا اتشويت!", "ريحة شياط!"],
      bomb: ["قنبلة؟! ليه يا عم؟!", "دبابة؟! عشان كده بس؟!", "إيه اللي نازل من فوق ده؟!"], boom: "بووووم!", odd: "أنا حاسس بحاجة..", giant: "عملاااق! اجروا!", tiny: "هو إنتوا كبرتوا ليه؟", rain: "الجو بيمطّر سمك!", tilt: "مين قلب الدنيا؟!", fly: "رجلي مش على الأرض!",
      title: "وإيه الكلام اللي فوق ده؟", rip: "وقّعوه!", fix: "رجّعوه مكانه بسرعة!", fixed: "ولا كأن حاجة حصلت",
      mute: "كتم الصوت", sound: "شغّل الصوت", pause: "وقّف المشهد", play: "شغّل المشهد",
    },
    en: {
      lines: {
        ours: ["Morning, everyone", "Has anyone seen my tea?", "Work is going well", "Pass me that, Mosaad", "I said so from the start", "Slow down, engineer"],
        translation: ["This sentence has seven meanings!", "Word for word is dangerous", "One comma changed everything", "Bring the original, let's compare", "There is no word for this one!", "Three pages done", "Meaning first, words second", "We checked it twice"],
        jobs: ["At your service", "Your order is ready", "Five minutes and it's yours", "Leave it to me", "Right on time", "Where do we start?", "Did anyone order something?"],
        random: ["How are you doing?", "Lovely weather today", "I was only passing by", "Why is it so busy?", "Who's going the same way?", "Back in a second", "All we need is tea"],
      },
      talks: {
        ours: [["Did you do what I asked?", "Yes, but it came out different"], ["What's for lunch?", "Whatever you're paying for"], ["Why are you standing?", "Nobody told me to sit"]],
        translation: [["Formal or casual?", "The client said: both!"], ["How many words in this file?", "Many, but nice ones"], ["How did you translate this?", "I sat with it until it talked"], ["Is this term right?", "I checked three dictionaries"]],
        jobs: [["Is this order done?", "Done, and wrapped too"], ["The client is in a hurry", "Aren't we all!"], ["Whose turn is it?", "Mine, since this morning"]],
        random: [["Are you from here?", "No, from the page before"], ["Where have I seen you?", "I've been next to you all day"], ["What time is it?", "Tea time"]],
      },
      hello: ["Welcome!", "Good to see you!", "Come on in!"], bravo: ["Well done!", "Bravo!", "Nice one!"], meow: ["Meow!", "Meooow!", "Mew?"], bark: ["Woof woof!", "Awooo!", "Woof!"], baa: ["Baaaa!", "Baa!", "Baa?"], quack: ["Quack!", "Quack quack!"], beep: ["Bleep!", "Zzzt!", "Bloop bloop!"],
      held: ["Put me down!", "Whose hand is this?!", "Oh no, not again!"], ouch: ["Ouch, my back!", "Ow! My head!", "Who tripped me?"], back: "I'm back! What did I miss?", look: "Watch where you're going!", pow: ["POW!", "BAM!", "SMACK!", "CRASH!"],
      party: "Turn the music on!", photo: "Everyone look here! One.. two..", cheese: "Cheese!", again: "Somebody blinked! Again?", cats: "Where did all these cats come from?!", head: "Get her off my head!",
      lost: [["فين المحطة؟", "I didn't get a word!"], ["Où est la gare ?", "Is he asking about a guard?"], ["¿Dónde está la estación?", "Is this a song or a question?"], ["駅はどこですか？", "What does he need?"], ["Wo ist der Bahnhof?", "Is he calling someone?"]], iKnow: "Leave this one to me!", means: "He's looking for the station!", there: "Ah! First left", thanks: ["شكرًا!", "Merci !", "¡Gracias!", "ありがとう！", "Danke!"], easy: "One word made the difference",
      talk: ["سيداتي سادتي..", "Mesdames et messieurs…", "Señoras y señores…", "皆さん、こんにちは"], talkIs: "Ladies and gentlemen..", joke: "¡Y entonces dijo…!", jokeIs: "It's a joke.. please laugh!", ha: "Hahaha!",
      papers: "I need this translated", when: "When do you need it?", now: "Yesterday!", check: "Wait! A comma is missing", stampIt: "Stand back.. stamping!", done: "Your paper is ready!",
      letters: "It's raining letters!", catch: "Catch the W!", caught: "Got it!",
      literal: [["إيده طويلة", "He says his hand is long!"], ["على راسي", "On his head? What is?"], ["دمه خفيف", "His blood is light! Call a doctor!"], ["كلامك زي العسل", "Your words are.. honey?"]], no: "No, no! It's a saying!", meant: ["It means he steals", "It means: with pleasure", "It means he's funny", "It means it's lovely"],
      ring: "Hello? Yes, of course", order: "New order!", pack: "Pass it here!", go: "On my way!", gone: "Delivered! Happy client",
      idea: "I have an idea!", think: ["Hmm..", "Let me think..", "No, we did that one"], yes: "That's good! Let's go",
      build: "Shall we build something here?", work: ["Pass me a brick!", "Bring the cement!", "Come on, keep going!", "That wall is leaning!"], up: "And one more floor!", great: "See? A city from nothing!", signs: ["CAFE", "SHOP", "BAKERY", "FISH", "TEA"], mine: ["My house!", "I'd only just finished it!"], quake: "Jump! Bring it all down!", ruin: "Oh no. We had just finished", bigcat: "Run! The cat got big!", ball: "Move! Here comes the crane!",
      why: [["You stepped on my foot!", "Sorry, didn't see it", "Sorry?! You're telling ME sorry?!"], ["Who ate my sandwich?", "It needed more salt", "More salt?! Take this!"], ["Good morning", "Good morning, old friend", "Old?! Did you call me old?!"]], all: "Everybody hit everybody!", shout: ["Let me at him!", "In my face?!", "Come here, you!", "One more!"], peace: ["What were we fighting about?", "No idea, honestly"],
      dogs: "Dooogs! Run!", bite: ["CHOMP!", "SNAP!"], bitten: ["My trousers!", "Let go of my leg!", "Help!"], bone: "Take the bone and go!", phew: "I wasn't scared, you know",
      way: "Make way, sheep coming through", plant: "Something for everyone!", grow: "The floor is growing food!", fat: "Careful! That one ate too much!", pop: "BOOM!", small: "Baa.. I shrank",
      plate: "What's that flying plate?", upMe: "Put me down! I have work!", bloop: ["Bloop! Take us to the manager!", "Bleep! What are you fighting about?"], shoot: "Everybody, hit the saucer!", mayday: "Bleep! The warranty is over!", bye: "Difficult planet!", fried: ["I'm toast!", "Something's burning!"],
      bomb: ["A bomb?! Why?!", "A tank?! For this?!", "What is that coming down?!"], boom: "BOOOOM!", odd: "I feel something..", giant: "Giaaant! Run!", tiny: "Why did you all get bigger?", rain: "It's raining fish!", tilt: "Who turned the world over?!", fly: "My feet are off the ground!",
      title: "And what are those words up there?", rip: "Bring them down!", fix: "Quick, put them back!", fixed: "As if nothing happened",
      mute: "Mute", sound: "Turn sound on", pause: "Pause the scene", play: "Play the scene",
    },
  };

  /* The list of scenes. "people" is how many people a scene needs at least; animals and visitors come by themselves when there are none. What happens in each one is in part 6 */
  const GROUPS = { calm: { ar: "هادية", en: "Calm" }, translation: { ar: "ترجمة", en: "Translation" }, work: { ar: "شغل", en: "Work" }, wild: { ar: "جنان", en: "Wild" }, own: { ar: "من عندك", en: "Your own" } };
  const SCENES = {
    walk: { group: "calm", ar: "رايحين جايين", en: "Walking about", people: 0 }, welcome: { group: "calm", ar: "ترحيب بالزائر", en: "Welcome", people: 1 }, chat: { group: "calm", ar: "كلام مع بعض", en: "Small talk", people: 2 },
    party: { group: "calm", ar: "حفلة ورقص", en: "Party", people: 1 }, photo: { group: "calm", ar: "صورة جماعية", en: "Group photo", people: 2 }, cats: { group: "calm", ar: "القطط سيطرت", en: "Cats take over", people: 1 },
    tourist: { group: "translation", ar: "السايح تايه", en: "The lost tourist", people: 2 }, talk: { group: "translation", ar: "مؤتمر وترجمة فورية", en: "Conference with an interpreter", people: 2 }, papers: { group: "translation", ar: "ورق وختم", en: "Papers and a stamp", people: 2 },
    letters: { group: "translation", ar: "مطر حروف", en: "Raining letters", people: 1 }, literal: { group: "translation", ar: "ترجمة حرفية", en: "Word for word", people: 2 },
    order: { group: "work", ar: "طلب وتوصيل", en: "Order and delivery", people: 2 }, idea: { group: "work", ar: "فكرة", en: "An idea", people: 1 }, town: { group: "work", ar: "يبنوا مدينة ويهدّوها", en: "Build a town, lose a town", people: 1 },
    fight: { group: "wild", ar: "خناقة", en: "The fight", people: 2 }, dogs: { group: "wild", ar: "كلاب بتجري وراهم", en: "Dogs", people: 1 }, sheep: { group: "wild", ar: "خرفان وزرع", en: "Sheep and crops", people: 0 }, ufo: { group: "wild", ar: "فضائيين", en: "Visitors from above", people: 1 },
    bomb: { group: "wild", ar: "قنبلة ودبابة ونيزك", en: "Bomb, tank, meteor", people: 1 }, giant: { group: "wild", ar: "واحد كبر", en: "The giant", people: 2 }, fish: { group: "wild", ar: "مطر سمك", en: "Raining fish", people: 1 }, flip: { group: "wild", ar: "الدنيا اتقلبت", en: "Upside down", people: 1 },
    title: { group: "wild", ar: "تكسير العنوان", en: "Breaking the title", people: 1, title: true },
    script: { group: "own", ar: "سيناريو من عندك", en: "Your own scene", people: 0, script: true },
  };
  const DEEDS = {
    say: { ar: "يقول", en: "says", text: true }, point: { ar: "يشاور ويقول", en: "points and says", text: true }, wave: { ar: "يسلّم ويقول", en: "waves and says", text: true }, right: { ar: "يمشي يمين", en: "walks right" }, left: { ar: "يمشي شمال", en: "walks left" }, middle: { ar: "يمشي للنص", en: "walks to the middle" },
    clap: { ar: "يسقّف", en: "claps" }, dance: { ar: "يرقص", en: "dances" }, jump: { ar: "ينطّ", en: "jumps" }, hit: { ar: "يضرب أقرب واحد", en: "hits the nearest one" }, throw: { ar: "يحدف حاجة", en: "throws something" }, fall: { ar: "يقع", en: "falls over" }, out: { ar: "يخرج ويرجع", en: "goes out and comes back" }, wait: { ar: "استنّى ثانيتين", en: "wait two seconds" },
  };

  /* ==================== 4. Styles ==================== */
  const CSS = `
.cs { position: relative; display: block; box-sizing: border-box; min-height: 160px; overflow: hidden; isolation: isolate; direction: ltr; touch-action: pan-y pinch-zoom; --out: #140304; --win: #cfe8f2; font-family: inherit; }
.cs *, .cs *::before, .cs *::after { box-sizing: border-box; }
.cs__sky, .cs__town, .cs__stage { position: absolute; inset: 0; pointer-events: none; }
.cs__sky { z-index: -3; background-repeat: no-repeat; background-size: cover; background-position: 50% 100%; }
.cs__town { z-index: -2; } .cs__stage { z-index: 1; }
.cs__stage > *, .cs__town > * { position: absolute; bottom: 0; left: 0; }
.cs__stage svg, .cs__town svg { display: block; width: 100%; height: 100%; max-width: none; overflow: visible; }
.cs [hidden] { display: none !important; }
.cs__one { pointer-events: auto; touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; cursor: grab; transform-origin: 50% 50%; will-change: transform; }
.cs__one:active { cursor: grabbing; }
.cs__one.is-picked { filter: drop-shadow(0 0 5px #fff) drop-shadow(0 0 7px #2f7fd1); }
.cs.no-grab .cs__one { cursor: auto; pointer-events: none; }
.cs__flip { width: 100%; height: 100%; }
.cs .limb { transition: transform 200ms cubic-bezier(0.23, 1, 0.32, 1); }
.cs .man :is(.leg-a, .leg-b) { transform-origin: 47px 94px; }
.cs .man .arm-a { transform-origin: 39px 68px; } .cs .man .arm-b { transform-origin: 60px 68px; } .cs .man .item { transform-origin: 66px 92px; transition: transform 200ms ease; }
.cs .man.has-item .arm-b { transform: rotate(-52deg); } .cs .man.has-item .item { transform: rotate(52deg); }
.cs .man .eyes { transform-origin: 60px 35px; animation: cs-blink 3.4s linear infinite; }
.cs .man .mouth { transform-origin: 64px 46px; } .cs .man .head { transform-origin: 50px 54px; transition: transform 260ms cubic-bezier(0.23, 1, 0.32, 1); }
.cs .man.is-walking .leg-a, .cs .man.is-walking:not(.has-item) .arm-b { animation: cs-swing 420ms ease-in-out infinite alternate; }
.cs .man.is-walking :is(.leg-b, .arm-a) { animation: cs-swing 420ms ease-in-out infinite alternate-reverse; }
.cs .man.is-running :is(.leg-a, .leg-b, .arm-a, .arm-b) { animation-duration: 190ms; }
.cs .man.is-walking .cs__flip { animation: cs-bob 210ms ease-in-out infinite alternate; }
.cs .man.is-waving .arm-b { animation: cs-wave 260ms ease-in-out infinite alternate; }
.cs .man.is-clapping .arm-a { animation: cs-clap 170ms ease-in-out infinite alternate; } .cs .man.is-clapping .arm-b { animation: cs-clap 170ms ease-in-out infinite alternate-reverse; }
.cs .man.is-pointing .arm-b { animation: cs-point 340ms ease-in-out infinite alternate; } .cs .man.is-pointing .head { transform: rotate(12deg); }
.cs .man.is-lifting .arm-a { transform: rotate(168deg) scaleY(1.9); } .cs .man.is-lifting .arm-b { transform: rotate(-168deg) scaleY(1.9); }
.cs .man.is-beating .arm-b { animation: cs-beat 330ms cubic-bezier(0.6, 0, 0.8, 0.4) infinite; }
.cs .man.is-throwing .arm-b { animation: cs-throw 420ms cubic-bezier(0.23, 1, 0.32, 1) both; }
.cs .man.is-dancing .arm-a { animation: cs-dance-a 300ms ease-in-out infinite alternate; } .cs .man.is-dancing .arm-b { animation: cs-dance-b 300ms ease-in-out infinite alternate; }
.cs .man.is-dancing .cs__flip > svg { transform-origin: 50% 100%; animation: cs-sway 600ms ease-in-out infinite alternate; }
.cs .man.is-talking .mouth, .cs .is-talking .mouth { animation: cs-talk 110ms ease-in-out infinite alternate; }
.cs .is-flailing :is(.arm-a, .leg-b) { animation: cs-flail 130ms ease-in-out infinite alternate !important; }
.cs .is-flailing :is(.arm-b, .leg-a) { animation: cs-flail 130ms ease-in-out infinite alternate-reverse !important; }
.cs .cat .tail { transform-origin: 16px 40px; animation: cs-tail 700ms ease-in-out infinite alternate; }
.cs .cat .leg-a { transform-origin: 24px 50px; } .cs .cat .leg-b { transform-origin: 32px 50px; } .cs .cat .leg-c { transform-origin: 48px 50px; } .cs .cat .leg-d { transform-origin: 56px 50px; }
.cs .cat .eyes { transform-origin: 68px 27px; animation: cs-blink 2.6s linear infinite; } .cs .cat .mouth { transform-origin: 75px 35px; }
.cs .cat.is-walking :is(.leg-a, .leg-c) { animation: cs-swing 260ms ease-in-out infinite alternate; } .cs .cat.is-walking :is(.leg-b, .leg-d) { animation: cs-swing 260ms ease-in-out infinite alternate-reverse; }
.cs .cat.is-running :is(.leg-a, .leg-b, .leg-c, .leg-d) { animation-duration: 120ms; }
.cs .cat.is-eating .cs__flip > svg { transform-origin: 40% 100%; animation: cs-eat 240ms ease-in-out infinite alternate; }
.cs .hurt { opacity: 0; } .cs .is-hurt .hurt { opacity: 1; }
.cs .is-burnt svg [fill]:not([fill="none"]) { fill: #2b2426; } .cs .is-burnt svg [stroke] { stroke: #1d1719; } .cs .is-burnt svg .eyes * { fill: #fff; }
.cs .cs__say { z-index: 50; width: max-content; max-width: min(240px, calc(100% - 24px)); margin: 0; padding: 0.3em 0.95em; border: 2px solid var(--out); border-radius: 1.1em; background: #fff; color: #140304; font-size: var(--say, 16px); font-weight: 500; line-height: 1.55; letter-spacing: 0; text-align: center; text-wrap: balance; animation: cs-in 160ms ease-out; }
.cs .cs__say::after { content: ""; position: absolute; bottom: -7px; left: calc(var(--tip, 50%) - 6px); width: 11px; height: 11px; border: solid var(--out); border-width: 0 2px 2px 0; background: #fff; transform: rotate(45deg); }
.cs .is-gone { opacity: 0; transition: opacity 140ms ease; }
.cs__stage .cs__title { z-index: 5; bottom: auto; top: 7%; left: 50%; width: calc(100% - 32px); margin: 0; color: var(--title, #140304); font-size: var(--big, 40px); font-weight: 700; line-height: 1.3; text-align: center; transform: translateX(-50%); }
.cs__w { display: inline-block; font-weight: inherit; } .cs__w.is-off { opacity: 0; }
.cs__word { z-index: 9; white-space: nowrap; text-align: center; }
.cs__pow { z-index: 47; display: grid; place-items: center; } .cs__pow svg { grid-area: 1 / 1; } .cs__pow b { grid-area: 1 / 1; z-index: 1; color: #c81d24; font-weight: 800; line-height: 1; white-space: nowrap; }
.cs__thing { z-index: 42; } .cs__prop { z-index: 9; } .cs__front { z-index: 16; } .cs__big { z-index: 39; } .cs__crop { z-index: 8; transform-origin: 50% 100%; }
.cs__letter { z-index: 41; display: grid; place-items: center; font-weight: 800; line-height: 1; color: var(--ink, #c81d24); -webkit-text-stroke: 3px var(--out); paint-order: stroke fill; }
.cs__board { z-index: 4; display: grid; place-items: center; padding: 8px 16px; border: 3px solid var(--out); border-radius: 8px; background: #fffaf2; color: #140304; font-size: var(--say, 16px); font-weight: 700; line-height: 1.5; text-align: center; }
.cs__puff { z-index: 44; border: 2px solid var(--out); border-radius: 50%; background: #f2c14e; } .cs__puff.dust { border: 0; background: #cbb8ab; opacity: 0.8; }
.cs__wool { z-index: 43; border: 2px solid var(--out); border-radius: 50%; background: #fbf6ec; } .cs__rubble { z-index: 43; border: 2px solid var(--out); border-radius: 3px; } .cs__paper { z-index: 43; border-radius: 2px; }
.cs__cloud { z-index: 45; } .cs__cloud i { position: absolute; top: 50%; left: 50%; width: 46%; height: 60%; margin: -30% 0 0 -23%; border: 2.5px solid var(--out); border-radius: 50%; background: #efe6dc; }
.cs__cloud::after { content: ""; position: absolute; inset: 24% 20% 14%; border-radius: 50%; background: #efe6dc; } .cs__cloud b { position: absolute; z-index: 1; top: 34%; left: 38%; color: #c81d24; font-size: 26px; font-weight: 800; animation: cs-star 420ms ease-out infinite; }
.cs__ufo { z-index: 38; transform-origin: 50% 70%; } .cs__ufo .lamp { animation: cs-lamp 900ms steps(1) infinite; } .cs__ufo .lamp:nth-of-type(even) { animation-delay: -450ms; }
.cs__beam { z-index: 7; background: linear-gradient(rgb(120 230 140 / 0.75), rgb(120 230 140 / 0.12)); clip-path: polygon(34% 0, 66% 0, 100% 100%, 0 100%); opacity: 0; transition: opacity 260ms ease; } .cs__beam.is-on { opacity: 1; }
.cs__ray { z-index: 46; border-radius: 9px; background: linear-gradient(transparent, var(--ray) 30%, #fff 50%, var(--ray) 70%, transparent); transform-origin: 0 50%; }
.cs__blast { z-index: 46; border-radius: 50%; background: radial-gradient(circle, #fff6d8 0 22%, #f2c14e 40%, #e07b2c 58%, #c81d24 70%); }
.cs__flash { z-index: 60; width: 100%; height: 100%; background: #fff; }
.cs__town .win { fill: var(--win); } .cs__town.is-lit .win { fill: #ffd97a; } .cs__town .swim { animation: cs-swim 2.4s ease-in-out infinite alternate; }
.cs__rope { top: -8px; bottom: auto !important; width: 6px; margin-left: -3px; border: solid var(--out); border-width: 0 1px; background: #8a8f98; transform-origin: 50% 0; }
.cs__rope i { position: absolute; bottom: -34px; left: 50%; width: 68px; height: 68px; margin-left: -34px; border: 3px solid var(--out); border-radius: 50%; background: radial-gradient(circle at 34% 30%, #9aa0a8, #3a3d44 62%); }
.cs :is(.cs__stage, .cs__town) { transition: transform 1200ms cubic-bezier(0.6, 0, 0.3, 1); } .cs.is-over :is(.cs__stage, .cs__town) { transform: rotate(180deg); } .cs.is-over .cs__one { pointer-events: none; }
.cs__tools { position: absolute; z-index: 3; top: 10px; right: 10px; display: flex; gap: 6px; }
.cs__tools button { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 2px solid #140304; border-radius: 50%; background: #fff; color: #140304; cursor: pointer; }
.cs__tools svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.cs__tools [data-on="true"] .is-off, .cs__tools [data-on="false"] .is-on { display: none; }
.cs.is-paused :is(.cs__stage, .cs__town) * { animation-play-state: paused !important; }
@keyframes cs-swing { from { transform: rotate(-30deg); } to { transform: rotate(30deg); } }
@keyframes cs-bob { to { transform: translateY(-3px) scaleX(var(--d, 1)); } from { transform: scaleX(var(--d, 1)); } }
@keyframes cs-wave { from { transform: rotate(-150deg) scaleY(1.35); } to { transform: rotate(-112deg) scaleY(1.35); } }
@keyframes cs-clap { from { transform: rotate(-88deg); } to { transform: rotate(-60deg); } }
@keyframes cs-point { from { transform: rotate(-92deg); } to { transform: rotate(-72deg); } }
@keyframes cs-beat { from { transform: rotate(-160deg); } to { transform: rotate(-50deg); } }
@keyframes cs-throw { from { transform: rotate(-190deg); } to { transform: rotate(-50deg); } }
@keyframes cs-dance-a { from { transform: rotate(150deg); } to { transform: rotate(80deg); } }
@keyframes cs-dance-b { from { transform: rotate(-80deg); } to { transform: rotate(-150deg); } }
@keyframes cs-sway { from { transform: rotate(-6deg); } to { transform: rotate(6deg); } }
@keyframes cs-talk { from { transform: scaleY(0.4); } to { transform: scaleY(1.6); } }
@keyframes cs-flail { from { transform: rotate(-58deg); } to { transform: rotate(52deg); } }
@keyframes cs-blink { 0%, 94%, 100% { transform: none; } 97% { transform: scaleY(0.1); } }
@keyframes cs-tail { from { transform: rotate(-12deg); } to { transform: rotate(16deg); } }
@keyframes cs-eat { from { transform: rotate(4deg); } to { transform: rotate(15deg); } }
@keyframes cs-in { from { opacity: 0; } }
@keyframes cs-star { from { transform: translateY(20px); opacity: 1; } to { transform: translateY(-70px); opacity: 0; } }
@keyframes cs-lamp { 50% { opacity: 0.35; } }
@keyframes cs-swim { from { transform: translateX(-12px); } to { transform: translateX(12px); } }`;
  const dressed = new WeakSet();
  const dress = (root) => {                                                // once in every document; works under a strict Content-Security-Policy too
    const home = root.getRootNode();
    if (dressed.has(home)) return;
    dressed.add(home);
    try { const sheet = new CSSStyleSheet(); sheet.replaceSync(CSS); home.adoptedStyleSheets = [...home.adoptedStyleSheets, sheet]; } catch { const s = document.createElement("style"); s.textContent = CSS; (home.head ?? home).append(s); }
  };

  /* What stands behind them. "ground" is how high the floor is, "ink" the colour of the title */
  const hill = (c, y, d) => `<path d="${d}" fill="${c}"/>`;
  const skyline = (c, win, seed) => rows(16, (i) => { const h = 90 + ((i * 73 + seed * 41) % 130), x = i * 78; return `<rect x="${x}" y="${460 - h}" width="70" height="${h}" fill="${c}"/>${rows(3, (j) => `<rect x="${x + 12}" y="${472 - h + j * 30}" width="14" height="15" fill="${win}"/><rect x="${x + 42}" y="${472 - h + j * 30}" width="14" height="15" fill="${win}"/>`)}`; });
  const PLACES = {
    none: { ar: "شفاف", en: "Transparent", ground: 0, ink: "#140304" },
    street: { ar: "شارع", en: "Street", ground: 30, ink: "#140304", base: "#d9ecf4", svg: `${skyline("#b5cfdd", "#e4f2f8", 1)}<path d="M0 460h1200v140H0z" fill="#8a8f98"/><path d="M0 460h1200v14H0z" fill="#cfc6c5"/>` },
    garden: { ar: "جنينة", en: "Garden", ground: 34, ink: "#140304", base: "#e2f3ee", svg: `${hill("#bfe0cb", 0, "M0 420Q200 300 460 400T900 380t300 40v180H0z")}${hill("#9fcfae", 0, "M0 470Q300 390 620 455t580-20v165H0z")}<path d="M0 520h1200v80H0z" fill="#6fae7c"/>${rows(5, (i) => `<g transform="translate(${90 + i * 255} ${372 + (i % 2) * 22})"><path d="M-6 60h12v70H-6z" fill="#8f623e"/><circle cy="30" r="46" fill="${i % 2 ? "#5f9f6e" : "#76b184"}"/></g>`)}` },
    office: { ar: "مكتب", en: "Office", ground: 32, ink: "#140304", base: "#f3eee7", svg: `<path d="M0 520h1200v80H0z" fill="#c9a87e"/><path d="M0 512h1200v10H0z" fill="#e2d6c5"/>${rows(4, (i) => `<g transform="translate(${70 + i * 300} 170)"><rect width="170" height="150" rx="6" fill="#cfe4ee"/><path d="M57 0v150M113 0v150" stroke="#fffaf2" stroke-width="9"/><rect width="170" height="150" rx="6" fill="none" stroke="#fffaf2" stroke-width="12"/></g>`)}` },
    hall: { ar: "قاعة مؤتمرات", en: "Conference hall", ground: 34, ink: "#fffaf2", base: "#3b2430", svg: `<path d="M0 0h1200v600H0z" fill="#3b2430"/>${rows(13, (i) => `<path d="M${i * 96} 0q24 240-6 520h92q-24-280 6-520z" fill="${i % 2 ? "#57303f" : "#4a2935"}"/>`)}<path d="M0 505h1200v95H0z" fill="#8f623e"/><path d="M0 505h1200v12H0z" fill="#c98f4a"/>` },
    night: { ar: "ليل", en: "Night", ground: 30, ink: "#fffaf2", base: "#1d2440", svg: `${rows(40, (i) => `<circle cx="${(i * 197) % 1200}" cy="${(i * 83) % 330}" r="${1 + (i % 3)}" fill="#fff" opacity="0.7"/>`)}<circle cx="980" cy="110" r="46" fill="#f6ebc4"/>${skyline("#2c3558", "#f2c14e", 3)}<path d="M0 460h1200v140H0z" fill="#4a5170"/><path d="M0 460h1200v12H0z" fill="#6d7596"/>` },
    brand: { ar: "غامق", en: "Dark", ground: 0, ink: "#ffffff", base: "#2a0d10" },
    white: { ar: "أبيض", en: "White", ground: 0, ink: "#140304", base: "#ffffff" },
  };

  /* ==================== Settings ==================== */
  const LIMIT = { people: 14 };
  const DEFAULTS = { lang: "ar", people: ["abdo", "mosaad", "fawzy"], animals: {}, scenes: ["walk", "chat"], order: "shuffle", place: "street", colour: "", title: "", size: 1, speed: 1, talk: true, grab: true, sound: false, tools: true, motion: "auto", script: [] };
  const list = (v) => (Array.isArray(v) ? v : v ? [v] : []);
  const num = (v, a, b, d) => (Number.isFinite(Number(v)) && v !== "" && v !== null ? clamp(Number(v), a, b) : d);
  const tidyUp = (raw) => {                                                // whatever comes in, only sound settings go on
    const c = { ...DEFAULTS, ...raw };
    c.lang = SAY[c.lang] ? c.lang : "ar";
    c.people = list(c.people).map((p) => (typeof p === "string" ? { role: p } : { ...p })).filter((p) => p && ROLES[p.role]).slice(0, LIMIT.people);
    const n = {}; c.people.forEach((p, i) => { n[p.role] = (n[p.role] ?? 0) + 1; p.key = String(p.id ?? `${p.role}#${n[p.role]}`); if (p.role === "random" && !p.seed) p.seed = i * 7 + n[p.role]; });
    c.animals = Object.fromEntries(Object.keys(BEASTS).map((b) => [b, Math.round(num(c.animals?.[b], 0, BEASTS[b].max, 0))]));
    c.scenes = list(c.scenes).filter((s) => SCENES[s]); c.script = list(c.script).filter((s) => s && typeof s === "object").slice(0, 60);
    c.place = PLACES[c.place] ? c.place : "none"; c.colour = safe(c.colour, ""); c.title = String(c.title ?? "").slice(0, 90);
    c.size = num(c.size, 0.4, 2, 1); c.speed = num(c.speed, 0.25, 3, 1);
    return c;
  };
  const lookOf = (p) => { const base = p.role === "random" ? stranger(p.seed) : ROLES[p.role], l = { ...base, ...p }; l.gear = list(l.gear); l.size = num(l.size, 0.6, 1.6, 1); l.voice = num(l.voice, 80, 500, 160); return l; };
  const nameOf = (p, lang) => (typeof p.name === "string" && p.name ? p.name : p.role === "random" ? stranger(p.seed).name[lang === "ar" ? 0 : 1] : ROLES[p.role][lang] ?? p.role);

  /* ==================== 5. The engine ==================== */
  const mount = (where, first = {}) => {
    const root = typeof where === "string" ? document.querySelector(where) : where;
    if (!root) throw new Error(`Characters: nothing on this page matches ${where}`);
    root.characters?.destroy();
    dress(root);
    let cfg = tidyUp(first), say = SAY[cfg.lang];
    const make = (cls, home = root, tag = "div") => { const el = document.createElement(tag); el.className = cls; home.append(el); return el; };
    root.classList.add("cs");
    const layer = (cls) => { const el = make(cls); el.setAttribute("aria-hidden", "true"); return el; };
    const sky = layer("cs__sky"), town = layer("cs__town"), stage = layer("cs__stage"), tools = make("cs__tools"), titleBox = make("cs__title", stage, "p");

    /* ---------- Sound: made here, no files. A browser lets it start only after a click or a tap ---------- */
    let ctx = null, out = null, noise = null;
    const wake = () => {
      if (!cfg.sound) return;
      try {
        if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createGain(); out.gain.value = 0.24; out.connect(ctx.createDynamicsCompressor()).connect(ctx.destination); noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
        if (running()) ctx.resume().catch(() => {});
      } catch { /* no sound here */ }
    };
    const band = (f, q) => { const n = ctx.createBiquadFilter(); n.type = "bandpass"; n.frequency.value = f; n.Q.value = q; return n; };
    const fade = (at, dur, vol) => { const g = ctx.createGain(); g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.0005, at + dur); return g; };
    const hit = (f, q, dur, vol, wait = 0) => { const at = ctx.currentTime + wait, s = ctx.createBufferSource(); s.buffer = noise; s.connect(band(f, q)).connect(fade(at, dur, vol)).connect(out); s.start(at, Math.random() * 0.5, dur + 0.05); };
    const tone = (type, f0, f1, dur, vol, wait = 0, through) => { const at = ctx.currentTime + wait, o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, at); o.frequency.linearRampToValueAtTime(f1, at + dur); (through ? o.connect(through) : o).connect(fade(at, dur, vol)).connect(out); o.start(at); o.stop(at + dur + 0.02); };
    const SOUND = {
      glass() { hit(3200, 0.8, 0.28, 2.4); [2300, 3100, 4200, 5200].forEach((f, i) => tone("sine", f * rnd(0.9, 1.1), f, 0.3, 0.2, i * 0.045)); hit(5200, 3, 0.4, 0.8, 0.12); },
      bang() { hit(180, 1, 0.16, 2.6); tone("sine", 130, 60, 0.16, 0.8); },
      thud() { hit(140, 1.2, 0.14, 2); tone("sine", 110, 50, 0.14, 0.6); },
      bark() { [0, 0.17].forEach((t) => { tone("sawtooth", 420, 180, 0.12, 1.3, t, band(700, 1.6)); hit(900, 1.2, 0.09, 1.4, t); }); },
      baa() { const m = band(900, 2.4); for (let i = 0; i < 6; i++) tone("sawtooth", i % 2 ? 300 : 345, i % 2 ? 340 : 300, 0.1, 0.9, i * 0.085, m); },
      zap() { tone("square", 1700, 160, 0.2, 0.35); tone("sawtooth", 900, 90, 0.22, 0.4); },
      hum() { tone("sine", 130, 240, 1.4, 0.5); tone("triangle", 260, 470, 1.4, 0.25, 0.1); },
      crunch() { hit(2400, 1.5, 0.06, 1.8); hit(1500, 1.5, 0.07, 1.4, 0.08); },
      quack() { tone("sawtooth", 330, 250, 0.16, 1.1, 0, band(1100, 3)); tone("sawtooth", 300, 220, 0.18, 1, 0.18, band(1000, 3)); },
      trip() { [392, 370, 440, 415, 494].forEach((f, i) => tone("sine", f, f * 1.12, 0.6, 0.35, i * 0.16)); },
      slap() { hit(1900, 0.7, 0.09, 3.4); hit(420, 1, 0.12, 2); tone("square", 240, 90, 0.09, 0.3); },
      boom() { hit(120, 0.5, 1.6, 4); hit(500, 0.5, 0.7, 2.4, 0.04); tone("sine", 95, 24, 1.3, 2); },
      boing() { tone("triangle", 180, 520, 0.22, 0.35); },
      whoosh() { hit(900, 1.2, 0.24, 0.7); },
      crash() { hit(260, 0.7, 0.5, 2.6); hit(900, 0.8, 0.3, 1.2, 0.05); tone("sine", 90, 38, 0.45, 0.9); },
      hammer() { hit(1500, 3, 0.07, 1.6); tone("square", 320, 210, 0.05, 0.12); },
      dum() { tone("sine", 150, 78, 0.2, 1); hit(160, 1.5, 0.08, 1); },
      tek() { hit(2600, 4, 0.05, 1.5); },
      chime() { [523, 659, 784, 1047].forEach((f, i) => tone("triangle", f, f, 0.5, 0.35, i * 0.11)); },
      roar() { tone("sawtooth", 170, 250, 0.35, 1.2, 0, band(520, 1.5)); tone("sawtooth", 250, 110, 0.8, 1.2, 0.33, band(420, 1.5)); },
      meow() { const m = band(1300, 2); tone("sawtooth", rnd(480, 640), rnd(620, 820), 0.22, 0.8, 0, m); tone("sawtooth", 740, 430, 0.4, 0.8, 0.2, band(1000, 2)); },
      talk(text, voice) { const n = clamp(Math.round(text.length / 4), 3, 8); for (let i = 0; i < n; i++) { const f = voice * rnd(0.9, 1.25); tone("sawtooth", f, f * 1.06, 0.1, 1, i * 0.115, band(any([520, 720, 400, 900]), 4)); } },
    };
    const play = (name, ...rest) => { if (cfg.sound && ctx?.state === "running") SOUND[name](...rest); };

    /* ---------- The clock and what it moves ---------- */
    const G = 2500, all = [], bits = [], words = [], loose = [], houses = [], pieces = new Set();
    let sleeps = [], tweens = [];
    let W = 0, H = 0, k = 1, few = false, now = 0, last = 0, frame = 0, seen = true, paused = false, dead = false, story = false;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let still = calm && cfg.motion !== "always";                            // the visitor asked for less motion: a still picture, and the play button starts it
    const sleep = (ms) => new Promise((ok) => sleeps.push([now + ms, ok]));
    const tween = (ms, step) => new Promise((ok) => tweens.push({ from: now, ms, step, ok }));
    const box = () => stage.getBoundingClientRect();
    const running = () => !dead && !paused && !still && seen && !document.hidden;
    const piece = (cls, w, h, svg = "") => { const el = make(cls, stage); el.style.width = `${w}px`; el.style.height = `${h}px`; el.innerHTML = svg; pieces.add(el); return el; };
    const lose = (el) => { pieces.delete(el); el.remove(); };
    const at = (el, x, y, more = "") => { el.style.transform = `translate3d(${x}px, ${-y}px, 0) ${more}`; };

    const measure = () => {
      const w0 = W;
      W = root.clientWidth || 600; H = root.clientHeight || 300; few = W < 640;
      const ground = Math.round(PLACES[cfg.place].ground * clamp(H / 420, 0.5, 1.2));
      H -= ground;
      k = cfg.size * (W < 480 ? 0.7 : W < 768 ? 0.8 : W < 1100 ? 0.9 : 1) * clamp(H / 330, 0.5, 1);
      [town, stage].forEach((el) => { el.style.bottom = `${ground}px`; });
      root.style.setProperty("--say", `${clamp(Math.round(16 * Math.sqrt(k)), 12, 21)}px`); root.style.setProperty("--big", `${clamp(W * 0.052, 20, 58) * clamp(H / 360, 0.6, 1)}px`);
      all.forEach((a) => { fit(a); if (w0 && w0 !== W) { a.x *= W / w0; if (a.goal) a.goal.x *= W / w0; } });
      if (w0 && w0 !== W) [...houses, ...loose].forEach((o) => { o.x *= W / w0; o.blocks?.forEach((b) => { b.drawn = null; }); });
      words.forEach((w) => { w.w = w.el.offsetWidth; w.h = w.el.offsetHeight; });
      if (still) picture();
    };

    /* ---------- Who is here ---------- */
    const fit = (a) => { a.w = a.w0 * a.look.size * k; a.h = a.h0 * a.look.size * k; a.el.style.width = `${a.w}px`; a.el.style.height = `${a.h}px`; };
    const skin = (a, look, svg) => { a.look = look; if (a.svg !== svg) { a.svg = svg; a.flip.innerHTML = svg; } a.el.classList.toggle("has-item", a.kind === "man" && !!look.hold && look.hold !== "none"); a.armed = look.hold === "stick"; fit(a); };
    const actor = (kind, breed, look, svg, w0, h0, lane) => {
      const a = { kind, breed, w0, h0, lane, x: -400, y: 0, vx: 0, vy: 0, r: 0, vr: 0, d: 1, state: "hid", until: 0, goal: null, busy: 0, next: now + rnd(300, 3000), scale: 1 };
      a.el = make(`cs__one ${kind}`, stage); a.flip = make("cs__flip", a.el); a.el.hidden = true; a.el.style.zIndex = 10 + lane;
      a.el.addEventListener("pointerdown", (e) => grab(a, e));
      skin(a, look, svg); all.push(a);
      return a;
    };
    let count = 0;
    const person = (p) => { const l = lookOf(p), a = actor("man", "man", l, PERSON(l), 100, 130, count++ % 3); a.pack = ROLES[p.role].pack ?? "ours"; a.key = p.key; a.role = p.role; a.name = nameOf(p, cfg.lang); a.lines = list(p.lines).filter(Boolean); return a; };
    const beast = (breed, i) => {
      const b = BEASTS[breed], s = i ? 0.86 + ((i * 37) % 30) / 100 : 1, l = { size: 1, voice: 420, ...b.looks[i % b.looks.length] };
      if (b.person) { const a = actor("man", breed, l, PERSON({ ...l, hold: "none" }), b.w, b.h, i % 3); a.pack = "alien"; a.lines = []; return a; }
      l.size = s; return actor("cat", breed, l, b.draw(l), b.w, b.h, i % 4);
    };
    const pose = (a, name, on = true) => a.el.classList.toggle(`is-${name}`, on);
    const POSES = ["walking", "running", "waving", "clapping", "pointing", "lifting", "beating", "throwing", "dancing", "talking", "flailing", "eating", "hurt", "burnt"];
    const face = (a, d) => { if (d && d !== a.d) { a.d = d; a.flip.style.transform = `scaleX(${d})`; a.flip.style.setProperty("--d", d); } };
    const is = (a, state, ms = 0) => { a.state = state; a.until = now + ms; pose(a, "flailing", state === "held" || state === "air"); if (state !== "on") { pose(a, "walking", false); pose(a, "running", false); } a.el.hidden = state === "hid" || state === "out"; };
    const draw = (a) => { const lie = Math.abs(Math.sin(a.r)) * (a.h - a.w * 0.62) / 2; at(a.el, a.x - a.w / 2, a.y - lie + a.lane * 6 * k + (a.scale - 1) * a.h / 2, `rotate(${a.r}rad) scale(${a.scale})`); };
    const drop = (a) => { all.forEach((c) => { if (c.on === a) { c.on = null; c.vx = rnd(-260, 260); c.vy = 420; c.vr = 4; is(c, "air"); } }); a.on = null; };
    /* Leaves for good: walks out by the nearest side, whatever the scene is doing. A scene that still holds this one goes on without waiting */
    const dismiss = (a) => { if (a.gone) return; a.gone = true; a.busy = 0; a.goal?.ok(); a.goal = null; words.filter((w) => w.a === a).forEach(hush); if (a.state === "hid" || a.state === "out" || still) return bury(a); if (a.state === "roof" || a.state === "glass" || a.state === "ride") { a.scale = 1; is(a, "air"); } POSES.forEach((p) => p !== "flailing" && pose(a, p, false)); };
    const bury = (a) => { drop(a); const i = all.indexOf(a); if (i >= 0) all.splice(i, 1); a.el.remove(); is(a, "hid"); };
    const enter = (a, side = any([-1, 1]), back = 0) => { a.x = side < 0 ? -a.w * 0.7 - back : W + a.w * 0.7 + back; a.y = a.r = 0; a.scale = 1; is(a, "on"); draw(a); };
    const home = () => rnd(Math.min(60 * k, W * 0.15), W - Math.min(60 * k, W * 0.15));
    const arrive = (a, i = 0) => { if (still) return; enter(a, a.lane % 2 ? 1 : -1, i * 50 * k); go(a, home(), 300); };

    /* Walks there, whatever happens on the way: picked up or knocked over, he gets up and goes on */
    const go = (a, x, speed = 170) => new Promise((ok) => { if (a.gone) return ok(); a.goal?.ok(); a.goal = { x, speed, ok }; });
    const ready = async (a) => { while (a.state !== "on" && !a.gone) await sleep(120); };
    const reach = (a, x, speed = 330, limit = 3600) => Promise.race([go(a, clamp(x, 34 * k, W - 34 * k), speed).then(() => ready(a)), sleep(limit)]);
    const cry = (a) => play(a.kind === "cat" ? BEASTS[a.breed].sound : "meow");
    const hush = (w) => { const i = words.indexOf(w); if (i >= 0) words.splice(i, 1); pose(w.a, "talking", false); w.el.classList.add("is-gone"); setTimeout(() => w.el.remove(), 160); };
    const speak = async (a, text, ms = 700 + String(text ?? "").length * 55) => {
      if (!a || a.gone || !text || a.state === "hid" || a.state === "out") return;
      words.filter((w) => w.a === a).forEach(hush);
      if (!cfg.talk) { await sleep(ms * 0.6); return; }
      while (words.length >= (few ? 2 : 4)) hush(words[0]);
      const el = make("cs__say", stage, "p"); el.textContent = text; el.dir = "auto";
      const w = { a, el, w: el.offsetWidth, h: el.offsetHeight };
      words.push(w); bubbles(); pose(a, "talking");
      if (a.kind === "cat") cry(a); else play("talk", String(text), a.look.voice);
      await sleep(ms);
      if (words.includes(w)) hush(w);
    };
    const doing = async (a, name, what) => { if (!a) return; pose(a, name); await what; pose(a, name, false); };
    const point = (a, text, ms) => doing(a, "pointing", speak(a, text, ms));
    const wave = (a, text, ms) => doing(a, "waving", speak(a, text, ms));
    const lineOf = (a) => any(a.lines?.length ? a.lines : say.lines[a.pack] ?? say.beep);

    const settle = (a) => {
      const hard = Math.hypot(a.vx, a.vy);
      a.y = 0; a.hot = false; a.roof = null;
      if (a.kind === "cat") { a.r = 0; a.vx = a.vy = 0; if (hard > 500) play("boing"); is(a, "on"); squash(a); return; }      // animals land on their feet
      if (hard < 760 && Math.abs(Math.sin(a.r)) < 0.5 && Math.cos(a.r) > 0) { a.r = 0; is(a, "on"); squash(a); play("thud"); return; }
      if (a.vy < -520) { a.vy *= -0.32; a.vx *= 0.6; a.vr *= 0.5; play("thud"); puff(a.x, 0, "dust"); return; }
      a.vx = a.vy = 0; a.r = Math.sin(a.r) < 0 ? -Math.PI / 2 : Math.PI / 2;
      is(a, "down", rnd(700, 1300)); play("thud"); puff(a.x, 0, "dust");
      if (Math.random() < (story ? 0.12 : 0.5)) speak(a, any(say.ouch), 1300);
    };
    const squash = (a) => a.flip.firstChild?.animate?.([{ scale: "1 1" }, { scale: "1.12 0.82" }, { scale: "1 1" }], 220);
    const fling = (a, vx, vy, vr = rnd(-9, 9)) => { if (a.gone) return; drop(a); a.vx = vx * k; a.vy = vy * Math.sqrt(k); a.vr = a.kind === "cat" ? vr / 2 : vr; is(a, "air"); };
    const move = (a, dt) => {
      if (a.state === "on") {
        if (a.gone && !a.goal) { const side = a.x < W / 2 ? -1 : 1; a.goal = { x: side < 0 ? -a.w : W + a.w, speed: 420, ok: () => bury(a) }; }
        const g = a.goal;
        pose(a, "walking", !!g); pose(a, "running", !!g && g.speed > 260);
        if (g) { face(a, Math.sign(g.x - a.x)); const s = g.speed * k * dt; if (Math.abs(g.x - a.x) <= s) { a.x = g.x; a.goal = null; g.ok(); } else a.x += Math.sign(g.x - a.x) * s; }
      } else if (a.state === "held") {
        const x = a.x;
        a.x += (a.px - a.x) * Math.min(1, dt * 20); a.y += (Math.max(0, a.py) - a.y) * Math.min(1, dt * 20); a.r += (clamp((a.x - x) / dt / -1500, -0.9, 0.9) - a.r) * Math.min(1, dt * 9);
      } else if (a.state === "air") {
        a.vy -= G * k * dt; a.x += a.vx * dt; a.y += a.vy * dt; a.r += a.vr * dt;
        const edge = a.w * 0.35;
        if (a.x < edge || a.x > W - edge) {
          if (Math.abs(a.vx) > 1050 || a.x < -40 || a.x > W + 40) { if (a.x < -a.h || a.x > W + a.h) { if (a.gone) return bury(a); a.x = clamp(a.x, -a.h, W + a.h); a.r = a.y = a.vx = a.vy = 0; is(a, "out", rnd(1600, 2600)); } }      // thrown out of the picture
          else { a.x = clamp(a.x, edge, W - edge); a.vx *= -0.5; play("thud"); }
        }
        if (a.hot && Math.hypot(a.vx, a.vy) > 340 && a.y > 12 && strike(a.x, a.y + a.h / 2, a.vx)) { a.hot = false; a.vx *= -0.35; play("bang"); }
        if (a.state === "air" && a.y <= 0 && a.vy < 0) settle(a);
        else if (Math.hypot(a.vx, a.vy) > 480 * k && !a.soft) all.forEach((b) => { if (b !== a && b.state === "on" && !b.gone && now > (b.safe ?? 0) && Math.abs(b.x - a.x) < (a.w + b.w) * 0.27 && a.y < b.h * 0.75) { b.safe = now + 900; fling(b, a.vx / k * 0.55 + rnd(-90, 90), rnd(340, 560)); a.vx *= 0.7; play("bang"); puff(b.x, b.h * 0.6); if (Math.random() < (story ? 0.05 : 0.4)) speak(b, b.kind === "man" ? say.look : any(say[BEASTS[b.breed].sound]), 1100); } });
      } else if (a.state === "roof") { if (!a.roof?.blocks.at(-1)?.flat) fling(a, rnd(-260, 260), 260); }
      else if (a.state === "down") { if (now > a.until) is(a, "up", 260); }
      else if (a.state === "up") { a.r *= Math.max(0, 1 - dt * 12); if (now > a.until) { a.r = 0; is(a, "on"); } }
      else if (a.state === "ride") { if (!a.on || a.on.state !== "on" || now > a.until) { a.on = null; fling(a, rnd(-1, 1) * 320, 420, 0); } else { a.x = a.on.x; a.y = a.on.h - 12 * k; } }
      else if (a.state === "out" && now > a.until) { is(a, "on"); if (!a.goal) go(a, home(), 260); if (a.kind === "man") speak(a, say.back, 1800); }
    };
    /* What each one does when nothing is asked of him */
    const idle = (a) => {
      if (a.busy || a.goal || a.gone || a.state !== "on" || now < a.next) return;
      a.next = now + (a.kind === "cat" ? rnd(700, 3200) : rnd(1800, 5200));
      if (a.x < 16 || a.x > W - 16) { go(a, home(), 220); return; }
      const what = Math.random();
      if (what < 0.5) go(a, home(), a.kind === "cat" ? rnd(110, 380) : rnd(90, 170));
      else if (a.kind === "cat") { if (what < 0.68) { play("boing"); fling(a, a.d * rnd(60, 200), rnd(420, 700), 0); } else if (what < 0.76) speak(a, any(say[BEASTS[a.breed].sound]), 900); }
      else if (what < 0.66 && !words.length) speak(a, lineOf(a));
      else if (what < 0.8) face(a, -a.d);
    };

    const loop = (t) => {
      frame = requestAnimationFrame(loop);
      const dt = Math.min(0.034, (t - last) / 1000 || 0.016) * cfg.speed; last = t;
      for (let left = dt; left > 0.0001; left -= 0.034) step(Math.min(left, 0.034));
    };
    const step = (dt) => {
      now += dt * 1000;
      const due = sleeps.filter((s) => s[0] <= now); if (due.length) { sleeps = sleeps.filter((s) => s[0] > now); due.forEach((s) => s[1]()); }
      [...tweens].forEach((w) => { if (!tweens.includes(w)) return; const p = Math.min(1, (now - w.from) / w.ms); w.step(p); if (p === 1) { const i = tweens.indexOf(w); if (i >= 0) tweens.splice(i, 1); w.ok(); } });
      [...all].forEach((a) => { if (a.state !== "hid" && a.state !== "glass") { move(a, dt); draw(a); idle(a); } });
      stand(dt); [...loose].forEach((l) => fall(l, dt));
      for (let i = bits.length; i--;) { const b = bits[i]; b.vy -= G * k * dt * (b.light ?? 1); b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.vr * dt; if (b.y < 0) { b.y = 0; if (b.vy < -260 && !b.light) { b.vy *= -0.3; b.vx *= 0.5; b.vr *= 0.4; } else b.vx = b.vy = b.vr = 0; } at(b.el, b.x, b.y, `rotate(${b.r}rad) scale(${b.s})`); if (now > b.until) { bits.splice(i, 1); lose(b.el); } else if (now > b.until - 400) b.el.style.opacity = (b.until - now) / 400; }
      bubbles();
    };
    const bubbles = () => {
      const placed = [];
      words.forEach((w) => {
        const x = clamp(w.a.x, w.w / 2 + 8, Math.max(w.w / 2 + 8, W - w.w / 2 - 8));
        let y = w.a.y + (Math.abs(Math.sin(w.a.r)) > 0.6 ? w.a.w : w.a.h * w.a.scale) + 12 + w.a.lane * 6 * k + (w.a.look.hat && w.a.look.hat !== "none" ? 6 * k : 0);
        if (all.some((c) => c.on === w.a)) y += 46 * k;
        placed.forEach((p) => { if (Math.abs(p.x - x) < (p.w + w.w) / 2 + 6 && Math.abs(p.y - y) < Math.max(p.h, w.h) + 8) y = p.y + p.h + 10; });
        y = Math.min(H - w.h - 6, y); placed.push({ x, y, w: w.w, h: w.h });
        at(w.el, x - w.w / 2, y); w.el.style.setProperty("--tip", `${clamp(w.a.x - x + w.w / 2, 18, w.w - 18)}px`);
      });
    };
    const beat = () => { cancelAnimationFrame(frame); root.classList.toggle("is-paused", !running()); if (running()) { last = performance.now(); frame = requestAnimationFrame(loop); if (cfg.sound) ctx?.resume().catch(() => {}); } else ctx?.suspend().catch(() => {}); };

    /* ---------- Small effects ---------- */
    const puff = (x, y, kind = "") => { for (let i = 0; i < 5; i++) { const s = (kind ? 24 : 12) * k, el = piece(`cs__puff ${kind}`, s, s), a = Math.PI * (i + 0.5) / 5; tween(420, (p) => { at(el, x - s / 2 + Math.cos(a) * 60 * k * p, y + Math.sin(a) * 46 * k * p, `scale(${1.2 - p})`); el.style.opacity = 1 - p; }).then(() => lose(el)); } };
    const bit = (el, x, y, vx, vy, life, s = 1, light) => bits.push({ el, x, y, vx: vx * k, vy: vy * k, r: rnd(0, 6), vr: rnd(-12, 12), s, until: now + life, light });
    const thing = (name, s = 1) => { const [w, h, svg] = THINGS[name]; const el = piece("cs__thing", w * k * s, h * k * s, svg); return [el, w * k * s, h * k * s]; };
    const shake = (big) => [stage, town].forEach((el) => el.animate?.([{ translate: "0 0" }, { translate: big ? "-9px 6px" : "-5px 3px" }, { translate: big ? "8px -6px" : "4px -3px" }, { translate: "-2px 1px" }, { translate: "0 0" }], big ? 320 : 240));
    const pow = (x, y, big = 1, text = any(say.pow)) => {
      const s = 128 * k * big, el = piece("cs__pow", s, s * 0.78, '<svg viewBox="0 0 128 100"><path d="M64 3l11 18 20-13-2 22 28-3-17 18 21 11-25 8 11 20-25-5-2 19-19-13-14 14-8-19-24 7 8-20-24-4 18-15L3 32l26-3-4-22 21 13z" fill="#f2c14e" stroke="var(--out)" stroke-width="3.5" stroke-linejoin="round"/></svg><b dir="auto"></b>'), tilt = rnd(-14, 14);
      el.lastChild.textContent = text; el.lastChild.style.fontSize = `${Math.min(s * 0.24, s * 1.05 / text.length)}px`;
      x = clamp(x, s / 2, Math.max(s / 2, W - s / 2)); y = clamp(y, s * 0.4, Math.max(s * 0.4, H - s * 0.5));
      return tween(620, (p) => { at(el, x - s / 2, y - s * 0.39, `rotate(${tilt}deg) scale(${p < 0.16 ? 0.5 + p * 4 : 1.14 - Math.min(0.14, (p - 0.16) * 0.8)})`); el.style.opacity = p > 0.75 ? (1 - p) * 4 : 1; }).then(() => lose(el));
    };
    const confetti = (n = 40) => { for (let i = 0; i < n; i++) { const s = rnd(6, 11) * k, el = piece("cs__paper", s, s * 1.6); el.style.background = any(["#c81d24", "#f2c14e", "#3c86c4", "#4f9a6a", "#8779bd", "#e07b2c"]); bit(el, rnd(0, W), H + rnd(0, 160), rnd(-60, 60), 0, rnd(3200, 5200), 1, 0.07); } };
    const carry = async (el, w, x0, y0, x1, y1, ms, up = 60, spin = 0, s0 = 1, s1 = 1) => tween(ms, (p) => at(el, x0 + (x1 - x0) * p - w / 2, y0 + (y1 - y0) * p + Math.sin(p * Math.PI) * up * k, `rotate(${p * spin}rad) scale(${s0 + (s1 - s0) * p})`));

    /* ---------- Hands of the visitor ---------- */
    const near = (a) => people().filter((b) => b !== a).sort((b, c) => Math.abs(b.x - a.x) - Math.abs(c.x - a.x))[0];
    const grab = (a, e) => {
      if (e.button || !cfg.grab || a.gone || still || paused || !["on", "air", "down", "up", "ride", "roof"].includes(a.state)) return;
      e.preventDefault(); wake();
      const spot = (ev) => { const b = box(); return [ev.clientX - b.left, b.bottom - ev.clientY]; }, [sx, sy] = spot(e), ox = a.x - sx, oy = a.y - sy, trail = [], id = e.pointerId;
      let far = false;
      const lift = () => { far = true; drop(a); a.px = a.x; a.py = a.y; a.vx = a.vy = a.vr = 0; is(a, "held"); a.el.style.zIndex = 40; if (a.kind === "cat") cry(a); else speak(a, any(say.held), 1300); };
      try { a.el.setPointerCapture(id); } catch { /* the finger is already gone */ }
      const drag = (ev) => { if (ev.pointerId !== id || a.gone) return; const [x, y] = spot(ev); if (!far) { if (Math.hypot(x - sx, y - sy) < 6) return; lift(); } a.px = x + ox; a.py = y + oy; trail.push([performance.now(), x, y]); while (trail.length > 2 && trail[0][0] < performance.now() - 90) trail.shift(); };
      const off = (ev) => {
        if (ev.pointerId !== id) return;
        ["pointermove", "pointerup", "pointercancel"].forEach((t, i) => a.el.removeEventListener(t, i ? off : drag));
        a.el.style.zIndex = 10 + a.lane;
        if (!far) { if (ev.type === "pointerup") { cfg.onPick?.(a.key ?? null, a.breed); if (a.state === "on" && !a.busy) { squash(a); speak(a, a.kind === "man" ? lineOf(a) : any(say[BEASTS[a.breed].sound])); } } return; }
        if (a.state !== "held") return;
        const [t0, x0, y0] = trail[0] ?? [0, 0, 0], [t1, x1, y1] = trail.at(-1) ?? [0, 0, 0], s = Math.max(16, t1 - t0) / 1000, fresh = performance.now() - t1 < 80;
        a.vx = fresh ? clamp((x1 - x0) / s, -2600, 2600) : 0; a.vy = fresh ? clamp((y1 - y0) / s, -2200, 2200) : 0; a.vr = clamp(-a.vx / 140, -14, 14); is(a, "air"); a.hot = Math.hypot(a.vx, a.vy) > 420; a.roof = null; if (a.hot) play("whoosh");
      };
      a.el.addEventListener("pointermove", drag); a.el.addEventListener("pointerup", off); a.el.addEventListener("pointercancel", off);
    };

    /* ---------- Who can take part, always asked anew: the cast may change in the middle of a scene ---------- */
    const here = (a) => a.state === "on" && !a.gone, cast = (l) => l.filter(here);
    const crowd = () => all.filter((a) => a.kind === "man" && a.breed === "man" && !a.guest && !a.gone);
    const people = () => cast(crowd()), beasts = (b) => all.filter((a) => a.breed === b && !a.gone), role = (...names) => people().find((a) => names.includes(a.role));
    const side = (a) => crowd().indexOf(a) % 2, foes = (a) => people().filter((b) => side(b) !== side(a)), closest = (a, l) => l.filter((b) => b !== a).sort((b, c) => Math.abs(b.x - a.x) - Math.abs(c.x - a.x))[0];
    const busy = async (l, what) => { l.forEach((a) => a.busy++); try { return await what(); } finally { l.forEach((a) => { a.busy = Math.max(0, a.busy - 1); }); } };
    const guest = (what, n = 1) => times(n, (i) => { const a = ROLES[what] ? person({ role: what, key: `guest-${what}` }) : beast(what, i); a.guest = true; a.busy = 1; return a; });
    /* Those of this kind who live here, or visitors who come for the scene when there are none */
    const some = (breed, n) => { const l = beasts(breed).filter((a) => !a.guest); return l.length ? [l, false] : [guest(breed, n), true]; };

    /* ---------- Loose things: floors and words that have come off ---------- */
    const shed = (l) => { const i = loose.indexOf(l); if (i >= 0) loose.splice(i, 1); l.el.remove(); };
    const rubble = (x, y, colour, n = 4) => { for (let i = 0; i < n; i++) { const w = rnd(9, 24) * k, el = piece("cs__rubble", w, w * rnd(0.5, 0.9)); el.style.background = colour; bit(el, x + rnd(-20, 20), Math.max(0, y), rnd(-300, 300), rnd(120, 480), rnd(1500, 3000)); } };
    const fall = (l, dt) => {
      if (!l.rest) {
        l.vy -= G * k * dt; l.x += l.vx * dt; l.y += l.vy * dt; l.r += l.vr * dt;
        const half = Math.abs(Math.cos(l.r)) * l.h / 2 + Math.abs(Math.sin(l.r)) * l.w / 2;
        if (l.x < l.w / 2 || l.x > W - l.w / 2) { l.x = clamp(l.x, l.w / 2, Math.max(l.w / 2, W - l.w / 2)); l.vx *= -0.5; }
        if (Math.hypot(l.vx, l.vy) > 420 * k) all.forEach((b) => { if (here(b) && now > (b.safe ?? 0) && Math.abs(b.x - l.x) < b.w * 0.3 + l.w * 0.4 && l.y - l.h / 2 < b.h * 0.8) { b.safe = now + 1500; fling(b, l.vx / k * 0.4 + rnd(-120, 120), rnd(260, 460)); play("bang"); } });
        if (l.y < half && l.vy < 0) {
          const hard = -l.vy; l.y = half;
          if (l.floor) { puff(l.x, 0, "dust"); rubble(l.x, 0, l.colour, few ? 3 : 5); play("crash"); return shed(l); }
          if (hard > 260) { l.vy = hard * 0.3; l.vx *= 0.6; l.vr *= 0.45; play("thud"); } else { l.vx = l.vy = l.vr = 0; l.rest = true; l.flat = Math.round(l.r / Math.PI) * Math.PI; }
        }
      } else if (Math.abs(l.r - l.flat) > 0.005) { l.r += (l.flat - l.r) * Math.min(1, dt * 12); l.y = Math.abs(Math.cos(l.r)) * l.h / 2 + Math.abs(Math.sin(l.r)) * l.w / 2; }
      at(l.el, l.x - l.w / 2, l.y - l.h / 2, `rotate(${l.r}rad)`);
      if (now > l.until) shed(l);
    };
    const freeFall = (el, w, h, x, y, vx, vy, vr, more = {}) => { const l = { el, w, h, x, y, vx, vy, vr, r: 0, until: Infinity, ...more }; loose.push(l); return l; };

    /* ---------- The town ---------- */
    const roofTop = (h) => h.blocks.reduce((s, b) => s + b.h - 1, 0);
    const lot = (x, w) => { const kind = KINDS[any(Object.keys(KINDS))], [a, b] = kind.tall ?? [0.5, 0.75], h = { x, w, blocks: [], kind, colour: any(kind.c), tall: rnd(a, b), shape: any(SHAPES), roof: any(ROOFS), signs: say.signs }; houses.push(h); return h; };
    const SHAPES = [() => [1, 0, 0], (i) => [1 - i * 0.08, 0, 0], (i) => [0.8 + i * 0.07, 0, 0], (i) => [0.9, (i % 2 ? 1 : -1) * 0.07, 0], (i) => [0.92, 0, (i % 2 ? 1 : -1) * 2.6]];
    const block = (h, w, high, svg, more = {}) => { const el = make("cs__floor", town); el.style.width = `${w}px`; el.style.height = `${high}px`; el.innerHTML = svg; return { el, w, h: high, y: 0, colour: h.colour, ...more }; };
    const drawFloor = (h) => { const i = h.blocks.filter((b) => !b.top).length, [wide, dx, lean] = i ? h.shape(i) : [1, 0, 0]; return block(h, h.w * clamp(wide, 0.55, 1.12), h.w * (i ? h.tall : 0.625), `<svg viewBox="0 0 120 75" preserveAspectRatio="none">${h.kind.wall(h.colour)}${i ? any(h.kind.floors)() : DOOR(any(h.signs), any(["#3c86c4", "#e0353c", "#4f9a6a"]))}</svg>`, { dx: dx * h.w, lean }); };
    const drawRoof = (h) => block(h, h.w, h.w * h.roof.h / 120, `<svg viewBox="0 0 120 ${h.roof.h}">${h.roof.svg}</svg>`, { top: true, colour: "#b9512f", flat: h.roof.flat ? h.w * h.roof.flat / 120 : 0 });
    /* From somebody's hands to its place in the wall. The roof is pushed up by a new floor under it */
    const lay = async (h, b, a, ms = 430) => {
      const i = h.blocks.findIndex((o) => o.top), x0 = a.x, y0 = a.h, ok = () => h.blocks.includes(b);
      h.blocks.splice(b.top || i < 0 ? h.blocks.length : i, 0, b); b.fly = true;
      await tween(ms, (p) => { if (!ok()) return; b.y = y0 + ((b.ty ?? 0) - y0) * p + Math.sin(p * Math.PI) * 70 * k; at(b.el, x0 + (h.x + (b.dx ?? 0) - x0) * p - b.w / 2, b.y, `scale(${0.35 + 0.65 * p})`); });
      if (!ok()) return;
      b.fly = false; b.drawn = null; play("hammer"); puff(h.x, b.y, "dust");
    };
    const stand = (dt) => houses.forEach((h) => { let y = 0; h.blocks.forEach((b) => { b.ty = y; y += b.h - 1; if (b.fly) return; b.y += (b.ty - b.y) * Math.min(1, dt * 12); const to = Math.round(b.y * 2) / 2; if (to !== b.drawn) { b.drawn = to; at(b.el, h.x + (b.dx ?? 0) - b.w / 2, to, `rotate(${b.lean ?? 0}deg)`); } }); });
    const sway = (h) => h.blocks.forEach((b) => b.el.animate?.([{ translate: "0 0" }, { translate: "5px 0" }, { translate: "-4px 0" }, { translate: "2px 0" }, { translate: "0 0" }], 300));
    const wreck = (h, i, dir = any([-1, 1])) => {
      const down = h.blocks.splice(Math.max(0, i)); if (!down.length) return;
      all.forEach((a) => { if (a.roof === h) fling(a, dir * rnd(120, 420), rnd(300, 600)); });
      down.forEach((b, j) => freeFall(b.el, b.w, b.h, h.x, b.y + b.h / 2, dir * (rnd(60, 220) + j * 46) * k, (rnd(40, 240) + j * 34) * k, dir * rnd(0.6, 3), { floor: true, colour: b.colour, until: now + 6000 }));
      puff(h.x, down[0].y, "dust"); play("crash"); if (down.length > 1) shake(down.length > 3);
    };
    const strike = (x, y, vx) => { const h = houses.find((o) => o.blocks.length && Math.abs(o.x - x) < o.w / 2 && y < roofTop(o)); if (!h) return false; wreck(h, Math.max(0, h.blocks.findIndex((b) => y < b.y + b.h)), Math.sign(vx) || 1); const own = any(people()); if (own) speak(own, any(say.mine), 1400); return true; };
    const flatten = async () => { for (const h of [...houses]) if (h.blocks.length) { wreck(h, 0); await sleep(120); } houses.length = 0; town.classList.remove("is-lit"); };

    /* ---------- The title. It can be knocked down, and it always comes back ---------- */
    const showTitle = () => { titleBox.replaceChildren(...cfg.title.trim().split(/\s+/).filter(Boolean).flatMap((w, i) => { const b = document.createElement("b"); b.className = "cs__w"; b.textContent = w; return i ? [" ", b] : [b]; })); titleBox.dir = "auto"; titleBox.hidden = !cfg.title.trim(); };
    const spotOf = (el) => { const r = el.getBoundingClientRect(), b = box(); return [(r.left + r.right) / 2 - b.left, b.bottom - (r.top + r.bottom) / 2, r.width, r.height]; };
    const copyOf = (el) => { const [x, y, w, h] = spotOf(el), n = make("cs__word", stage), c = getComputedStyle(el); n.style.width = `${w}px`; n.style.height = n.style.lineHeight = `${h}px`; n.textContent = el.textContent; n.dir = "auto"; ["fontFamily", "fontSize", "fontWeight", "color"].forEach((p) => { n.style[p] = c[p]; }); return [n, x, y, w, h]; };
    const knock = (el, vx = rnd(-160, 160), vy = rnd(40, 260)) => { if (!el.isConnected || el.classList.contains("is-off")) return; const [n, x, y, w, h] = copyOf(el); el.classList.add("is-off"); freeFall(n, w, h, x, y, vx * k, vy * k, rnd(-4, 4), { of: el }); };

    /* ---------- Fists ---------- */
    const hurt = (a) => { a.hits = (a.hits ?? 0) + 1; if (a.hits > 1) pose(a, "hurt"); };
    const hitBy = (b, dir, force = 1, big = 1) => { if (!here(b)) return; play("slap"); pow(b.x, b.h * 0.8 + 20 * k, big); hurt(b); fling(b, dir * rnd(260, 460) * force, rnd(400, 620) * Math.sqrt(force), dir * -rnd(8, 16)); if (force > 1.3) shake(true); };
    const smack = async (a, b, force = 1) => {
      await reach(a, b.x - (Math.sign(b.x - a.x) || 1) * 60 * k, 540, 1500); if (!here(a)) return;
      face(a, Math.sign(b.x - a.x) || 1); pose(a, "beating"); play("whoosh"); await sleep(200);
      if (here(a) && here(b) && Math.abs(b.x - a.x) < 150 * k) hitBy(b, Math.sign(b.x - a.x) || 1, force, 0.8 + force * 0.25);
      await sleep(170); pose(a, "beating", false);
    };
    const toss = async (a, x, y, what = "brick", ms = 380) => {
      await ready(a); if (a.gone) return;
      face(a, Math.sign(x - a.x)); pose(a, "throwing"); play("whoosh"); await sleep(170);
      const [el, w] = thing(what); await carry(el, w, a.x + Math.sign(x - a.x) * 24 * k, a.h * 0.85, x, y, ms, 50, 11);
      pose(a, "throwing", false); play("bang"); bit(el, x - w / 2, y, rnd(-160, 160), 160, 2200);
    };
    const oneHit = async (a) => { const l = foes(a).length ? foes(a) : people().filter((b) => b !== a), b = Math.random() < 0.7 ? closest(a, l) : any(l); if (!b) return sleep(250); if (Math.random() < 0.72) await smack(a, b, rnd(1, 1.7)); else { await toss(a, b.x, b.h * 0.6, any(["pan", "chair", "tomato", "table", "fridge"]), 300); hitBy(b, Math.sign(b.x - a.x) || 1, 1.2); } };
    const melee = async (ms) => { const until = now + ms; await Promise.all(people().map(async (a, i) => { await sleep(i * 110); while (now < until && !a.gone) { if (here(a)) await oneHit(a); await sleep(rnd(120, 420)); if (Math.random() < 0.12) speak(a, any(say.shout), 1000); } })); };
    const brawl = async (l) => {
      await Promise.all(l.map((a) => reach(a, W / 2 + rnd(-20, 20) * k, 420)));
      const x = W / 2, inside = cast(l), w = 260 * k, cloud = piece("cs__cloud", w, 190 * k, `${rows(9, () => "<i></i>")}<b>#@!</b>`); at(cloud, x - w / 2, 0);
      [...cloud.querySelectorAll("i")].forEach((i, n) => { i.style.transform = `rotate(${n * 40}deg) translateX(52%)`; }); inside.forEach((a) => is(a, "glass")); inside.forEach((a) => { a.el.hidden = true; });
      await tween(2300, (p) => { const s = 1 + Math.sin(p * 60) * 0.08; at(cloud, x - w / 2, 0, `scale(${s})`); if (Math.random() < 0.06) play(any(["bang", "thud", "whoosh"])); });
      lose(cloud); inside.forEach((a, i) => { a.x = x; a.y = 30; is(a, "air"); fling(a, (i - (inside.length - 1) / 2) * rnd(200, 360), rnd(620, 980)); });
    };
    const jump = async (l, n = 3, each) => { l().forEach((a) => { a.goal?.ok(); a.goal = null; }); for (let i = 0; i < n; i++) { cast(l()).forEach((a) => fling(a, 0, 430, 0)); await sleep(400); play("bang"); shake(true); each?.(i); await sleep(320); } };
    const bolt = (l, from, speed = 480) => Promise.all(cast(l).map((a) => reach(a, from > 0 ? rnd(30, W * 0.22) : rnd(W * 0.78, W - 30), speed * rnd(0.85, 1.1), 2600)));
    const scatter = (x) => people().forEach((a) => reach(a, a.x < x ? rnd(30, W * 0.18) : rnd(W * 0.82, W - 30), rnd(420, 560), 1900));
    const boom = async (x) => {
      play("boom"); const s = Math.max(W, H) * 1.1, blast = piece("cs__blast", s, s);
      tween(700, (p) => { at(blast, x - s / 2, -s / 2, `scale(${0.1 + 0.9 * (1 - (1 - p) ** 3)})`); blast.style.opacity = 1 - p * p; }).then(() => lose(blast));
      pow(x, H * 0.45, few ? 1.8 : 2.4, say.boom); shake(true); sleep(240).then(() => shake(true));
      for (let i = 0; i < 6; i++) puff(rnd(0, W), rnd(0, H * 0.3), "dust");
      all.forEach((a) => { if (["on", "down", "up", "ride"].includes(a.state) && !a.gone) { const d = Math.sign(a.x - x) || 1; pose(a, "burnt"); fling(a, d * rnd(200, 800), rnd(700, 1100), d * -rnd(8, 18)); } });
      await sleep(3200); all.forEach((a) => pose(a, "burnt", false));
    };

    /* ==================== 6. The scenes ====================
       Each one is a plain list of steps with "await". Ask for people with people(), role("translator", …) or cast(list) when you need them, never keep a list from the start: the cast may change at any moment. */
    const others = (...not) => people().filter((a) => !not.includes(a));
    const meet = async (a, b, gap = 74) => { const mid = clamp((a.x + b.x) / 2, 110 * k, Math.max(110 * k, W - 110 * k)), d = a.x <= b.x ? 1 : -1; await Promise.all([reach(a, mid - d * gap / 2 * k, 200), reach(b, mid + d * gap / 2 * k, 200)]); face(a, d); face(b, -d); };
    const around = async (x, l, from = 100, gap = 52) => Promise.all(l.map(async (a, i) => { await reach(a, x + (i % 2 ? 1 : -1) * (from + (i >> 1) * gap) * k, 240); face(a, Math.sign(x - a.x)); }));
    const PLAY = {
      walk: async () => { for (let i = 0; i < 5; i++) { await sleep(rnd(1500, 2600)); const a = any(people().filter((b) => !b.goal)); if (a) await speak(a, lineOf(a)); } },
      welcome: async () => busy(crowd(), async () => {
        const a = role("interpreter", "support", "abdo") ?? any(people()); if (!a) return;
        await reach(a, W / 2, 220); wave(a, say.hello[0], 1700); await sleep(700); await Promise.all(others(a).map(async (b, i) => { await sleep(i * 120); await wave(b, i < 2 ? say.hello[i + 1] : "", 1500); pose(b, "waving"); await sleep(900); pose(b, "waving", false); }));
        await wave(a, lineOf(a), 2200);
      }),
      chat: async () => {
        const l = mix(people()), jobs = []; for (let i = 0; i + 1 < l.length && jobs.length < (few ? 1 : 3); i += 2) jobs.push([l[i], l[i + 1]]);
        await Promise.all(jobs.map(([a, b], i) => busy([a, b], async () => { await sleep(i * 1300); await meet(a, b); for (let j = 0; j < 2; j++) { const own = a.lines.length || b.lines.length, [one, two] = own ? [lineOf(a), lineOf(b)] : any(say.talks[any([a, b]).pack] ?? say.talks.random); await speak(a, one, 2300); await sleep(250); await speak(b, two, 2300); await sleep(500); } pose(a, "waving"); await sleep(900); pose(a, "waving", false); })));
      },
      party: async () => busy([...crowd(), ...beasts("cat")], async () => {
        const dj = any(people()); if (dj) await point(dj, say.party, 1500); play("chime"); confetti(few ? 24 : 46);
        for (let i = 0; i < 30; i++) { crowd().forEach((a) => pose(a, "dancing", here(a))); play(i % 4 === 0 ? "dum" : "tek"); if (i % 10 === 9) confetti(few ? 12 : 22); if (i % 6 === 2) { const a = any(people()); if (a) speak(a, any(say.bravo), 1100); } if (i % 5 === 4) cast(["cat", "dog", "duck", "sheep"].flatMap(beasts)).forEach((a) => fling(a, 0, rnd(260, 420), 0)); if (i % 8 === 7) people().forEach((a) => face(a, -a.d)); await sleep(300); }
        crowd().forEach((a) => pose(a, "dancing", false));
      }),
      photo: async () => busy(crowd(), async () => {
        const cam = role("photographer", "tourist") ?? any(people()); if (!cam) return; await point(cam, say.photo, 2000);
        const l = others(cam), step = Math.min(58 * k, (W * 0.62) / Math.max(1, l.length)), x0 = W * 0.42; reach(cam, W - 50 * k, 240); await Promise.all(l.map((a, i) => reach(a, x0 + (i - (l.length - 1) / 2) * step, 260))); l.forEach((a) => face(a, 1)); await reach(cam, W - 50 * k, 240); face(cam, -1);
        cast(l).slice(0, few ? 2 : 4).forEach((a) => speak(a, say.cheese, 1300)); people().forEach((a) => a !== cam && pose(a, "waving")); await sleep(1000);
        const f = piece("cs__flash", W, H); play("tek"); await tween(420, (p) => { f.style.opacity = 1 - p; }); lose(f); people().forEach((a) => pose(a, "waving", false)); await speak(cam, say.again, 2000);
        await jump(() => l, 2);
      }),
      cats: async () => {
        const [l, came] = some("cat", few ? 4 : 7); if (came) l.forEach((c, i) => { enter(c, i % 2 ? 1 : -1, i * 46); go(c, home(), rnd(300, 460)); });
        await busy([...crowd(), ...l], async () => {
          await sleep(900); await speak(any(people()), say.cats, 1700);
          for (let i = 0; i < 4; i++) { const c = any(cast(l)), a = any(people().filter((p) => !all.some((o) => o.on === p))); if (!c || !a) continue; await reach(c, a.x, 460, 1800); if (!here(c) || !here(a)) continue; c.on = a; is(c, "ride", 4200); play("boing"); speak(a, say.head, 1500); go(a, home(), 380); await sleep(1700); }
          await sleep(1500); const c = any(cast(l)); if (c) await speak(c, any(say.meow), 1200);
        });
      },

      tourist: async () => busy(crowd(), async () => {
        const t = role("tourist") ?? any(people()), hero = role("translator", "interpreter", "subtitler", "reviewer") ?? any(others(t)); if (!t || !hero) return;
        const i = Math.floor(rnd(0, say.lost.length)), [ask, wrong] = say.lost[i], crowdy = others(t, hero).slice(0, few ? 1 : 3);
        reach(hero, W * 0.88, 220); await reach(t, W * 0.42, 220); await wave(t, ask, 2300);
        for (const a of crowdy) { await reach(a, t.x + 90 * k, 260); face(a, -1); await speak(a, wrong, 1800); reach(a, W * rnd(0.08, 0.24), 220); if (!few) break; }
        await speak(t, ask, 1700); await wave(hero, say.iKnow, 1300); await reach(hero, t.x + 84 * k, 330); face(hero, -1); face(t, 1); await speak(hero, ask, 1700); await point(hero, say.means, 2000); const guide = any(crowdy) ?? hero; await point(guide, say.there, 1700);
        speak(t, say.thanks[i], 1700); fling(t, 0, 420, 0); await sleep(700); people().forEach((a) => pose(a, "clapping")); await speak(hero, say.easy, 2000); people().forEach((a) => pose(a, "clapping", false));
      }),
      talk: async () => busy(crowd(), async () => {
        const s = role("speaker") ?? any(people()), i = role("interpreter", "translator") ?? any(others(s)); if (!s || !i) return;
        const w = 90 * k, podium = piece("cs__front", w, 96 * k, PODIUM), bw = 150 * k, booth = piece("cs__front", bw, 115 * k, BOOTH), px = W * 0.25, bx = W * 0.8; at(podium, px - w / 2, -4); at(booth, bx - bw / 2, -4); play("thud");
        await Promise.all([reach(s, px, 260), reach(i, bx, 260), ...others(s, i).map((a, n, l) => reach(a, W * (0.4 + 0.24 * (n + 0.5) / l.length), 240))]); face(s, 1); face(i, -1); others(s, i).forEach((a) => face(a, -1));
        await wave(s, any(say.talk), 2100); await speak(i, say.talkIs, 1900); people().forEach((a) => a !== s && a !== i && pose(a, "clapping")); await sleep(1200); crowd().forEach((a) => pose(a, "clapping", false));
        await speak(s, say.joke, 1900); await speak(i, say.jokeIs, 1900); others(s, i).forEach((a, n) => { if (n < 3) speak(a, say.ha, 1500); fling(a, 0, 300, 0); }); await sleep(1500); await speak(s, any(say.bravo), 1400); lose(podium); lose(booth);
      }),
      papers: async () => busy(crowd(), async () => {
        const c = role("client", "student") ?? any(people()), t = role("translator", "subtitler", "interpreter") ?? any(others(c)); if (!c || !t) return; const r = role("reviewer") ?? any(others(c, t)) ?? t, z = role("certifier") ?? any(others(c, t, r)) ?? r;
        const w = 150 * k, desk = piece("cs__front", w, 74 * k, DESK), x = W * 0.5; at(desk, x - w / 2, -4); await Promise.all([reach(c, x - 130 * k, 260), reach(t, x, 260), reach(r, x + (r === t ? 0 : 110) * k, 260), z !== r && z !== t ? reach(z, x + 190 * k, 260) : null]); face(c, 1); face(t, -1); face(r, -1); face(z, -1);
        await speak(c, say.papers, 1800); let [el, pw, ph] = thing("paper"); const top = 66 * k; await carry(el, pw, c.x, c.h * 0.6, x, top, 520, 50, 6.28); await speak(t, say.when, 1400); await speak(c, say.now, 1300);
        pose(t, "beating"); for (let i = 0; i < 9; i++) { const b = piece("cs__letter", 26 * k, 26 * k); b.textContent = any([..."أبتجدهوزABCDEWñéß文字"]); b.style.fontSize = `${24 * k}px`; b.style.setProperty("--ink", any(["#f2c14e", "#e0353c", "#8fd3ff"])); bit(b, x, top + ph, rnd(-180, 180), rnd(300, 560), 1500, 1, 0.5); play("tek"); await sleep(170); } pose(t, "beating", false);
        if (r !== t) { await point(r, say.check, 1700); await toss(r, x, top + 10 * k, "tomato", 1).catch(() => {}); }
        await speak(z, say.stampIt, 1600); await reach(z, x + 40 * k, 260); others(z).forEach((a) => fling(a, Math.sign(a.x - x) * 90, 260, 0)); pose(z, "beating"); await sleep(260); play("boom"); shake(true); pow(x, top + 40 * k, 1.1); pose(z, "beating", false); lose(el); [el, pw] = thing("stamped", 1.2); at(el, x - pw / 2, top); await sleep(900);
        await reach(c, x - 100 * k, 260); await carry(el, pw, x, top, c.x, c.h + 6 * k, 500, 60, 6.28); speak(z, say.done, 1500); lose(el); fling(c, 0, 460, 0); confetti(16); people().forEach((a) => a !== c && pose(a, "clapping")); await sleep(1700); people().forEach((a) => pose(a, "clapping", false)); lose(desk);
      }),
      letters: async () => busy(crowd(), async () => {
        const a = any(people()); if (a) speak(a, say.letters, 1700); const got = [];
        for (let i = 0; i < (few ? 22 : 40); i++) {
          const s = rnd(30, 48) * k, x = rnd(20, W - 20), el = piece("cs__letter", s, s); el.textContent = any([..."أبتجدرسصعقكلمنهويضABCDEFGHKMRSWZñçéßøЖД文字語あ가"]); el.style.fontSize = `${s * 0.92}px`; el.style.setProperty("--ink", any(["#c81d24", "#f2c14e", "#3c86c4", "#4f9a6a", "#8779bd", "#e07b2c"])); bit(el, x, H + 30, rnd(-20, 20), 0, 4200, 1, 0.22);
          if (i % 7 === 3) { const b = closest({ x }, people()); if (b) { reach(b, x, 420, 1500).then(() => { if (here(b)) { fling(b, 0, 460, 0); got.push(b); } }); } } if (i === 12) speak(any(people()), say.catch, 1300); if (i % 4 === 0) play("tek"); await sleep(170);
        }
        await sleep(900); await speak(any(cast(got)) ?? any(people()), say.caught, 1600);
      }),
      literal: async () => { const a = role("tourist", "speaker", "client") ?? any(people()), b = any(others(a)), c = role("translator", "reviewer", "interpreter"); if (!a || !b) return; await busy([a, b, c].filter(Boolean), async () => { const i = Math.floor(rnd(0, say.literal.length)), who = c && c !== a && c !== b ? c : any(others(a, b)) ?? b; await meet(a, b, 100); await speak(a, say.literal[i][0], 2100); await point(b, say.literal[i][1], 2300); others(a, b).slice(0, 3).forEach((o) => fling(o, 0, 300, 0)); await sleep(500); if (who !== b) await reach(who, clamp(b.x + b.d * -90 * k, 40, W - 40), 380); await point(who, say.no, 1500); await speak(who, say.meant[i], 2100); await speak(b, say.ha, 1400); }); },

      order: async () => busy(crowd(), async () => {
        const s = role("support", "interpreter") ?? any(people()), c = role("courier") ?? any(others(s)); if (!s || !c) return; const mid = others(s, c).slice(0, few ? 2 : 4), line = [s, ...mid, c], x = (i) => W * (0.1 + 0.7 * i / Math.max(1, line.length - 1));
        await Promise.all(line.map((a, i) => reach(a, x(i), 280))); line.forEach((a) => face(a, 1)); play("chime"); await speak(s, say.ring, 1700); await point(s, say.order, 1400); const [el, w] = thing("box"); 
        for (let i = 0; i + 1 < line.length; i++) { const a = line[i], b = line[i + 1]; if (i) speak(b, any([say.pack, ...say.bravo]), 1000); pose(a, "throwing"); play("whoosh"); await carry(el, w, a.x, a.h * 0.7, b.x, b.h * 0.7, 520, 90, 6.28); pose(a, "throwing", false); play("thud"); squash(b); }
        pose(c, "lifting"); let on = true; tween(9000, () => { if (on) at(el, c.x - w / 2, c.y + c.h * 1.02); }); speak(c, say.go, 1300); await Promise.race([go(c, W + 90 * k, 520), sleep(4000)]); on = false; pose(c, "lifting", false); lose(el); await sleep(700); if (!c.gone) { is(c, "on"); await reach(c, W * 0.8, 380); } await wave(c, say.gone, 1800); confetti(14);
      }),
      idea: async () => busy(crowd(), async () => {
        const l = mix(people()), a = l[0]; if (!a) return; reach(a, W / 2, 200); await around(W / 2, l.slice(1), 80); for (const [i, t] of say.think.entries()) if (l.length) await speak(l[(i + 1) % l.length], t, 1500);
        const [el, w] = thing("bulb"), y = a.h + 12 * k; play("chime"); tween(500, (p) => at(el, a.x - w / 2, y, `scale(${p < 0.6 ? p * 2 : 1.4 - p * 0.4})`)); await sleep(350); await sleep(900); lose(el); await wave(a, say.idea, 1700); await jump(() => people(), 1); await speak(any(others(a)) ?? a, say.yes, 1700); people().forEach((b) => pose(b, "clapping")); await sleep(1400); people().forEach((b) => pose(b, "clapping", false));
      }),
      town: async () => { await busy(crowd(), async () => {
        const n = few ? 3 : W < 1000 ? 4 : 6, w = clamp(W / (n * 1.45), 56, 150) * Math.min(1, H / 330), max = clamp(Math.floor((H * 0.72 - w * 0.4) / (w * 0.6)), 1, 5), first = any(people()); if (!first) return; await point(first, say.build, 1800);
        const homes = mix(times(n, (i) => lot(W * (i + 0.5) / n, w))), jobs = []; homes.forEach((h) => { h.want = Math.round(rnd(1, max)); }); for (let i = 0; i <= max; i++) homes.forEach((h) => { if (i < h.want) jobs.push([h, drawFloor]); if (i === 0) jobs.push([h, drawRoof]); });
        let on = true; (async () => { while (on) { speak(any(people()), any([...say.work, say.up]), 1300); await sleep(rnd(1400, 2300)); } })();
        await Promise.race([sleep(26000), Promise.all(crowd().map(async (a, i) => { await sleep(i * 140); for (let job; !a.gone && (job = jobs.shift());) { const [h, make1] = job; if (!houses.includes(h)) return; await reach(a, h.x + any([-1, 1]) * w * rnd(0.3, 0.7), 400, 2400); face(a, Math.sign(h.x - a.x)); pose(a, "beating"); play("hammer"); await sleep(420); pose(a, "beating", false); if (houses.includes(h)) await lay(h, make1(h), a.gone ? { x: h.x, h: H } : a); } }))]);
        on = false; town.classList.add("is-lit"); play("chime"); confetti(26); people().forEach((a) => pose(a, "waving")); await speak(any(people()), say.great, 2300); people().forEach((a) => pose(a, "waving", false)); await sleep(1600);
        const end = Math.floor(rnd(0, 3));
        if (end === 0) { speak(any(people()), say.quake, 1700); await sleep(700); await jump(crowd, 4, (i) => houses.forEach((h, j) => { if (j % 4 === i && h.blocks.length) wreck(h, 0); else sway(h); })); }
        else if (end === 1) {
          const look = BEASTS.cat.looks[0], s = Math.min(H * 0.8 / 68, W * 0.6 / 92), cw = 92 * s, ch = 68 * s, dir = any([-1, 1]), el = make("cat is-walking", town); el.style.width = `${cw}px`; el.style.height = `${ch}px`; el.style.zIndex = 5; el.innerHTML = CAT(look); pieces.add(el); play("roar"); shake(true); speak(any(people()), say.bigcat, 1800); bolt(crowd(), -dir); let n0 = 0;
          await tween(6200, (p) => { const x = dir > 0 ? -cw / 2 + (W + cw) * p : W + cw / 2 - (W + cw) * p, front = x + dir * cw * 0.3, n = Math.floor(p * 12); at(el, x - cw / 2, Math.abs(Math.sin(p * 12 * Math.PI)) * 10, `scaleX(${dir})`); if (n !== n0) { n0 = n; play("bang"); shake(true); } houses.forEach((h) => { if (h.blocks.length && (front - h.x) * dir > 0) wreck(h, 0, dir); }); people().forEach((a) => { if (Math.abs(a.x - front) < cw * 0.12 && now > (a.safe ?? 0)) { a.safe = now + 1500; fling(a, dir * rnd(300, 600), rnd(420, 700)); } }); }); lose(el);
        } else {
          await point(any(people()), say.ball, 1600); const len = H * 0.7, R = 34, dir = any([-1, 1]), rope = make("cs__rope", town); rope.innerHTML = "<i></i>"; rope.style.height = `${len}px`; pieces.add(rope); play("roar");
          await tween(8000, (p) => { const q = -0.12 + 1.24 * p, ax = dir > 0 ? W * q : W * (1 - q), t = Math.sin(p * 30) * 0.42, x = ax + Math.sin(t) * len, y = H - Math.cos(t) * len, swing = Math.sign(Math.cos(p * 30)) || dir; rope.style.transform = `translate3d(${ax}px, 0, 0) rotate(${-t}rad)`; houses.forEach((h) => { if (h.blocks.length && Math.abs(h.x - x) < h.w / 2 + R && roofTop(h) > y - R) wreck(h, 0, swing); }); people().forEach((a) => { if (Math.abs(a.x - x) < R + a.w * 0.3 && y - R < a.h && now > (a.safe ?? 0)) { a.safe = now + 1500; fling(a, swing * rnd(400, 800), rnd(420, 700)); } }); }); lose(rope);
        }
        await flatten(); await sleep(700); await speak(any(people()), say.ruin, 1900);
      }); },

      fight: async () => busy(crowd(), async () => {
        const [a, b] = mix(people()); if (!a || !b) return; await meet(a, b, 70); const [one, two, three] = any(say.why); await speak(b, one, 1500); await speak(a, two, 1400); await point(b, three, 1600); await smack(b, a, 1.2);
        await sleep(400); const c = any(others(a, b)) ?? a; await point(c, say.all, 1500); await melee(few ? 5500 : 7000); if (people().length > 1) await brawl(mix(people()).slice(0, 4)); await sleep(1800); crowd().forEach((x) => { x.hits = 0; pose(x, "hurt", false); });
        const [p, q] = mix(people()); if (p && q) { await meet(p, q); await speak(p, say.peace[0], 1900); await speak(q, say.peace[1], 1700); }
      }),
      dogs: async () => { const dir = any([-1, 1]), [pack, came] = some("dog", few ? 2 : 3); await busy([...crowd(), ...pack], async () => {
        if (came) pack.forEach((d, i) => enter(d, dir, i * 70 * k)); play("bark"); speak(any(cast(pack)), any(say.bark), 1000); await sleep(500); speak(any(people()), say.dogs, 1500); let on = true;
        pack.forEach(async (d) => { await sleep(rnd(0, 500)); while (on && !d.gone) { const prey = closest(d, [...people(), ...cast(beasts("cat"))]); if (!prey || !here(d)) { await sleep(200); continue; } await reach(d, prey.x, 480, 900); if (on && here(d) && here(prey) && Math.abs(prey.x - d.x) < 70 * k && now > (prey.bit ?? 0)) { prey.bit = now + 2600; play("bark"); pow(prey.x, 50 * k, 0.7, any(say.bite)); fling(prey, d.d * rnd(120, 300), rnd(480, 720), 0); if (prey.kind === "man") speak(prey, any(say.bitten), 1200); await sleep(500); } await sleep(rnd(120, 400)); if (Math.random() < 0.2) speak(d, any(say.bark), 700); } });
        for (let i = 0; i < 4; i++) await bolt([...crowd(), ...beasts("cat")], i % 2 ? -dir : dir);
        const a = any(people()); if (a) { await point(a, say.bone, 1300); on = false; pose(a, "throwing"); play("whoosh"); const [el, w] = thing("bone"); await carry(el, w, a.x, a.h * 0.8, W / 2 - dir * W * 0.7, 40, 800, 200, 14); lose(el); pose(a, "throwing", false); } on = false;
        if (came) pack.forEach((d) => { d.a = 0; go(d, W / 2 - dir * W, 560); }); else pack.forEach((d) => reach(d, dir > 0 ? 40 : W - 40, 520)); await sleep(1600); await speak(any(people()), say.phew, 1800);
      }); },
      sheep: async () => { const dir = any([-1, 1]), [herder] = guest("herder"), [herd, came] = some("sheep", few ? 3 : 5), crops = []; await busy([...crowd(), ...herd], async () => {
        enter(herder, -dir); if (came) herd.forEach((s, i) => { enter(s, -dir, (70 + i * 62) * k); go(s, W / 2 - dir * (i - 1.5) * 70 * k, 200); }); await reach(herder, W / 2 + dir * 100 * k, 230, 4500); play("baa"); await speak(herder, say.way, 1800); pose(herder, "waving"); speak(herder, say.plant, 1400);
        const n = few ? 8 : 15, size1 = (c, to, ms) => { const s0 = c.s; return tween(ms, (p) => { c.s = s0 + (to - s0) * p; at(c.el, c.x - c.w / 2, 0, `scale(${c.s * (1 + Math.sin(p * Math.PI) * 0.15)})`); }); };
        for (let i = 0; i < n; i++) { const [w, h, svg] = any(CROPS), s = k * rnd(0.9, 1.3), c = { x: W * (0.05 + 0.9 * (i + rnd(0.2, 0.8)) / n), w: w * s, s: 0, el: piece("cs__crop", w * s, h * s, svg) }; crops.push(c); play("boing"); size1(c, 1, 420); await sleep(120); }
        pose(herder, "waving", false); play("chime"); await speak(any(people()) ?? herder, say.grow, 2000); const end = now + 11000;
        await Promise.all(herd.map(async (s) => { while (now < end && !s.gone) { const c = crops.filter((o) => !o.taken).sort((a, b) => Math.abs(a.x - s.x) - Math.abs(b.x - s.x))[0]; if (!c) break; c.taken = true; await reach(s, c.x - s.d * 34 * k, 230, 3500); await ready(s); face(s, Math.sign(c.x - s.x)); pose(s, "eating"); for (let i = 2; i >= 0; i--) { play("crunch"); await size1(c, i / 3, 200); await sleep(100); } pose(s, "eating", false); lose(c.el); s.scale = Math.min(1.6, s.scale + 0.16); if (Math.random() < 0.4) speak(s, any(say.baa), 800); } }));
        const fat = cast(herd).sort((a, b) => b.scale - a.scale)[0]; if (fat) { speak(herder, say.fat, 1700); fat.goal?.ok(); fat.goal = null; const s0 = fat.scale; is(fat, "glass"); fat.el.style.zIndex = 40; play("boing"); await tween(2000, (p) => { if (fat.gone) return; fat.scale = s0 + 1.5 * p; fat.y = H * 0.25 * p * p; fat.r = Math.sin(p * 14) * 0.12; draw(fat); }); play("boom"); shake(true); pow(fat.x, fat.y + 80 * k, 1.6, say.pop); for (let i = 0; i < 14; i++) { const w = rnd(16, 32) * k; bit(piece("cs__wool", w, w), fat.x, fat.y + 60 * k, rnd(-420, 420), rnd(100, 620), rnd(1800, 3000)); } people().forEach((a) => fling(a, (Math.sign(a.x - fat.x) || 1) * rnd(160, 360), rnd(320, 560))); fat.r = 0; fat.scale = 0.6; fat.vx = 0; fat.vy = 200 * k; fat.vr = 0; fat.el.style.zIndex = 10 + fat.lane; is(fat, "air"); await sleep(1100); await speak(fat, say.small, 1500); }
        crops.forEach((c) => c.el.isConnected && lose(c.el)); if (came) herd.forEach((s) => go(s, W / 2 + dir * W, 420)); await Promise.race([go(herder, W / 2 + dir * W, 360), sleep(3000)]);
      }); },
      ufo: async () => { const [crew, came] = some("alien", few ? 2 : 3); await busy([...crowd(), ...crew], async () => {
        const w = clamp(240 * k * 1.2, 120, W * 0.6), h = w / 2, el = piece("cs__ufo", w, h, UFO), beam = piece("cs__beam", w * 0.62, 10), s = { x: W * rnd(0.3, 0.7), y: H + h, tilt: 0 }, high = Math.max(H * 0.52, H - h - 20 * k); let up = true; beam.style.height = `${high + 14}px`;
        tween(80000, () => { if (!up) return; at(el, s.x + Math.sin(now / 700) * 12 - w / 2, s.y + Math.sin(now / 420) * 8, `rotate(${Math.sin(now / 600) * 0.05 + s.tilt}rad)`); at(beam, s.x + Math.sin(now / 700) * 12 - w * 0.31, 0); }); const to = (x, y, ms) => { const x0 = s.x, y0 = s.y; return tween(ms, (p) => { const q = p * p * (3 - 2 * p); s.x = x0 + (x - x0) * q; s.y = y0 + (y - y0) * q; }); };
        play("hum"); people().forEach((a) => pose(a, "pointing")); speak(any(people()), say.plate, 1700); await to(s.x, high, 1800); crowd().forEach((a) => pose(a, "pointing", false)); const gone = people().length > 1 ? any(people()) : null;
        if (gone) { await to(clamp(gone.x, w * 0.52, Math.max(w * 0.52, W - w * 0.52)), high, 700); if (here(gone)) { gone.goal?.ok(); gone.goal = null; is(gone, "glass"); pose(gone, "flailing"); beam.classList.add("is-on"); play("hum"); speak(gone, say.upMe, 1500); const x0 = gone.x; await tween(1700, (p) => { if (gone.gone) return; gone.x = x0 + (s.x - x0) * p; gone.y = high * p; gone.r = p * 9; gone.scale = 1 - p * 0.7; draw(gone); }); beam.classList.remove("is-on"); if (!gone.gone) { gone.scale = 1; gone.r = 0; is(gone, "glass"); gone.el.hidden = true; } play("boing"); await sleep(400); } }
        beam.classList.add("is-on"); for (const a of crew) { if (!came && here(a)) continue; a.x = s.x + rnd(-40, 40) * k; a.y = high; a.r = 0; a.vx = rnd(-160, 160) * k; a.vy = a.vr = 0; is(a, "air"); play("boing"); await sleep(260); } beam.classList.remove("is-on"); await sleep(600); await speak(any(cast(crew)), any(say.bloop), 2000);
        const end = now + 7500, zap = (a, b) => { const x0 = a.x + a.d * 34 * k, y0 = a.h * 0.5, y1 = b.h * 0.5, d = Math.hypot(b.x - x0, y1 - y0), ray = piece("cs__ray", d, 14 * k); ray.style.setProperty("--ray", "#5fe04a"); play("zap"); tween(420, (p) => { at(ray, x0, y0, `rotate(${Math.atan2(y0 - y1, b.x - x0)}rad) scaleY(${1 - p * p * 0.7})`); ray.style.opacity = 1 - p ** 3; }).then(() => lose(ray)); };
        await Promise.all([...crew.map(async (a, i) => { await sleep(i * 300); while (now < end && !a.gone) { const b = here(a) ? any(people()) : null; if (!b) { await sleep(200); continue; } face(a, Math.sign(b.x - a.x)); pose(a, "pointing"); await sleep(180); zap(a, b); pose(b, "burnt"); fling(b, (Math.sign(b.x - a.x) || 1) * rnd(200, 420), rnd(400, 640)); if (Math.random() < 0.4) speak(b, any(say.fried), 1100); sleep(2200).then(() => pose(b, "burnt", false)); await sleep(180); pose(a, "pointing", false); if (Math.random() < 0.2) speak(a, any(say.beep), 900); await sleep(rnd(400, 900)); } }), ...people().map(async (a, i) => { await sleep(700 + i * 200); while (now < end && !a.gone) { const b = any(cast(crew)); if (!here(a) || !b) { await sleep(250); continue; } await smack(a, b, 1.4); await sleep(rnd(400, 1000)); } })]);
        speak(any(people()), say.shoot, 1300); await sleep(700); await Promise.all(people().map(async (a, i) => { await sleep(i * 170); await toss(a, s.x + rnd(-40, 40) * k, s.y + h * 0.5, any(["pan", "table", "chair", "fridge"]), 420); s.tilt = rnd(-0.3, 0.3); play("crash"); })); speak(any(cast(crew)), say.mayday, 1300); play("roar"); const y0 = s.y; await tween(1200, (p) => { s.y = y0 * (1 - p * p); s.tilt = p * 2.4; }); up = false; lose(el); lose(beam); await boom(s.x);
        if (gone && !gone.gone) { gone.x = W / 2; gone.y = H; gone.vx = gone.vy = 0; gone.vr = 3; is(gone, "air"); await sleep(1100); await ready(gone); await speak(gone, say.back, 1800); } speak(any(cast(crew)), say.bye, 1500); await sleep(900);
      }); },
      bomb: async () => busy(crowd(), async () => {
        const which = Math.floor(rnd(0, 3)), a = any(people()); if (!a) return;
        if (which === 0) { await reach(a, W / 2 - 90 * k, 300); face(a, 1); const [w, h, svg] = BOMB, x = W / 2 + 40 * k, el = piece("cs__thing", w * k, h * k, svg); pose(a, "throwing"); play("whoosh"); await carry(el, w * k, a.x, a.h, x, 0, 520, 90, 6.28); pose(a, "throwing", false); play("thud"); speak(any(others(a)) ?? a, say.bomb[0], 1500); scatter(x); for (const n of ["3", "2", "1"]) { pow(x, h * k + 60 * k, 0.8, n); play("tek"); await sleep(650); } lose(el); await boom(x); }
        else if (which === 1) { const d = any([-1, 1]), w = Math.min(260 * k * 1.1, W * 0.55), h = w / 2, el = piece("cs__big", w, h, TANK), aim = W / 2 + d * W * 0.14; let x = W / 2 - d * (W / 2 + w * 0.7); const put = (t = 0) => at(el, x - w / 2, 0, `rotate(${t}deg) scaleX(${d})`), drive = (goal, ms) => { const x0 = x; return tween(ms, (p) => { x = x0 + (goal - x0) * p; put(Math.sin(p * 40) * 0.8); people().forEach((b) => { if (Math.abs(b.x - x) < w * 0.4 && now > (b.safe ?? 0)) { b.safe = now + 1500; hitBy(b, d, 1.2); } }); }); }; put(); play("roar"); speak(a, say.bomb[1], 1700); await drive(W / 2 - d * W * 0.3, 1900); await sleep(600); play("bang"); const r = 22 * k, shot = piece("cs__puff", r, r), x0 = x + d * w * 0.46; puff(x0, h * 0.7, "dust"); await tween(420, (p) => at(shot, x0 + (aim - x0) * p, h * 0.7 * (1 - p * p) + Math.sin(p * Math.PI) * 50 * k)); lose(shot); drive(W / 2 - d * (W / 2 + w), 2800).then(() => lose(el)); await boom(aim); }
        else { const w = 150 * k, h = w * 190 / 150, x = W * rnd(0.35, 0.65), dx = any([-1, 1]) * W * 0.3, el = piece("cs__big", w, h, ROCK); at(el, -9999, 0); people().forEach((b) => pose(b, "pointing")); await speak(a, say.bomb[2], 1600); crowd().forEach((b) => pose(b, "pointing", false)); scatter(x); play("roar"); await tween(1200, (p) => { const q = p * p; at(el, x + dx * (1 - q) - w / 2, (H + 40) * (1 - q), `rotate(${Math.atan2(dx, H) * 57.3}deg)`); }); lose(el); await boom(x); }
      }),
      giant: async () => busy(crowd(), async () => {
        const g = any(people()); if (!g) return; await speak(g, say.odd, 1200); if (g.gone) return; g.goal?.ok(); g.goal = null; play("roar"); const big = clamp(H * 0.86 / g.h, 1.3, 3.2); g.el.style.zIndex = 36; await tween(900, (p) => { g.scale = 1 + (big - 1) * p + Math.sin(p * 20) * 0.12 * (1 - p); }); speak(any(others(g)), say.giant, 1500);
        for (const x of [0.15, 0.85, 0.5]) { if (!here(g)) break; let on = true; reach(g, W * x, 240, 3200).then(() => { on = false; }); while (on) { play("bang"); shake(true); others(g).forEach((a) => { if (Math.abs(a.x - g.x) < 80 * k && now > (a.safe ?? 0)) { a.safe = now + 1100; hitBy(a, g.d, 1.4); } }); await sleep(340); } }
        play("boing"); const s0 = g.scale; await tween(500, (p) => { g.scale = s0 + (0.45 - s0) * p; }); await ready(g); await speak(g, say.tiny, 1900); g.scale = 1; g.el.style.zIndex = 10 + g.lane;
      }),
      fish: async () => busy(crowd(), async () => { speak(any(people()), say.rain, 1800); for (let i = 0; i < (few ? 22 : 38); i++) { const [el, w] = thing(any(["fish", "fish", "fish", "tomato", "tea", "bone", "pan"])), x = rnd(20, W - 20); bit(el, x - w / 2, H + 30, rnd(-40, 40), 0, 2400); const b = people().find((a) => Math.abs(a.x - x) < 34 * k); if (b) sleep(Math.sqrt(2 * H / (G * k)) * 850).then(() => hitBy(b, any([-1, 1]), 0.8, 0.7)); if (i % 4 === 0) play("tek"); await sleep(130); } cast(beasts("cat")).forEach((c) => speak(c, any(say.meow), 1200)); await sleep(1600); }),
      flip: async () => busy(crowd(), async () => {
        speak(any(people()), say.tilt, 1500); await sleep(1000); root.classList.add("is-over"); play("whoosh"); await Promise.all(people().map((a) => reach(a, home(), 340, 2600))); await jump(crowd, 2); root.classList.remove("is-over"); play("whoosh"); await sleep(1300);
        speak(any(people()), say.fly, 1700); const l = cast([...crowd(), ...beasts("cat"), ...beasts("sheep")]).map((a) => ({ a, x: a.x, h: rnd(0.16, 0.5) * H, w: rnd(0.6, 1.4), t: rnd(0, 6) })); l.forEach(({ a }) => { a.goal?.ok(); a.goal = null; is(a, "glass"); pose(a, "flailing"); }); play("boing");
        await tween(5200, (p) => l.forEach((o) => { const { a } = o; if (a.gone || a.state !== "glass") return; const up = Math.min(1, p * 5); a.y = o.h * up + Math.sin(now / 420 * o.w + o.t) * 22 * up; a.x = clamp(o.x + Math.sin(now / 900 * o.w + o.t) * 70 * up, 30, W - 30); a.r = Math.sin(now / 700 + o.t) * 0.9 * up; draw(a); })); l.forEach(({ a }) => { if (a.state === "glass" && !a.gone) fling(a, 0, 0); }); await sleep(1500);
      }),
      title: async () => busy(crowd(), async () => {
        const w = () => [...titleBox.querySelectorAll(".cs__w")], a = any(people()); if (!a || !w().length) return; await point(a, say.title, 1800); speak(any(others(a)) ?? a, say.rip, 1300);
        await Promise.all(w().map(async (el, i) => { await sleep(i * 380); const b = any(people()); if (b && el.isConnected) { const [x, y] = spotOf(el); await toss(b, x, y, any(["brick", "tomato", "pan"])); } knock(el); })); shake(true); await sleep(1500); await jump(() => people(), 2); await point(a, say.fix, 1500); await mendTitle(); await speak(any(people()), say.fixed, 1900);
      }),
      script: async () => {
        const who = (id) => (id === "all" ? crowd() : crowd().filter((a) => a.key === id || a.role === id).slice(0, 1).concat(BEASTS[id] ? beasts(id).slice(0, 1) : []));
        await busy(crowd(), async () => { for (const s of cfg.script) { const l = who(String(s.who ?? "all")); if (s.do === "wait") { await sleep(2000); continue; } if (!l.length) continue; const t = String(s.text ?? ""); await Promise.race([sleep(9000), Promise.all(l.map((a, i) => deed(a, s.do, i && l.length > 4 && i > 3 ? "" : t)))]); await sleep(180); } });
      },
    };
    const deed = async (a, what, text) => {
      await ready(a); const long = Math.max(1400, 700 + text.length * 60);
      if (what === "say") return speak(a, text, long); if (what === "point") return point(a, text, long);
      if (what === "wave") { pose(a, "waving"); await Promise.all([speak(a, text, long), sleep(1400)]); return pose(a, "waving", false); }
      if (what === "right") return reach(a, a.x + W * 0.28, 220); if (what === "left") return reach(a, a.x - W * 0.28, 220); if (what === "middle") return reach(a, W / 2 + rnd(-30, 30) * k, 240);
      if (what === "clap" || what === "dance") { const p = what === "clap" ? "clapping" : "dancing"; pose(a, p); await sleep(2400); return pose(a, p, false); }
      if (what === "jump") { fling(a, 0, 460, 0); return sleep(800); } if (what === "fall") { fling(a, a.d * 160, 560, a.d * 10); await sleep(1200); return ready(a); }
      if (what === "hit") { const b = closest(a, people()); return b && smack(a, b, 1.4); }
      if (what === "throw") { const b = closest(a, people()); return toss(a, b ? b.x : W / 2, b ? b.h * 0.6 : H * 0.5, any(["tomato", "pan", "fish", "box"])).then(() => b && hitBy(b, Math.sign(b.x - a.x) || 1)); }
      if (what === "out") { const s = a.x < W / 2 ? -1 : 1; await Promise.race([go(a, s < 0 ? -90 : W + 90, 380), sleep(4000)]); await sleep(900); return reach(a, W / 2 + s * W * 0.25, 300); }
    };
    const mendTitle = async () => { const jobs = [...titleBox.querySelectorAll(".cs__w.is-off")].map(async (el, i) => { const old = loose.find((l) => l.of === el); await sleep(i * 180); if (!el.isConnected) return; if (old) { const i1 = loose.indexOf(old); if (i1 >= 0) loose.splice(i1, 1); const [x, y] = spotOf(el), { x: x0, y: y0, r: r0 } = old; await tween(520, (p) => { const q = 1 - (1 - p) ** 3; at(old.el, x0 + (x - x0) * q - old.w / 2, y0 + (y - y0) * q - old.h / 2 + Math.sin(p * Math.PI) * 50, `rotate(${r0 * (1 - q)}rad)`); }); old.el.remove(); } el.classList.remove("is-off"); play("bang"); }); await Promise.all(jobs); };

    /* ---------- One scene after another ---------- */
    let current = "", turn = 0, deck = [], after = 0;
    const can = (id) => { const s = SCENES[id]; return crowd().length >= s.people && (!s.title || cfg.title.trim()) && (!s.script || cfg.script.length); };
    const tell = (name) => { current = name; try { cfg.onScene?.(name); } catch (e) { console.error(e); } };
    /* Everything a scene may have left behind goes, and those who live here carry on from where they stand */
    const clear = () => {
      sleeps = []; tweens = []; story = false; root.classList.remove("is-over"); [...words].forEach(hush); bits.length = 0; [...pieces].forEach(lose);
      houses.splice(0).forEach((h) => h.blocks.forEach((b) => { if (!b.fly) freeFall(b.el, b.w, b.h, h.x, b.y + b.h / 2, rnd(-160, 160) * k, rnd(40, 200) * k, rnd(-2, 2), { floor: true, colour: b.colour, until: now + 4000 }); else b.el.remove(); })); town.classList.remove("is-lit");
      loose.filter((l) => l.of).forEach(shed); titleBox.querySelectorAll(".is-off").forEach((el) => el.classList.remove("is-off"));
      [...all].forEach((a) => { a.goal = null; a.busy = 0; a.hits = 0; a.on = null; a.el.style.zIndex = 10 + a.lane; POSES.forEach((p) => pose(a, p, false)); a.next = now + rnd(200, 1600); if (a.guest) { dismiss(a); return; } if (["glass", "ride"].includes(a.state)) { a.scale = 1; a.vx = a.vy = 0; is(a, "air"); } if (a.state === "hid" && !a.gone) arrive(a); if (a.state === "on" || a.state === "air") a.scale = 1; if (a.state === "air") pose(a, "flailing"); });
    };
    const act = async (id, mine) => {
      tell(id); story = !["walk", "chat"].includes(id);
      for (let i = 0; i < 24 && mine === turn && id !== "walk" && people().length < crowd().length; i++) await sleep(120);      // those still in the air land first, so that nobody misses it
      if (mine !== turn) return;
      let done = false; await Promise.race([PLAY[id]().catch((e) => console.error(`Characters, scene "${id}":`, e)).then(() => { done = true; }), sleep(id === "script" ? 240000 : 90000)]);
      if (mine !== turn) return;
      story = false;
      if (!done) { clear(); return; }
      all.filter((a) => a.guest).forEach(dismiss); all.forEach((a) => { a.busy = 0; a.scale = a.state === "glass" ? a.scale : 1; });
    };
    const forever = async (id) => {
      const mine = ++turn;
      if (id) await act(id, mine);
      while (mine === turn) {
        const l = cfg.scenes.filter(can);
        if (!l.length) { if (current) tell(""); await sleep(400); continue; }
        if (cfg.order === "list") { const i = l.indexOf(current); id = l[(i + 1) % l.length]; } else { deck = deck.filter((s) => l.includes(s)); if (!deck.length) { deck = mix(l); if (deck.length > 1 && deck.at(-1) === current) deck.reverse(); } id = deck.pop(); }
        await act(id, mine); if (mine !== turn) return; await sleep(l.length > 1 || id !== "walk" ? rnd(900, 1800) : 100);
      }
    };
    const start = (id) => { clear(); forever(id && can(id) ? id : undefined); };

    /* ---------- Still picture, for visitors who asked for less motion ---------- */
    const picture = () => { [...all].forEach((a, i, l) => { a.x = W * (i + 0.5) / l.length; a.y = a.r = 0; a.goal = null; is(a, "on"); draw(a); }); };

    /* ---------- Changing the settings while it plays. Only what is different changes; the scene goes on ---------- */
    const setPeople = (old) => {
      const want = new Map(cfg.people.map((p) => [p.key, p])), have = new Map(crowd().map((a) => [a.key, a]));
      have.forEach((a, key) => { if (!want.has(key) || want.get(key).role !== a.role && !want.get(key).id) dismiss(a); });
      cfg.people.forEach((p, i) => { const a = have.get(p.key); if (a && !a.gone) { const l = lookOf(p), svg = PERSON(l); skin(a, l, svg); a.role = p.role; a.pack = ROLES[p.role].pack ?? "ours"; a.name = nameOf(p, cfg.lang); a.lines = list(p.lines).filter(Boolean); if (a.state === "on") draw(a); } else { const b = person(p); if (old && story) { b.busy = 0; } arrive(b, i); } });
    };
    const setAnimals = () => Object.keys(BEASTS).forEach((breed) => { const l = beasts(breed).filter((a) => !a.guest), n = cfg.animals[breed]; l.slice(n).forEach(dismiss); for (let i = l.length; i < n; i++) arrive(beast(breed, i), i - l.length); });
    const setPlace = () => { const p = PLACES[cfg.place], base = cfg.colour || p.base || ""; sky.style.backgroundColor = base; sky.style.backgroundImage = p.svg && !cfg.colour ? `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice">${p.svg}</svg>`)}")` : "none"; let ink1 = p.ink; if (cfg.colour) { const h = shade(cfg.colour, 0), [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); ink1 = r * 0.3 + g * 0.59 + b * 0.11 > 140 ? "#140304" : "#ffffff"; } root.style.setProperty("--title", ink1); };
    const update = (patch = {}) => {
      if (dead) return;
      const old = cfg; cfg = tidyUp({ ...cfg, ...patch }); say = SAY[cfg.lang];
      if (old.lang !== cfg.lang) [...words].forEach(hush);
      if (!cfg.talk) [...words].forEach(hush);
      if (old.title !== cfg.title) { loose.filter((l) => l.of).forEach(shed); showTitle(); }
      if (old.place !== cfg.place || old.colour !== cfg.colour) setPlace();
      if (old.place !== cfg.place || old.size !== cfg.size) measure();
      if (old.motion !== cfg.motion && cfg.motion === "always" && still) wakeUp();
      setPeople(old); setAnimals(); if (still) picture();
      root.classList.toggle("no-grab", !cfg.grab); if (out) out.gain.value = cfg.sound ? 0.24 : 0; if (cfg.sound && !old.sound) wake();
      showTools();
      if (current && !still && !cfg.scenes.includes(current) && current !== after) start();      // the scene that is playing was taken off the list
    };

    /* ---------- Buttons, and when to rest ---------- */
    const button = (on, off, does) => { const b = make("", tools, "button"); b.type = "button"; b.innerHTML = `<svg class="is-on" viewBox="0 0 24 24" aria-hidden="true"><path d="${on}"/></svg><svg class="is-off" viewBox="0 0 24 24" aria-hidden="true"><path d="${off}"/></svg>`; b.addEventListener("click", does); return b; };
    const pause = (yes = true) => { paused = yes; beat(); showTools(); }, wakeUp = () => { still = false; paused = false; beat(); start(); showTools(); };
    const bSound = button("M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11", "M4 9v6h4l5 4V5L8 9zM17 10l4 4M21 10l-4 4", () => { update({ sound: !cfg.sound }); wake(); }), bPlay = button("M9 6v12M15 6v12", "M8 5l11 7-11 7z", () => { if (still) wakeUp(); else pause(!paused); });
    const showTools = () => { tools.hidden = !cfg.tools && !still; const on = !paused && !still; bSound.dataset.on = cfg.sound; bPlay.dataset.on = on; [[bSound, cfg.sound ? say.mute : say.sound], [bPlay, on ? say.pause : say.play]].forEach(([b, t]) => { b.setAttribute("aria-label", t); b.title = t; }); };
    root.addEventListener("pointerdown", wake);
    const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; beat(); }), ruler = new ResizeObserver(() => { if (root.clientWidth !== W || root.clientHeight !== lastH) { lastH = root.clientHeight; measure(); } });
    let lastH = root.clientHeight;
    eye.observe(root); ruler.observe(root); document.addEventListener("visibilitychange", beat);
    const destroy = () => { if (dead) return; dead = true; turn++; cancelAnimationFrame(frame); eye.disconnect(); ruler.disconnect(); document.removeEventListener("visibilitychange", beat); root.removeEventListener("pointerdown", wake); ctx?.close().catch(() => {}); [sky, town, stage, tools].forEach((el) => el.remove()); root.classList.remove("cs", "is-paused", "is-over", "no-grab"); delete root.characters; };

    setPlace(); measure(); showTitle(); setPeople(null); setAnimals(); root.classList.toggle("no-grab", !cfg.grab); showTools(); beat();
    if (still) picture(); else forever();
    /* What the page can do with it. "pick" puts a glow on one of them */
    const api = {
      root, update, destroy, pause: () => pause(true), resume: () => (still ? wakeUp() : pause(false)), play: (id) => { if (!PLAY[id]) return; after = id; if (still) { still = false; } paused = false; beat(); showTools(); start(id); },
      pick: (key) => all.forEach((a) => a.el.classList.toggle("is-picked", !!key && a.key === key)), can,
      get settings() { return JSON.parse(JSON.stringify(cfg)); }, get scene() { return current; }, get playing() { return running(); },
    };
    if (root.dataset.debug !== undefined) api.inside = { step, all, words, bits, houses, loose, pieces, get now() { return now; }, get sleeps() { return sleeps.length; }, get W() { return W; }, get H() { return H; }, get k() { return k; } };
    root.characters = api;
    return api;
  };

  /* ==================== 7. What the page sees ==================== */
  const Characters = {
    mount, stranger, roles: ROLES, packs: PACKS, scenes: SCENES, groups: GROUPS, places: PLACES, animals: BEASTS, deeds: DEEDS, parts: Object.fromEntries(["body", "hair", "hat", "beard", "glasses", "gear", "hold"].map((p) => [p, Object.keys(LOOK[p])])), limits: LIMIT, defaults: DEFAULTS,
    look: (p) => lookOf(typeof p === "string" ? { role: p } : p), name: (p, lang = "ar") => nameOf(typeof p === "string" ? { role: p } : p, lang), draw: (p) => PERSON(lookOf(typeof p === "string" ? { role: p } : p)), drawAnimal: (b, i = 0) => (BEASTS[b].person ? PERSON(BEASTS[b].looks[i]) : BEASTS[b].draw(BEASTS[b].looks[i])),
    /* Your own: a character, a group of characters, and lines for a group */
    addPack: (id, names, lines = {}) => { PACKS[id] = { ar: id, en: id, ...names }; Object.keys(lines).forEach((lang) => { if (SAY[lang]) { SAY[lang].lines[id] = lines[lang]; } }); },
    addRole: (id, look) => { ROLES[id] = { pack: "ours", ar: id, en: id, ...look }; },
    source: () => `(${charactersFile})();`,
  };
  /* Names such as "constructor" must not be found in the lists when the settings come from a link */
  [ROLES, PACKS, SCENES, GROUPS, PLACES, BEASTS, DEEDS, SAY, LOOK, ...Object.values(LOOK)].forEach((o) => typeof o === "object" && Object.setPrototypeOf(o, null));
  window.Characters = Characters;
  /* <div data-characters='{"people":["abdo"]}'></div> works without a line of script, for pages that do not allow scripts inside them */
  const auto = () => document.querySelectorAll("[data-characters]").forEach((el) => { if (el.characters) return; try { mount(el, JSON.parse(el.dataset.characters || "{}")); } catch (e) { console.error("Characters: the settings in data-characters are not right.", e); } });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", auto); else auto();
})();
