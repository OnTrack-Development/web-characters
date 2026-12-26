/* The generator page. The scene itself is all in characters.js; this file only changes its settings and writes the code to copy. */
(() => {
  "use strict";
  const C = window.Characters, $ = (s, home = document) => home.querySelector(s), scene = $("#scene"), frame = $("#frame"), panel = $("#panel"), castBox = $("#cast"), note = $("#note"), KEEP = "characters-generator";
  const MAX = C.limits.people;
  const NAMES = {
    body: { thin: "رفيع", wide: "عريض", dress: "فستان", coat: "بالطو", suit: "بدلة" }, hair: { none: "من غير", short: "قصير", curly: "كيرلي", spiky: "واقف", sides: "من الجناب", long: "طويل", bun: "كعكة", ponytail: "ديل حصان" },
    hat: { none: "من غير", helmet: "خوذة", cap: "كاب", straw: "قش", chef: "شيف", beanie: "آيس كاب", party: "حفلة", graduate: "تخرّج" }, beard: { none: "عادي", tache: "شنب", big: "شنب كبير", full: "دقن", smile: "بيضحك" },
    glasses: { none: "من غير", round: "مدوّرة", square: "مربّعة", sun: "شمس" }, hold: { none: "ولا حاجة", stick: "عصاية", book: "كتاب", dictionary: "قاموس مفتوح", papers: "ورق", pen: "قلم", stamp: "ختم", laptop: "لابتوب", mic: "مايك", phone: "موبايل", cup: "كوباية", box: "كرتونة", briefcase: "شنطة", plan: "رسم هندسي", pan: "طاسة", spanner: "مفتاح", umbrella: "شمسية", flowers: "ورد", sign: "لافتة" },
    gear: { headset: "سماعة بمايك", headphones: "سماعة راس", tie: "كرافتة", bow: "ببيون", scarf: "كوفية", stethoscope: "سماعة كشف", apron: "مريلة", badge: "كارنيه", camera: "كاميرا", vest: "سديري", backpack: "شنطة ضهر" },
    animals: { cat: "قطط", dog: "كلاب", sheep: "خرفان", duck: "بط", alien: "كائنات فضائية" },
  };
  const LABELS = { body: "اللبس", hair: "الشعر", hat: "على الراس", beard: "الوش", glasses: "النضارة", hold: "في الإيد" };
  const SHIRTS = ["#44709f", "#c81d24", "#3d7a55", "#e07b2c", "#6b5ca5", "#d8a92f", "#f0ece4", "#2a2c33"], SKINS = ["#f0c3a4", "#e6b48a", "#d79f74", "#c98d61", "#a9714a", "#8a5a3a"], HAIRS = ["#1c1413", "#3a241a", "#6d3b1f", "#a5713f", "#c97a33", "#8d8a88"];
  const START = { lang: "ar", people: ["abdo", "mosaad", "translator", "interpreter", "tourist"].map((role) => ({ role })), animals: { cat: 1 }, scenes: ["walk", "chat", "tourist", "papers", "literal"], order: "shuffle", place: "street", height: 440 };

  /* ---------- What is chosen now ---------- */
  let last = 0, cfg, tab = "people", pack = "translation", editing = null, faces = 1, phone = false;
  const uid = () => `p${++last}`;
  const adopt = (raw) => {                                                 // from the link, from last time, or the start
    const c = { ...START, ...raw }; last = 0;
    c.people = (Array.isArray(c.people) ? c.people : []).map((p) => (typeof p === "string" ? { role: p } : { ...p })).filter((p) => p && C.roles[p.role]).slice(0, MAX);
    c.people.forEach((p) => { const n = /^p(\d+)$/.exec(p.id ?? ""); if (n) last = Math.max(last, +n[1]); }); const used = new Set(); c.people.forEach((p) => { if (p.name !== undefined) p.name = String(p.name); if (p.lines !== undefined) p.lines = [].concat(p.lines).map(String).slice(0, 12); if (p.id !== undefined) p.id = String(p.id); if (!p.id || used.has(p.id)) p.id = uid(); used.add(p.id); if (p.role === "random" && !p.seed) p.seed = Math.ceil(Math.random() * 9999); });
    c.animals = c.animals && typeof c.animals === "object" ? { ...c.animals } : {}; c.scenes = (Array.isArray(c.scenes) ? c.scenes : []).filter((s) => C.scenes[s]); c.script = (Array.isArray(c.script) ? c.script : []).filter((s) => s && typeof s === "object").map((s) => ({ who: String(s.who ?? "all"), do: C.deeds[s.do] ? s.do : "say", text: String(s.text ?? "") })).slice(0, 60);
    [["size", 0.5, 1.8], ["speed", 0.5, 2]].forEach(([k, a, b]) => { if (c[k] !== undefined) c[k] = Math.min(b, Math.max(a, +c[k] || 1)); }); ["title", "colour"].forEach((k) => { if (c[k] !== undefined) c[k] = String(c[k]); }); if (!C.places[c.place]) c.place = "street"; if (!/^#[0-9a-f]{6}$/i.test(c.colour ?? "")) delete c.colour;
    Object.keys(C.animals).forEach((b) => { if (c.animals[b] !== undefined) c.animals[b] = Math.min(C.animals[b].max, Math.max(0, Math.round(+c.animals[b]) || 0)); }); c.height = Math.min(640, Math.max(240, +c.height || 440));
    return c;
  };
  const pack64 = (o) => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const open64 = (s) => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0))));
  const fromLink = () => { const m = /^#s=(.+)$/.exec(location.hash); if (!m) return null; try { return open64(m[1]); } catch { return undefined; } };
  /* The settings as short as they can be: what is the same as usual is left out */
  const short = () => {
    const D = C.defaults, inScript = new Set(cfg.script.map((s) => s.who)), out = {};
    out.lang = cfg.lang; out.people = cfg.people.map((p) => { const { id, ...rest } = p, o = inScript.has(id) ? { id, ...rest } : rest; return Object.keys(o).length === 1 ? o.role : o; });
    const animals = Object.fromEntries(Object.entries(cfg.animals).filter(([, n]) => n > 0)); if (Object.keys(animals).length) out.animals = animals;
    out.scenes = cfg.scenes; if (cfg.scenes.includes("script") && cfg.script.length) out.script = cfg.script;
    ["order", "place", "colour", "title", "size", "speed", "talk", "grab", "sound", "tools", "motion"].forEach((k) => { if (cfg[k] !== undefined && cfg[k] !== D[k]) out[k] = cfg[k]; }); return out;
  };

  /* ---------- The live scene ---------- */
  const keep = () => { try { localStorage.setItem(KEEP, JSON.stringify(cfg)); } catch { /* private window */ } };
  const bad = fromLink(); let saved = null; try { saved = JSON.parse(localStorage.getItem(KEEP)); } catch { /* nothing kept */ }
  cfg = adopt(bad || saved || {});
  if (bad) history.replaceState(null, "", location.pathname + location.search);
  const h = (tag, props = {}, ...kids) => { const el = document.createElement(tag); Object.entries(props).forEach(([k, v]) => { if (v === undefined || v === null || v === false) return; if (k === "html") el.innerHTML = v; else if (k.startsWith("on")) el.addEventListener(k.slice(2), v); else if (k in el && k !== "list" && !k.includes("-") && typeof v !== "string") el[k] = v; else el.setAttribute(k === "className" ? "class" : k, v === true ? "" : v); }); el.append(...kids.flat(Infinity).filter((x) => x !== null && x !== undefined && x !== false)); return el; };
  const showNow = () => { const id = api?.scene ?? ""; const s = C.scenes[id]; $("#now").textContent = !api?.playing && !id ? "دوس على زرار التشغيل" : s ? `شغّال دلوقتي: ${s.ar}` : cfg.scenes.length ? "السيناريوهات اللي اخترتها محتاجة ناس أكتر" : "اختار سيناريو من تبويب السيناريو"; panel.querySelectorAll(".scene").forEach((el) => el.classList.toggle("is-now", el.dataset.id === id)); };
  let api = null;
  const wanted = () => ({ ...C.defaults, ...cfg, onScene: () => queueMicrotask(showNow), onPick: (key, breed) => { if (cfg.people.some((p) => p.id === key)) edit(key); else if (C.animals[breed]) open("people"); } });
  const tall = () => { scene.style.setProperty("--tall", `${cfg.height}px`); frame.classList.toggle("is-phone", phone); frame.classList.toggle("is-clear", cfg.place === "none" && !cfg.colour); document.querySelectorAll("[data-width]").forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.width === "phone") === phone))); };
  /* Every change comes through here: the settings, the live scene, what is kept, and only the part of the page that shows it */
  const set = (patch, redraw = true) => { cfg = { ...cfg, ...patch }; api.update(wanted()); tall(); keep(); drawCast(); if (redraw) draw(); showNow(); };
  const setPeople = (people, redraw) => set({ people }, redraw);
  let noteTimer; const tell = (text, undo) => { clearTimeout(noteTimer); $("span", note).textContent = text; const b = $("button", note); b.hidden = !undo; b.onclick = () => { undo(); note.hidden = true; }; note.hidden = false; noteTimer = setTimeout(() => { note.hidden = true; }, undo ? 7000 : 3200); };

  /* ---------- People and animals ---------- */
  const face = (p) => h("span", { className: "face", html: C.draw(p) }), person = (id) => cfg.people.find((p) => p.id === id);
  const add = (role, more = {}) => { if (cfg.people.length >= MAX) return tell(`الحد ${MAX} شخص، عشان المشهد يفضل سريع`); const p = { role, id: uid(), ...more }; if (role === "random" && !p.seed) p.seed = Math.ceil(Math.random() * 9999); setPeople([...cfg.people, p]); };
  const drop = (id) => { const old = cfg.people; if (editing === id) editing = null; setPeople(old.filter((p) => p.id !== id)); };
  const dropRole = (role) => { const p = cfg.people.filter((x) => x.role === role).at(-1); if (p) drop(p.id); };
  const edit = (id) => { editing = id; tab = "people"; draw(); drawCast(); api.pick(id); const top = panel.getBoundingClientRect().top; if (matchMedia("(max-width: 960px)").matches) { const under = $(".view").offsetHeight + $(".tabs").offsetHeight; if (Math.abs(top - under) > 40) scrollBy({ top: top - under, behavior: "auto" }); } };
  const count = (n, down, up, what, max = 99) => h("span", { className: "count" }, h("button", { type: "button", disabled: n <= 0, "aria-label": `قلّل ${what}`, onclick: down }, "−"), h("b", {}, String(n)), h("button", { type: "button", disabled: n >= max, "aria-label": `زوّد ${what}`, onclick: up }, "+"));
  const drawCast = () => {
    const at = castBox.scrollLeft;
    castBox.replaceChildren(...(cfg.people.length ? cfg.people.map((p) => h("div", { className: `cast__one${p.id === editing ? " is-on" : ""}` }, h("button", { type: "button", "aria-label": `عدّل ${C.name(p, cfg.lang)}`, onclick: () => edit(p.id) }, face(p), h("span", {}, C.name(p, cfg.lang))), h("button", { type: "button", className: "cast__out", "aria-label": `شيل ${C.name(p, cfg.lang)}`, onclick: () => drop(p.id) }, h("i", { "aria-hidden": "true" }, "×")))) : [h("p", {}, "مفيش ناس في المشهد. اختار من تبويب الشخصيات.")]));
    castBox.scrollLeft = at;
  };
  const colours = (name, now, list, does) => h("div", { className: "field" }, h("span", {}, name), h("div", { className: "colours", role: "group", "aria-label": name }, list.map((c) => h("button", { type: "button", style: `background:${c}`, "aria-label": c, "aria-pressed": String(c === now), onclick: () => { does(c); draw(); } })), h("label", { title: "لون تاني" }, h("input", { type: "color", value: /^#[0-9a-f]{6}$/i.test(now ?? "") ? now : "#44709f", "aria-label": `${name}: لون تاني`, oninput: (e) => does(e.target.value) }))));
  const choose = (name, now, options, does) => h("label", { className: "field" }, h("span", {}, name), h("select", { onchange: (e) => does(e.target.value) }, Object.entries(options).map(([v, t]) => h("option", { value: v, selected: v === now }, t))));
  const slide = (name, now, min, max, step, show, does) => { const out = h("output", {}, show(now)); return h("label", { className: "field" }, h("span", {}, `${name}: `, out), h("input", { type: "range", min: String(min), max: String(max), step: String(step), value: String(now), oninput: (e) => { out.textContent = show(+e.target.value); does(+e.target.value); } })); };
  const editor = () => {
    const p = person(editing), l = C.look(p), change = (patch) => { setPeople(cfg.people.map((x) => (x.id === p.id ? { ...x, ...patch } : x)), false); const f = $(".edit__top .face", panel); if (f) f.innerHTML = C.draw(person(p.id)); };
    const parts = Object.keys(LABELS).map((k) => choose(LABELS[k], l[k] ?? "none", NAMES[k], (v) => change({ [k]: v })));
    return [h("div", { className: "edit__top" }, face(p), h("div", {}, h("h2", {}, C.name(p, cfg.lang)), h("div", { className: "sets" }, h("button", { type: "button", className: "btn btn--small", onclick: () => { editing = null; api.pick(null); draw(); drawCast(); } }, "خلصت"), p.role === "random" ? h("button", { type: "button", className: "btn btn--small", onclick: () => { change({ seed: Math.ceil(Math.random() * 9999) }); draw(); } }, "وش تاني") : h("button", { type: "button", className: "btn btn--small", onclick: () => { setPeople(cfg.people.map((x) => (x.id === p.id ? { role: p.role, id: p.id } : x))); } }, "رجّعه لأصله")))),
      h("label", { className: "field" }, h("span", {}, "الاسم"), h("input", { type: "text", maxLength: 24, value: p.name ?? "", placeholder: C.name({ ...p, name: "" }, cfg.lang), oninput: (e) => { change({ name: e.target.value || undefined }); $(".edit__top h2", panel).textContent = C.name(person(p.id), cfg.lang); } })),
      h("label", { className: "field" }, h("span", {}, "كلامه (كل جملة في سطر)"), h("textarea", { rows: 3, placeholder: "سيبها فاضية ويقول كلام مجموعته", oninput: (e) => change({ lines: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 12) }) }, (p.lines ?? []).join("\n"))),
      colours("لون اللبس", l.shirt, SHIRTS, (c) => change({ shirt: c })), h("div", { className: "two" }, parts), colours("لون البشرة", l.skin ?? "#e6b48a", SKINS, (c) => change({ skin: c })), colours("لون الشعر", l.hairColor ?? "#2a1512", HAIRS, (c) => change({ hairColor: c })), l.hat && l.hat !== "none" ? colours("لون اللي على راسه", l.hatColor, ["#f2c14e", "#ffffff", "#c81d24", "#3c86c4", "#4f9a6a", "#2a2c33"], (c) => change({ hatColor: c })) : null,
      h("div", { className: "field" }, h("span", {}, "معاه كمان"), h("div", { className: "gear" }, C.parts.gear.map((g) => h("label", {}, h("input", { type: "checkbox", checked: l.gear.includes(g), onchange: (e) => { const now = C.look(person(p.id)).gear; change({ gear: e.target.checked ? [...now, g] : now.filter((x) => x !== g) }); } }), NAMES.gear[g] ?? g)))), slide("الحجم", l.size, 0.6, 1.6, 0.05, (n) => `${Math.round(n * 100)}%`, (n) => change({ size: n })), h("button", { type: "button", className: "btn btn--small", onclick: () => drop(p.id) }, "شيله من المشهد")];
  };
  const peopleTab = () => {
    if (editing && person(editing)) return editor(); editing = null;
    const roles = Object.keys(C.roles).filter((r) => r !== "random" && C.roles[r].pack === pack), many = (r) => cfg.people.filter((p) => p.role === r).length, total = cfg.people.length;
    const some = () => (pack === "random" ? { role: "random" } : { role: roles[total % roles.length] });
    return [h("div", { className: "group" }, h("h2", {}, "العدد"), h("div", { className: "line" }, h("span", {}, "الناس كلهم"), count(total, () => drop(cfg.people.at(-1).id), () => { const s = some(); add(s.role); }, "الناس", MAX)), Object.keys(C.animals).map((b) => { const n = cfg.animals[b] ?? 0, go = (d) => () => set({ animals: { ...cfg.animals, [b]: n + d } }); return h("div", { className: "line" }, h("span", {}, NAMES.animals[b] ?? b), count(n, go(-1), go(1), NAMES.animals[b] ?? b, C.animals[b].max)); })),
      h("div", { className: "group" }, h("h2", {}, "الشخصيات"), h("div", { className: "pick", role: "group", "aria-label": "المجموعة" }, Object.entries(C.packs).map(([id, n]) => h("button", { type: "button", "aria-pressed": String(id === pack), onclick: () => { pack = id; draw(); } }, n.ar))),
        pack === "random" ? [h("p", { className: "hint", style: "margin-top:12px" }, "دوس على أي وش وينزل المشهد. كل وش له رقم ثابت، يعني يفضل هو هو عند أي حد يفتح اللينك."), h("div", { className: "cards" }, Array.from({ length: 12 }, (_, i) => { const p = { role: "random", seed: faces + i }; return h("button", { type: "button", className: "card card--tap", "aria-label": `ضيف ${C.name(p)}`, onclick: () => add("random", { seed: p.seed }) }, face(p), h("strong", {}, C.name(p, cfg.lang))); })), h("div", { className: "sets" }, h("button", { type: "button", className: "btn btn--small", onclick: () => { faces += 12; draw(); } }, "وشوش تانية"), many("random") ? h("button", { type: "button", className: "btn btn--small", onclick: () => setPeople(cfg.people.filter((p) => p.role !== "random")) }, `شيل العشوائيين (${many("random")})`) : null)]
          : [h("div", { className: "cards" }, roles.map((r) => h("div", { className: `card${many(r) ? " is-in" : ""}` }, face(r), h("strong", {}, C.name(r, cfg.lang)), count(many(r), () => dropRole(r), () => add(r), C.name(r), total >= MAX ? many(r) : 99)))), h("div", { className: "sets" }, h("button", { type: "button", className: "btn btn--small", onclick: () => { const old = cfg.people; editing = null; setPeople(roles.map((role) => old.find((p) => p.role === role) ?? { role, id: uid() })); tell(`المشهد بقى فيه مجموعة «${C.packs[pack].ar}» بس`, () => setPeople(old)); } }, `خلّي المشهد «${C.packs[pack].ar}» بس`))])];
  };

  /* ---------- Scenes ---------- */
  const enough = (s) => cfg.people.length >= s.people && (!s.title || (cfg.title ?? "").trim()) && (!s.script || cfg.script.length);
  const why = (s) => (cfg.people.length < s.people ? `محتاج ${s.people === 1 ? "شخص واحد" : "شخصين"} على الأقل` : s.title && !(cfg.title ?? "").trim() ? "محتاج عنوان، اكتبه في تبويب الشكل" : s.script && !cfg.script.length ? "اكتب خطواته تحت" : "");
  const playNow = (id) => { if (!enough(C.scenes[id])) return tell(why(C.scenes[id])); api.play(id); showNow(); };
  const sceneTab = () => {
    const step = (patch, i) => { set({ script: cfg.script.map((s, j) => (j === i ? { ...s, ...patch } : s)) }, !("text" in patch)); };
    const who = { all: "كلهم", ...Object.fromEntries(cfg.people.map((p) => [p.id, C.name(p, cfg.lang)])), ...Object.fromEntries(Object.keys(C.animals).filter((b) => cfg.animals[b]).map((b) => [b, `واحد من ال${NAMES.animals[b] ?? b}`])) };
    const pickOne = (label, now, options, does) => h("select", { "aria-label": label, onchange: (e) => does(e.target.value) }, options[now] ? null : h("option", { value: now, selected: true }, "حد مش موجود"), Object.entries(options).map(([v, t]) => h("option", { value: v, selected: v === now }, t)));
    return [h("div", { className: "group" }, h("h2", {}, "السيناريوهات"), h("p", { className: "hint" }, "علّم على اللي عاوزه يتكرر. «شغّله» بيشغّل واحد دلوقتي حالًا."), choose("الترتيب", cfg.order ?? "shuffle", { shuffle: "على مزاجه", list: "بالترتيب" }, (v) => set({ order: v }, false)),
      Object.entries(C.groups).map(([g, n]) => { const ids = Object.keys(C.scenes).filter((s) => C.scenes[s].group === g); return ids.length ? [h("h3", {}, n.ar), ids.map((id) => { const s = C.scenes[id], miss = why(s); return h("div", { className: "scene", "data-id": id }, h("label", {}, h("input", { type: "checkbox", checked: cfg.scenes.includes(id), onchange: (e) => set({ scenes: Object.keys(C.scenes).filter((x) => (x === id ? e.target.checked : cfg.scenes.includes(x))) }, false) }), h("span", {}, s.ar, miss ? h("small", {}, miss) : null)), h("button", { type: "button", className: "btn btn--small", "aria-label": `شغّل ${s.ar}`, onclick: () => playNow(id) }, "شغّله")); })] : null; })),
      h("div", { className: "group" }, h("h2", {}, "سيناريو من عندك"), h("p", { className: "hint" }, "كل سطر خطوة: مين، بيعمل إيه، وبيقول إيه. بيتنفّذوا ورا بعض."), cfg.script.map((s, i) => h("div", { className: "step" }, pickOne("مين", s.who, who, (v) => step({ who: v }, i)), pickOne("بيعمل إيه", s.do, Object.fromEntries(Object.entries(C.deeds).map(([k, d]) => [k, d.ar])), (v) => step({ do: v }, i)), h("button", { type: "button", className: "step__out", "aria-label": `امسح الخطوة ${i + 1}`, onclick: () => set({ script: cfg.script.filter((_, j) => j !== i) }) }, "×"), C.deeds[s.do]?.text ? h("input", { type: "text", maxLength: 90, value: s.text ?? "", placeholder: "بيقول إيه؟", "aria-label": `كلام الخطوة ${i + 1}`, oninput: (e) => step({ text: e.target.value }, i) }) : null, i ? h("button", { type: "button", className: "step__up", "aria-label": `طلّع الخطوة ${i + 1} لفوق`, onclick: () => { const l = [...cfg.script]; [l[i - 1], l[i]] = [l[i], l[i - 1]]; set({ script: l }); } }, "↑") : null)),
        h("div", { className: "sets" }, h("button", { type: "button", className: "btn btn--small", disabled: cfg.script.length >= 60, onclick: () => set({ script: [...cfg.script, { who: cfg.people[cfg.script.length % Math.max(1, cfg.people.length)]?.id ?? "all", do: "say", text: "" }], scenes: cfg.scenes.includes("script") ? cfg.scenes : [...cfg.scenes, "script"] }) }, "ضيف خطوة"), cfg.script.length ? h("button", { type: "button", className: "btn btn--small btn--main", onclick: () => playNow("script") }, "شغّل السيناريو بتاعك") : null))];
  };

  /* ---------- Look ---------- */
  const tick = (name, on, does) => h("div", { className: "line" }, h("label", { for: `t-${name}` }, name), h("input", { type: "checkbox", id: `t-${name}`, checked: on, onchange: (e) => does(e.target.checked) }));
  const lookTab = () => [h("div", { className: "group" }, h("h2", {}, "شكل المشهد"), choose("المكان", cfg.place, Object.fromEntries(Object.entries(C.places).map(([k, p]) => [k, p.ar])), (v) => set({ place: v, colour: "" })), colours("أو لون سادة من عندك", cfg.colour, ["#fdf3e7", "#e8f1f8", "#eaf5ee", "#7a0c11", "#1d2440"], (c) => set({ colour: c }, false)), cfg.colour ? h("button", { type: "button", className: "btn btn--small", onclick: () => set({ colour: "" }) }, "شيل اللون وارجع للمكان") : null),
    h("div", { className: "group" }, h("label", { className: "field" }, h("span", {}, "عنوان فوق المشهد (مش لازم)"), h("input", { type: "text", maxLength: 90, value: cfg.title ?? "", oninput: (e) => set({ title: e.target.value }, false) })), choose("لغة الكلام", cfg.lang, { ar: "عربي مصري", en: "English" }, (v) => set({ lang: v })), slide("حجم الشخصيات", cfg.size ?? 1, 0.5, 1.8, 0.05, (n) => `${Math.round(n * 100)}%`, (n) => set({ size: n }, false)), slide("السرعة", cfg.speed ?? 1, 0.5, 2, 0.1, (n) => `${n.toFixed(1)}×`, (n) => set({ speed: n }, false)), slide("ارتفاع المشهد", cfg.height, 240, 640, 10, (n) => `${n} بكسل`, (n) => set({ height: n }, false))),
    h("div", { className: "group" }, tick("بيتكلموا", cfg.talk !== false, (v) => set({ talk: v }, false)), tick("الزائر يقدر يشيلهم ويحدفهم", cfg.grab !== false, (v) => set({ grab: v }, false)), tick("الصوت شغّال", !!cfg.sound, (v) => set({ sound: v }, false)), tick("زراير الصوت والوقف ظاهرة", cfg.tools !== false, (v) => set({ tools: v }, false)), tick("يتحرّكوا حتى لو الجهاز مقلّل الحركة", cfg.motion === "always", (v) => set({ motion: v ? "always" : "auto" }, false)), h("p", { className: "hint" }, "المتصفح ما بيطلّعش صوت غير بعد أول دوسة من الزائر.")),
    h("div", { className: "group" }, h("button", { type: "button", className: "btn btn--small", onclick: () => { const old = cfg; editing = null; cfg = adopt({}); set({}); tell("المشهد رجع زي ما كان في الأول", () => { cfg = old; set({}); }); } }, "ارجع للمشهد الأصلي"))];

  /* ---------- The code to take away ---------- */
  const json = () => JSON.stringify(short(), null, 2), esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"), inJs = () => json().replace(/</g, "\\u003c");
  const usual = () => `<div id="scene" style="height: ${cfg.height}px"></div>\n<script src="characters.js"></script>\n<script>\n  Characters.mount("#scene", ${inJs().replace(/\n/g, "\n  ")});\n</script>`;
  const strict = () => `<div style="height: ${cfg.height}px" data-characters="${esc(JSON.stringify(short()))}"></div>\n<script src="characters.js"></script>`;
  const whole = () => { const p = C.places[cfg.place], bg = cfg.colour || p.base || "#ffffff"; return `<!doctype html>\n<html lang="${cfg.lang}" dir="${cfg.lang === "ar" ? "rtl" : "ltr"}">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${esc((cfg.title ?? "").trim() || "المشهد")}</title>\n<style>html, body { height: 100%; margin: 0; background: ${bg}; } #scene { height: 100vh; height: 100dvh; font-family: Cairo, "Segoe UI", Tahoma, sans-serif; }</style>\n</head>\n<body>\n<div id="scene"></div>\n<script>\n${C.source()}\n</script>\n<script>\nCharacters.mount("#scene", ${inJs()});\n</script>\n</body>\n</html>\n`; };
  const copy = async (text, done) => { try { await navigator.clipboard.writeText(text); } catch { const t = h("textarea", { style: "position:fixed;opacity:0" }); t.value = text; document.body.append(t); t.select(); const ok = document.execCommand("copy"); t.remove(); if (!ok) return tell("المتصفح منع النسخ. علّم على الكود وانسخه بإيدك."); } tell(done); };
  const save = (name, text) => { const a = h("a", { href: URL.createObjectURL(new Blob([text], { type: "text/html" })), download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
  const link = () => `${location.href.split("#")[0]}#s=${pack64({ ...short(), people: cfg.people, height: cfg.height, script: cfg.script })}`;
  const codeTab = () => [h("div", { className: "group" }, h("h2", {}, "حطّه في أي صفحة"), h("p", { className: "hint" }, "ارفع ملف characters.js جنب صفحتك، وحط الكود ده في المكان اللي عاوز المشهد يظهر فيه."), h("pre", { tabIndex: 0 }, usual()), h("div", { className: "sets" }, h("button", { type: "button", className: "btn btn--main btn--small", onclick: () => copy(usual(), "الكود اتنسخ") }, "انسخ الكود"), h("a", { className: "btn btn--small", href: "characters.js", download: "characters.js" }, "نزّل characters.js"))),
    h("div", { className: "group" }, h("h2", {}, "صفحة جاهزة في ملف واحد"), h("p", { className: "hint" }, "ملف HTML فيه المشهد بكل حاجته. افتحه بدوستين، أو ارفعه زي ما هو."), h("button", { type: "button", className: "btn btn--small", onclick: () => save("scene.html", whole()) }, "نزّل الصفحة")),
    h("div", { className: "group" }, h("h2", {}, "لو الموقع مانع السكربت جوّه الصفحة"), h("p", { className: "hint" }, "نفس المشهد من غير أي سطر سكربت في الصفحة، بينفع مع حماية CSP."), h("pre", { tabIndex: 0 }, strict()), h("button", { type: "button", className: "btn btn--small", onclick: () => copy(strict(), "الكود اتنسخ") }, "انسخ الكود")),
    h("div", { className: "group" }, h("h2", {}, "ابعت المشهد لحد من التيم"), h("p", { className: "hint" }, "اللينك شايل كل اختياراتك. اللي يفتحه يشوف نفس المشهد ويقدر يعدّل عليه عنده، ونسختك ما بتتغيّرش."), h("button", { type: "button", className: "btn btn--small", onclick: () => copy(link(), "لينك المشهد اتنسخ") }, "انسخ لينك المشهد"))];

  /* ---------- The page ---------- */
  const TABS = { people: ["الشخصيات", peopleTab], scenes: ["السيناريو", sceneTab], look: ["الشكل", lookTab], code: ["الكود", codeTab] };
  const draw = () => {
    const was = document.activeElement?.getAttribute?.("aria-label"), inside = panel.contains(document.activeElement);
    $("#tabs").replaceChildren(...Object.entries(TABS).map(([id, [name]]) => h("button", { type: "button", role: "tab", id: `tab-${id}`, "aria-selected": String(id === tab), "aria-controls": "panel", onclick: () => open(id) }, name)));
    panel.setAttribute("aria-labelledby", `tab-${tab}`); panel.replaceChildren(...TABS[tab][1]().flat(Infinity).filter(Boolean));
    if (inside && was) [...panel.querySelectorAll("[aria-label]")].find((el) => el.getAttribute("aria-label") === was && !el.disabled)?.focus({ preventScroll: true });
    showNow();
  };
  const open = (id) => { tab = id; if (id !== "people" || editing) { editing = null; api.pick(null); drawCast(); } draw(); };
  document.addEventListener("click", (e) => {
    const does = e.target.closest("[data-do]")?.dataset.do, width = e.target.closest("[data-width]")?.dataset.width;
    if (does === "link") copy(link(), "لينك المشهد اتنسخ، ابعته لأي حد من التيم"); if (does === "code") { open("code"); if (matchMedia("(max-width: 960px)").matches) $(".tabs").scrollIntoView(); }
    if (does === "next") { const l = Object.keys(C.scenes).filter((s) => cfg.scenes.includes(s) && enough(C.scenes[s])); if (l.length) playNow(l[(l.indexOf(api.scene) + 1) % l.length]); else tell("اختار سيناريو الأول"); }
    if (width) { phone = width === "phone"; tall(); }
  });
  addEventListener("hashchange", () => { const c = fromLink(); if (c) { history.replaceState(null, "", location.pathname + location.search); editing = null; cfg = adopt(c); set({}); } });
  new ResizeObserver(([e]) => document.documentElement.style.setProperty("--view", `${Math.round(e.target.offsetHeight)}px`)).observe($(".view"));
  tall(); api = C.mount(scene, wanted()); drawCast(); draw(); keep();
  if (bad === undefined && location.hash) tell("اللينك ده ناقص أو اتقطع وهو بيتبعت. ده آخر مشهد عندك.");
})();
