(() => {
  const D = window.PORTFOLIO;
  const P = D.person;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const app = $("#app");

  const KINDS = {
    work:      { label: "Work",       color: "var(--gold)" },
    education: { label: "Education",  color: "var(--violet)" },
    project:   { label: "Project",    color: "var(--teal)" },
    award:     { label: "Milestone",  color: "var(--rose)" },
    life:      { label: "Leadership", color: "var(--blue)" },
    next:      { label: "Next",       color: "var(--gold-2)" },
  };
  const LINK_LABELS = { github: "Code", demo: "Live demo", writeup: "Write-up", paper: "Paper", video: "Video" };
  const LANG_COLORS = { Python: "#3572A5", "Jupyter Notebook": "#DA5B0B", HTML: "#e34c26", JavaScript: "#f1e05a", TypeScript: "#3178c6", Java: "#b07219", CSS: "#563d7c", Shell: "#89e051", Go: "#00ADD8", "C++": "#f34b7d", C: "#555555", Other: "#5f687b" };

  const ICON = {
    github: `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
    cv: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>`,
    repo: `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.71 1.71.75.75 0 0 1-1.06 1.06A2.5 2.5 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.71A2.5 2.5 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.09a.25.25 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"/></svg>`,
  };
  const arrow = `<span class="arr" aria-hidden="true"><i>↗</i><i>↗</i></span>`;
  const vt = (name) => (reduce ? "" : `style="view-transition-name:${name}"`);

  $("#foot-name").textContent = P.name;
  $("#year").textContent = new Date().getFullYear();

  const timeline = [...D.timeline].sort((a, b) => a.date.localeCompare(b.date));
  const projById = Object.fromEntries(D.projects.map((p) => [p.id, p]));

  const socials = (withCv = true) => {
    const out = [];
    if (P.links.github) out.push(`<a class="soc" href="${esc(P.links.github)}" target="_blank" rel="noopener" aria-label="GitHub">${ICON.github}<span>GitHub</span></a>`);
    if (P.links.linkedin) out.push(`<a class="soc" href="${esc(P.links.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICON.linkedin}<span>LinkedIn</span></a>`);
    if (P.email) out.push(`<a class="soc" href="mailto:${esc(P.email)}" aria-label="Email">${ICON.mail}<span>Email</span></a>`);
    if (withCv) out.push(`<a class="soc cv" href="#/cv">${ICON.cv}<span>View CV</span></a>`);
    return `<div class="socials">${out.join("")}</div>`;
  };
  const linkPills = (links = {}, soon = true) => {
    const real = Object.entries(links).filter(([, u]) => u);
    if (real.length) return real.map(([k, u]) => `<a class="lnk" href="${esc(u)}" target="_blank" rel="noopener">${k === "github" ? ICON.github.replace("<svg", '<svg width="13" height="13"') : ""}${LINK_LABELS[k] || esc(k)} <span class="sl">↗</span></a>`).join("");
    return soon ? `<span class="lnk soon">Link coming soon</span>` : "";
  };
  const head = (title, lede, name) => `
    <div class="page-head">
      <a href="#/" class="back rise">← Overview</a>
      <h1 class="page-title" ${vt(name)}>${title}</h1>
      ${lede ? `<p class="page-lede rise" style="--i:1">${lede}</p>` : ""}
    </div>`;

  /* ======================= HOME ======================= */
  function home() {
    const recent = [...timeline].reverse().filter((t) => t.kind !== "next").slice(0, 4);
    const nextT = timeline.find((t) => t.kind === "next");
    const topProj = D.projects.slice(0, 4);
    const groups = Object.entries(D.skills);
    let i = 0;
    const r = () => `style="--i:${i++}"`;
    return `
    <section class="bento" aria-label="Overview">
      <article class="card c-intro rise" ${r()}>
        <div class="intro-top">
          <div class="avatar">${P.photo ? `<img src="${esc(P.photo)}" alt="${esc(P.name)}">` : `<div class="mono">AN</div>`}</div>
          <div class="who"><strong>${esc(P.name)}</strong>${esc(P.role)} · ${esc(P.location)}</div>
        </div>
        <div class="bio">${P.bio.map((p) => `<p>${p}</p>`).join("")}</div>
        ${socials()}
      </article>

      <article class="card c-now rise" ${r()}>
        <div class="label"><span class="dot"></span>Now</div>
        <span class="now-upd">${esc(P.now.updated)}</span>
        <p class="now-text">${esc(P.now.text)}</p>
        <p class="now-sub">${esc(P.now.sub)}</p>
      </article>

      <article class="card c-time rise" ${r()} id="time-card">
        <div class="label">Local time · ${esc(P.location)}</div>
        <div class="time-row">
          <div><div class="time-big" id="t-me">--:--</div><div class="time-sub" id="t-me-z"></div></div>
          <div style="text-align:right"><div class="time-sub">Where you are</div><div class="time-big" style="font-size:22px;color:var(--muted)" id="t-you">--:--</div></div>
        </div>
        <div class="day-bar"><i id="d-me"></i><i class="you" id="d-you"></i></div>
        <div class="time-diff" id="t-diff"></div>
      </article>

      <div class="card c-facts rise" ${r()}>
        ${D.highlights.map((h) => `<div class="fact"><b>${esc(h.value)}</b><span>${esc(h.label)}</span></div>`).join("")}
      </div>

      <a href="#/journey" class="card navcard c-journey rise" ${r()}>
        <div class="card-head"><div><div class="label">Career timeline</div><h2 class="card-title" ${vt("t-journey")}>Journey</h2></div>${arrow}</div>
        <ul class="mini-tl">
          ${nextT ? `<li style="--c:${KINDS.next.color}"><span class="w">${esc(nextT.when)}</span><span class="t">${esc(nextT.title)}</span></li>` : ""}
          ${recent.map((t) => `<li style="--c:${(KINDS[t.kind] || KINDS.work).color}"><span class="w">${esc(t.when.split("—")[0].trim())}</span><span class="t">${esc(t.title)}</span></li>`).join("")}
        </ul>
        <p class="card-sub" style="margin-top:12px">${timeline.length} chapters, from 2018 to what's next.</p>
      </a>

      <a href="#/projects" class="card navcard c-projects rise" ${r()}>
        <div class="card-head"><div><div class="label">Selected work</div><h2 class="card-title" ${vt("t-projects")}>Projects</h2></div>${arrow}</div>
        <ul class="mini-list">${topProj.map((p) => `<li><span>${esc(p.title)}</span><span class="y">${esc(p.year)}</span></li>`).join("")}</ul>
      </a>

      <a href="#/github" class="card navcard c-github rise" ${r()}>
        <div class="card-head"><div><div class="label">${ICON.github.replace("<svg", '<svg width="12" height="12"')} @${esc(D.github.username)}</div><h2 class="card-title" ${vt("t-github")}>GitHub</h2></div>${arrow}</div>
        <div class="gh-mini" id="gh-mini"><div><b>·</b><span>public repos</span></div><div><b>·</b><span>languages</span></div></div>
      </a>

      <a href="#/cv" class="card navcard c-cv rise" ${r()}>
        <div class="card-head"><div><div class="label">Résumé</div><h2 class="card-title" ${vt("t-cv")}>CV</h2></div>${arrow}</div>
        <div class="paper-mini" aria-hidden="true"><i></i><i style="width:80%"></i><i style="width:92%"></i><i style="width:70%"></i><i style="width:86%"></i></div>
      </a>

      <article class="card c-mission rise" ${r()}>
        <div class="label">Mission</div>
        <p class="mission-text">${esc(D.mission.statement.split(". ").slice(-1)[0])}</p>
      </article>

      <article class="card c-stack rise" ${r()}>
        <div class="label">Stack &amp; tools</div>
        <div class="stack-groups">${groups.map(([g, list]) => `<div class="g"><span>${esc(g)}</span><div class="chips">${list.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div></div>`).join("")}</div>
      </article>

      <article class="card c-contact rise" ${r()}>
        <div class="label">Say hello</div>
        <div class="contact-mail"><a class="ulink" href="mailto:${esc(P.email)}">${esc(P.email)}</a><button class="copy" type="button" data-copy="${esc(P.email)}">copy</button></div>
        <ul class="contact-list">
          ${P.links.github ? `<li><a class="ulink" href="${esc(P.links.github)}" target="_blank" rel="noopener">GitHub <span class="sl">↗</span></a></li>` : ""}
          ${P.links.linkedin ? `<li><a class="ulink" href="${esc(P.links.linkedin)}" target="_blank" rel="noopener">LinkedIn <span class="sl">↗</span></a></li>` : ""}
          <li><a class="ulink" href="#/cv">CV <span class="sl">→</span></a></li>
        </ul>
        <p class="loc">${esc(P.location)}</p>
      </article>
    </section>`;
  }

  function homeAfter() {
    // clocks
    const zone = P.timezone || "Asia/Kolkata";
    const youZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const fmt = (z) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: z });
    const minutes = (z) => { const [h, m] = fmt(z).format(new Date()).split(":").map(Number); return h * 60 + m; };
    const offset = (z) => { const d = new Date(); return (new Date(d.toLocaleString("en-US", { timeZone: z })) - new Date(d.toLocaleString("en-US", { timeZone: "UTC" }))) / 60000; };
    const tick = () => {
      if (!$("#t-me")) return clearInterval(timer);
      $("#t-me").textContent = fmt(zone).format(new Date());
      $("#t-you").textContent = fmt(youZone).format(new Date());
      $("#t-me-z").textContent = zone.replace("_", " ");
      $("#d-me").style.left = (minutes(zone) / 1440) * 100 + "%";
      $("#d-you").style.left = (minutes(youZone) / 1440) * 100 + "%";
      const diff = (offset(zone) - offset(youZone)) / 60;
      const h = Math.abs(diff), hs = Number.isInteger(h) ? h : h.toFixed(1);
      $("#t-diff").textContent = diff === 0 ? "Same time zone as you." : `${hs}h ${diff > 0 ? "ahead of" : "behind"} you.`;
    };
    const timer = setInterval(tick, 20000); tick();
    // github mini stats
    loadRepos().then(({ repos }) => {
      const el = $("#gh-mini"); if (!el) return;
      const langs = new Set(repos.map((r) => r.language).filter(Boolean));
      el.innerHTML = `<div><b>${repos.length}</b><span>public repos</span></div><div><b>${langs.size}</b><span>languages</span></div>`;
    }).catch(() => {});
  }

  /* ======================= JOURNEY ======================= */
  function journey() {
    const counts = timeline.reduce((m, t) => ((m[t.kind] = (m[t.kind] || 0) + 1), m), {});
    const kinds = Object.keys(KINDS).filter((k) => counts[k]);
    return `
    ${head("Journey", "", "t-journey")}
    <blockquote class="mission-block rise" style="--i:1">${esc(D.mission.statement)}</blockquote>
    <div class="filters rise" style="--i:2" role="tablist" aria-label="Filter timeline">
      <button class="fchip on" data-f="all" role="tab" aria-selected="true">All<span class="n">${timeline.length}</span></button>
      ${kinds.map((k) => `<button class="fchip" data-f="${k}" role="tab" aria-selected="false">${KINDS[k].label}<span class="n">${counts[k]}</span></button>`).join("")}
    </div>
    <div class="timeline" id="timeline">
      <div class="tl-rail" aria-hidden="true"><span class="tl-fill"></span></div>
      ${timeline.map((t) => {
        const k = KINDS[t.kind] || KINDS.work;
        const proj = t.project && projById[t.project];
        const many = (t.points || []).length > 3;
        return `
        <article class="tl-item ${t.kind === "next" ? "next" : ""}" data-kind="${esc(t.kind)}" style="--c:${k.color}">
          <span class="tl-dot" aria-hidden="true"></span>
          <div class="tl-card">
            <div class="tl-meta"><span class="tl-when">${esc(t.when)}</span><span class="tl-kind">${k.label}</span></div>
            <h3>${esc(t.title)}</h3>
            <div class="tl-org">${esc(t.org)}</div>
            ${t.mission ? `<p class="tl-mission">${esc(t.mission)}</p>` : ""}
            <ul class="tl-points ${many ? "collapsed" : ""}">${(t.points || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
            ${many ? `<button class="tl-more" type="button" aria-expanded="false">Show ${t.points.length - 2} more ↓</button>` : ""}
            ${t.tags ? `<div class="chips">${t.tags.map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div>` : ""}
            ${proj ? `<div class="links">${linkPills(proj.links, false)}</div>` : ""}
          </div>
        </article>`;
      }).join("")}
    </div>`;
  }

  let io;
  function journeyAfter() {
    const tl = $("#timeline");
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    $$(".tl-item", tl).forEach((el) => io.observe(el));
    tl.addEventListener("click", (e) => {
      const b = e.target.closest(".tl-more"); if (!b) return;
      const ul = b.previousElementSibling, open = ul.classList.toggle("collapsed") === false;
      b.setAttribute("aria-expanded", open);
      b.textContent = open ? "Show less ↑" : `Show ${ul.children.length - 2} more ↓`;
    });
    $(".filters").addEventListener("click", (e) => {
      const c = e.target.closest(".fchip"); if (!c) return;
      $$(".fchip").forEach((x) => { x.classList.toggle("on", x === c); x.setAttribute("aria-selected", x === c); });
      const f = c.dataset.f;
      $$(".tl-item", tl).forEach((it) => {
        const show = f === "all" || it.dataset.kind === f;
        it.classList.toggle("hidden", !show);
        if (show) { it.classList.remove("in"); requestAnimationFrame(() => requestAnimationFrame(() => io.observe(it))); }
      });
      onScroll();
    });
  }

  /* ======================= PROJECTS ======================= */
  function projects() {
    return `
    ${head("Projects", "Things I've built, from first time-series experiments to GenAI tools for finance. New ones land here as I ship them.", "t-projects")}
    <div class="projects">
      ${D.projects.map((p, i) => `
      <article class="card proj rise ${p.featured ? "featured" : ""}" style="--i:${i + 2}" id="p-${esc(p.id)}">
        <div class="proj-top"><span>${esc(p.year)}</span><span class="status ${esc(p.status)}">${esc(p.status || "")}</span></div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.blurb)}</p>
        <div class="chips">${(p.stack || []).map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div>
        <div class="links">${linkPills(p.links)}</div>
      </article>`).join("")}
    </div>`;
  }

  /* ======================= GITHUB ======================= */
  let repoCache;
  function loadRepos() {
    if (repoCache) return repoCache;
    const u = D.github.username, key = `gh:${u}`;
    try { const c = JSON.parse(sessionStorage.getItem(key) || "null"); if (c && Date.now() - c.t < 15 * 60e3) return (repoCache = Promise.resolve(c.d)); } catch {}
    repoCache = Promise.all([
      fetch(`https://api.github.com/users/${u}`).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
      fetch(`https://api.github.com/users/${u}/repos?per_page=100&sort=pushed`).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
    ]).then(([user, all]) => {
      const hide = new Set((D.github.hide || []).map((s) => s.toLowerCase()));
      const pin = (D.github.pin || []).map((s) => s.toLowerCase());
      const repos = all
        .filter((r) => !(D.github.hideForks && r.fork) && !hide.has(r.name.toLowerCase()))
        .map((r) => ({ name: r.name, url: r.html_url, desc: r.description, language: r.language, stars: r.stargazers_count, pushed: r.pushed_at, pinned: pin.includes(r.name.toLowerCase()) }))
        .sort((a, b) => (b.pinned - a.pinned) || b.pushed.localeCompare(a.pushed));
      const d = { user: { login: user.login, name: user.name, avatar: user.avatar_url, url: user.html_url, bio: user.bio, followers: user.followers }, repos };
      try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d })); } catch {}
      return d;
    }).catch((e) => { repoCache = null; throw e; });
    return repoCache;
  }
  const ago = (iso) => {
    const s = (Date.now() - new Date(iso)) / 1000, units = [["year", 31536e3], ["month", 2592e3], ["week", 604800], ["day", 86400], ["hour", 3600]];
    for (const [n, v] of units) if (s >= v) { const k = Math.floor(s / v); return `${k} ${n}${k > 1 ? "s" : ""} ago`; }
    return "just now";
  };
  function github() {
    return `
    ${head("GitHub", "Code I've pushed in the open. This page updates itself from GitHub.", "t-github")}
    <div id="gh">
      <div class="repos">${'<div class="skel"></div>'.repeat(4)}</div>
    </div>`;
  }
  function githubAfter() {
    loadRepos().then(({ user, repos }) => {
      const el = $("#gh"); if (!el) return;
      const counts = {}; repos.forEach((r) => { const l = r.language || "Other"; counts[l] = (counts[l] || 0) + 1; });
      const total = repos.length || 1;
      const langs = Object.entries(counts).sort((a, b) => b[1] - a[1]);
      el.innerHTML = `
      <div class="card rise" style="--i:0">
        <div class="gh-profile">
          <img src="${esc(user.avatar)}" alt="" loading="lazy">
          <div class="meta"><strong>${esc(user.name || user.login)}</strong><span>@${esc(user.login)}</span></div>
          <div class="gh-stats"><div><b>${repos.length}</b><span>repos shown</span></div><div><b>${langs.filter(([l]) => l !== "Other").length}</b><span>languages</span></div></div>
          <a class="btn solid" href="${esc(user.url)}" target="_blank" rel="noopener">${ICON.github.replace("<svg", '<svg width="15" height="15"')} Open profile <span class="sl">↗</span></a>
        </div>
        <div class="langbar">${langs.map(([l, n], i) => `<i style="width:${(n / total) * 100}%;background:${LANG_COLORS[l] || LANG_COLORS.Other};animation-delay:${i * 80}ms"></i>`).join("")}</div>
        <div class="langkey">${langs.map(([l, n]) => `<span style="--lc:${LANG_COLORS[l] || LANG_COLORS.Other}">${esc(l)} · ${n}</span>`).join("")}</div>
      </div>
      <div class="repos" style="margin-top:14px">
        ${repos.map((r, i) => `
        <a class="card repo rise" style="--i:${i + 1}" href="${esc(r.url)}" target="_blank" rel="noopener">
          <div class="card-head"><div class="repo-name">${ICON.repo}<span>${esc(r.name)}</span>${r.pinned ? `<em class="pin">Pinned</em>` : ""}</div>${arrow}</div>
          <p>${esc(r.desc || (projById[r.name]?.blurb) || "No description yet.")}</p>
          <div class="repo-meta">${r.language ? `<span class="lang" style="--lc:${LANG_COLORS[r.language] || LANG_COLORS.Other}">${esc(r.language)}</span>` : ""}<span>★ ${r.stars}</span><span>updated ${ago(r.pushed)}</span></div>
        </a>`).join("")}
      </div>`;
    }).catch(() => {
      const el = $("#gh"); if (!el) return;
      el.innerHTML = `<div class="card"><p class="note">GitHub didn't answer just now (it limits how often a page can ask). The repos are one click away:</p><div class="links"><a class="lnk" href="https://github.com/${esc(D.github.username)}?tab=repositories" target="_blank" rel="noopener">github.com/${esc(D.github.username)} <span class="sl">↗</span></a></div></div>`;
    });
  }

  /* ======================= CV ======================= */
  function cvPaper() {
    const work = timeline.filter((t) => t.kind === "work").reverse();
    const lead = timeline.filter((t) => t.kind === "life").reverse();
    const contact = [P.location, P.email && `<a href="mailto:${esc(P.email)}">${esc(P.email)}</a>`, P.links.github && `<a href="${esc(P.links.github)}">${esc(P.links.github.replace(/^https?:\/\//, ""))}</a>`, P.links.linkedin && `<a href="${esc(P.links.linkedin)}">LinkedIn</a>`].filter(Boolean);
    const item = (title, when, org, points) => `
      <div class="p-item"><div class="p-row"><strong>${esc(title)}</strong><span>${esc(when)}</span></div>
      ${org ? `<div class="p-org">${esc(org)}</div>` : ""}
      ${points && points.length ? `<ul>${points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>`;
    return `
    <article class="paper" id="paper">
      <h1>${esc(P.name)}</h1>
      <div class="p-role">${esc(P.role)}</div>
      <div class="p-contact">${contact.map((c) => `<span>${c}</span>`).join("")}</div>
      <h2>Summary</h2><p class="p-sum">${esc(D.cv.summary)}</p>
      <h2>Experience</h2>${work.map((w) => item(w.title, w.when, w.org, w.points)).join("")}
      <h2>Education</h2>${D.cv.education.map((e) => item(e.title, e.when, e.org, e.note ? [e.note] : [])).join("")}
      <h2>Projects</h2>${D.projects.map((p) => item(`${p.title}${p.stack ? " · " + p.stack.slice(0, 4).join(", ") : ""}`, p.year, "", [p.blurb])).join("")}
      <h2>Skills</h2><div class="p-skills">${Object.entries(D.skills).map(([g, l]) => `<b>${esc(g)}</b><span>${esc(l.join(", "))}</span>`).join("")}</div>
      <h2>Leadership &amp; awards</h2>${lead.map((l) => item(l.title, l.when, l.org, [])).join("")}
      <ul>${(D.certifications || []).map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
    </article>`;
  }
  function cv() {
    const pdf = D.cv.pdf;
    return `
    ${head("CV", "Read it here, save it as a PDF or print it.", "t-cv")}
    <div class="cv-toolbar rise" style="--i:1">
      ${pdf ? `<div class="seg" role="tablist"><button class="on" data-v="web">Web</button><button data-v="pdf">PDF</button></div>` : `<span class="note">Last updated ${esc(P.now.updated)}</span>`}
      <div class="cv-actions">
        ${pdf ? `<a class="btn" href="${esc(pdf)}" download>Download PDF ↓</a>` : ""}
        <button class="btn solid" type="button" id="print">Save as PDF / Print</button>
      </div>
    </div>
    <div class="cv-stage rise" style="--i:2" id="cv-stage">${cvPaper()}</div>`;
  }
  function cvAfter() {
    $("#print")?.addEventListener("click", () => window.print());
    const seg = $(".seg"); if (!seg) return;
    seg.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      $$("button", seg).forEach((x) => x.classList.toggle("on", x === b));
      $("#cv-stage").innerHTML = b.dataset.v === "pdf" ? `<iframe class="cv-pdf" src="${esc(D.cv.pdf)}" title="CV (PDF)"></iframe>` : cvPaper();
    });
  }

  /* ======================= ROUTER ======================= */
  const ROUTES = {
    "": { render: home, after: homeAfter, title: `${P.name} · ${P.role}` },
    journey: { render: journey, after: journeyAfter, title: `Journey · ${P.name}` },
    projects: { render: projects, title: `Projects · ${P.name}` },
    github: { render: github, after: githubAfter, title: `GitHub · ${P.name}` },
    cv: { render: cv, after: cvAfter, title: `CV · ${P.name}` },
  };
  const current = () => location.hash.replace(/^#\/?/, "").split(/[/?]/)[0];
  let first = true;

  function moveInk() {
    const on = $(".tabs a.on"), ink = $(".tab-ink");
    if (!on) return (ink.style.opacity = 0);
    ink.style.opacity = 1; ink.style.width = on.offsetWidth + "px"; ink.style.transform = `translateX(${on.offsetLeft}px)`;
  }
  function render() {
    const key = current();
    const route = ROUTES[key] || ROUTES[""];
    const swap = () => {
      app.innerHTML = route.render();
      document.title = route.title;
      $$(".tabs a").forEach((a) => a.classList.toggle("on", a.dataset.route === (ROUTES[key] ? key : "")));
      moveInk();
      window.scrollTo({ top: 0, behavior: "instant" });
      route.after?.();
      onScroll();
    };
    if (!first && document.startViewTransition && !reduce) document.startViewTransition(swap);
    else { swap(); if (!first) { app.classList.remove("fallback-in"); void app.offsetWidth; app.classList.add("fallback-in"); } }
    if (!first) app.focus({ preventScroll: true });
    first = false;
  }
  addEventListener("hashchange", () => { if (location.hash === "" || location.hash.startsWith("#/")) render(); });
  addEventListener("resize", moveInk);
  document.fonts?.ready.then(moveInk);

  /* ======================= global interactions ======================= */
  function onScroll() {
    const fill = $(".tl-fill"), tl = $("#timeline");
    if (fill && tl) { const r = tl.getBoundingClientRect(); fill.style.setProperty("--p", Math.max(0, Math.min(1, (innerHeight * 0.6 - r.top) / r.height))); }
  }
  let ticking = false;
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false; }); } }, { passive: true });

  if (matchMedia("(pointer: fine)").matches) {
    addEventListener("pointermove", (e) => {
      const c = e.target.closest?.(".card"); if (!c) return;
      const b = c.getBoundingClientRect(); c.style.setProperty("--x", e.clientX - b.left + "px"); c.style.setProperty("--y", e.clientY - b.top + "px");
    }, { passive: true });
  }
  document.addEventListener("click", (e) => {
    const c = e.target.closest(".copy"); if (!c) return;
    navigator.clipboard?.writeText(c.dataset.copy).then(() => { c.textContent = "copied ✓"; c.classList.add("ok"); setTimeout(() => { c.textContent = "copy"; c.classList.remove("ok"); }, 1800); });
  });

  render();
})();
