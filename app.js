(() => {
  "use strict";

  const ICONS = {
    github:
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
    linkedin:
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
    mail:
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    external:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
    globe:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
    youtube:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>',
    newspaper:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>',
    sparkles:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>',
    compass:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    trophy:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    rocket:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>',
    star:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    code:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>'
  };

  const $ = (id) => document.getElementById(id);

  let siteData = null;
  let activeOrigin = "All";
  let activeCategory = "All";
  let toastTimer = null;

  function showToast(message) {
    const toast = $("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  function createSocialPill(link) {
    const a = document.createElement("a");
    a.className = "social-pill";
    a.href = link.url;
    if (!link.url.startsWith("mailto:")) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    a.innerHTML = `${ICONS[link.icon] || ICONS.external}<span></span>`;
    a.querySelector("span").textContent = link.label;
    return a;
  }

  function renderProfile(data) {
    const { meta, profile } = data;
    if (meta?.siteTitle) document.title = meta.siteTitle;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta && meta?.description) {
      descMeta.setAttribute("content", meta.description);
    }

    const brandShort = $("brand-short");
    if (brandShort) brandShort.textContent = profile.shortName || "TL.";
    $("brand-name").textContent = profile.name;
    $("hero-greeting").textContent = profile.greeting;
    $("hero-headline-start").textContent = profile.headlineStart + " ";
    $("hero-headline-accent").textContent = profile.headlineAccent;
    $("hero-tagline").textContent = profile.tagline;
    $("hero-badge").textContent = profile.avatarBadge;
    $("hero-location").textContent = profile.location;

    const avatar = $("hero-avatar");
    avatar.src = profile.avatar;
    avatar.alt = profile.name;

    const socialsWrap = $("hero-socials");
    socialsWrap.innerHTML = "";
    (profile.links || []).forEach((link) => {
      socialsWrap.appendChild(createSocialPill(link));
    });

    const ghLink = $("github-profile-link");
    if (ghLink && meta?.githubUsername) {
      ghLink.href = `https://github.com/${meta.githubUsername}`;
      ghLink.textContent = `@${meta.githubUsername}`;
    }

    const navGhLink = $("nav-github-link");
    if (navGhLink && meta?.githubUsername) {
      navGhLink.href = `https://github.com/${meta.githubUsername}`;
    }
  }

  function renderAbout(about) {
    $("about-heading").textContent = about.heading || "Who I am";

    const paragraphsWrap = $("about-paragraphs");
    paragraphsWrap.innerHTML = "";
    (about.paragraphs || []).forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      paragraphsWrap.appendChild(p);
    });

    const factsWrap = $("about-fun-facts");
    factsWrap.innerHTML = "";
    (about.funFacts || []).forEach((fact) => {
      const span = document.createElement("span");
      span.className = "fact-pill";
      span.textContent = `${fact.emoji} ${fact.label}`;
      factsWrap.appendChild(span);
    });

    if (about.now) {
      $("now-updated").textContent = about.now.updated || "Now";
      const nowList = $("now-list");
      nowList.innerHTML = "";
      (about.now.items || []).forEach((item) => {
        const li = document.createElement("li");
        li.className = "now-item";

        const label = document.createElement("span");
        label.className = "now-label";
        label.textContent = item.label;

        const val = document.createElement("span");
        val.className = "now-value";
        val.textContent = item.value;

        li.append(label, val);
        nowList.appendChild(li);
      });
    }
  }

  function renderAccomplishments(items) {
    const grid = $("accomplishments-grid");
    grid.innerHTML = "";

    (items || []).forEach((item) => {
      const card = document.createElement("article");
      const tone = item.color || "coral";
      card.className = `acc-card tone-${tone} reveal`;

      const top = document.createElement("div");
      top.className = "acc-top";

      const iconBox = document.createElement("div");
      iconBox.className = "acc-icon";
      iconBox.innerHTML = ICONS[item.icon] || ICONS.star;

      const meta = document.createElement("div");
      meta.className = "acc-meta";

      const badge = document.createElement("span");
      badge.className = "acc-badge";
      badge.textContent = item.badge || "Highlight";

      const year = document.createElement("span");
      year.className = "mono-tag";
      year.textContent = item.year || "";

      meta.append(badge, year);
      top.append(iconBox, meta);

      const h3 = document.createElement("h3");
      h3.textContent = item.title;

      const p = document.createElement("p");
      p.textContent = item.summary;

      card.append(top, h3, p);

      if (item.highlight) {
        const footer = document.createElement("div");
        footer.className = "acc-highlight";
        footer.textContent = item.highlight;
        card.appendChild(footer);
      }

      grid.appendChild(card);
    });
  }

  function getOriginFilteredProjects(projects) {
    if (activeOrigin === "All") return projects;
    return projects.filter((p) => (p.codeOrigin || "hand-coded") === activeOrigin);
  }

  function renderOriginFilters(projects) {
    const originBar = $("origin-filters");
    if (!originBar) return;
    originBar.innerHTML = "";

    const handCodedCount = projects.filter((p) => (p.codeOrigin || "hand-coded") === "hand-coded").length;
    const aiAssistedCount = projects.filter((p) => p.codeOrigin === "ai-assisted").length;

    const options = [
      { key: "All", label: `All Coded Work (${projects.length})` },
      { key: "hand-coded", label: `Hand-Coded / Non-AI (${handCodedCount})` },
      { key: "ai-assisted", label: `AI-Assisted (${aiAssistedCount})` },
    ];

    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = `origin-btn origin-${opt.key}${opt.key === activeOrigin ? " is-active" : ""}`;
      btn.setAttribute("aria-selected", String(opt.key === activeOrigin));
      btn.textContent = opt.label;
      btn.addEventListener("click", () => {
        activeOrigin = opt.key;
        activeCategory = "All";
        renderOriginFilters(projects);
        renderProjectFilters(projects);
        renderProjects(projects);
      });
      originBar.appendChild(btn);
    });
  }

  function renderProjectFilters(projects) {
    renderOriginFilters(projects);
    const filterBar = $("project-filters");
    filterBar.innerHTML = "";

    const originScoped = getOriginFilteredProjects(projects);
    const counts = { All: originScoped.length };
    originScoped.forEach((p) => {
      const cat = p.category || "Other";
      counts[cat] = (counts[cat] || 0) + 1;
    });

    Object.keys(counts).forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = `filter-btn${cat === activeCategory ? " is-active" : ""}`;
      btn.setAttribute("aria-selected", String(cat === activeCategory));
      btn.textContent = `${cat} (${counts[cat]})`;
      btn.addEventListener("click", () => {
        activeCategory = cat;
        renderProjectFilters(projects);
        renderProjects(projects);
      });
      filterBar.appendChild(btn);
    });
  }

  function renderProjects(projects) {
    const grid = $("projects-grid");
    grid.innerHTML = "";

    const originScoped = getOriginFilteredProjects(projects);
    const filtered =
      activeCategory === "All"
        ? originScoped
        : originScoped.filter((p) => (p.category || "Other") === activeCategory);

    filtered.forEach((project) => {
      const card = document.createElement("article");
      const accent = project.accent || "coral";
      const isAi = project.codeOrigin === "ai-assisted";
      card.className = `project-card accent-${accent}${project.detailUrl ? " has-detail" : ""}`;

      const top = document.createElement("div");
      top.className = "project-top";

      const badgesWrap = document.createElement("div");
      badgesWrap.className = "project-badges";

      const originBadge = document.createElement("span");
      originBadge.className = `origin-badge ${isAi ? "origin-badge-ai" : "origin-badge-hand"}`;
      originBadge.textContent = isAi ? "AI-Assisted" : "Hand-Coded";

      const status = document.createElement("span");
      status.className = "project-status";
      status.textContent = project.status || project.category || "Project";

      badgesWrap.append(originBadge, status);

      const year = document.createElement("span");
      year.className = "project-year";
      const metaParts = [project.year || ""];
      if (project.stars > 0) metaParts.push(`★ ${project.stars}`);
      year.textContent = metaParts.filter(Boolean).join(" • ");

      top.append(badgesWrap, year);

      const h3 = document.createElement("h3");
      h3.textContent = project.title || project.name;

      const desc = document.createElement("p");
      desc.className = "project-desc";
      desc.textContent = project.description;

      card.append(top, h3, desc);

      if (Array.isArray(project.highlights) && project.highlights.length > 0) {
        const hlList = document.createElement("ul");
        hlList.className = "project-highlights";
        project.highlights.forEach((hl) => {
          const li = document.createElement("li");
          li.textContent = hl;
          hlList.appendChild(li);
        });
        card.appendChild(hlList);
      }

      const tagsWrap = document.createElement("div");
      tagsWrap.className = "tag-list";
      (project.tags || []).forEach((tag) => {
        const span = document.createElement("span");
        span.className = "tag";
        span.textContent = tag;
        tagsWrap.appendChild(span);
      });

      const linksWrap = document.createElement("div");
      linksWrap.className = "project-links";

      if (project.detailUrl) {
        const detailLink = document.createElement("a");
        detailLink.className = "project-link project-link-primary";
        detailLink.href = project.detailUrl;
        detailLink.innerHTML = `${ICONS.code}<span></span>`;
        detailLink.querySelector("span").textContent = project.detailLabel || "Architecture & Code";
        linksWrap.appendChild(detailLink);
      }

      if (project.repoUrl) {
        const repoLink = document.createElement("a");
        repoLink.className = "project-link";
        repoLink.href = project.repoUrl;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        repoLink.innerHTML = `${ICONS.github}<span>View Code</span>`;
        linksWrap.appendChild(repoLink);
      }

      if (project.demoUrl) {
        const demoLink = document.createElement("a");
        demoLink.className = "project-link";
        demoLink.href = project.demoUrl;
        demoLink.target = "_blank";
        demoLink.rel = "noopener noreferrer";
        demoLink.innerHTML = `<span>Live Demo</span>${ICONS.external}`;
        linksWrap.appendChild(demoLink);
      }

      card.append(tagsWrap, linksWrap);
      grid.appendChild(card);
    });
  }

  function formatShortDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function renderGithubActivity(activity) {
    const wrap = $("github-activity-wrap");
    const workingList = $("github-working-list");
    const updatesWrap = $("github-updates-wrap");
    const updatesList = $("github-updates-list");
    const syncedTag = $("github-synced-at");
    if (!wrap || !workingList || !activity) return;

    if (syncedTag && activity.syncedAt) {
      syncedTag.textContent = `Synced ${formatShortDate(activity.syncedAt)}`;
      syncedTag.hidden = false;
    }

    const activeRepos = activity.currentlyWorkingOn || [];
    workingList.innerHTML = "";
    activeRepos.slice(0, 3).forEach((repo) => {
      const card = document.createElement("a");
      card.className = "gh-mini-card";
      card.href = repo.htmlUrl;
      card.target = "_blank";
      card.rel = "noopener noreferrer";

      const title = document.createElement("strong");
      title.textContent = repo.name;

      const desc = document.createElement("span");
      desc.textContent =
        repo.latestCommit?.message
          ? `Latest: ${repo.latestCommit.message}`
          : repo.description || "Public repository on GitHub";

      const meta = document.createElement("div");
      meta.className = "gh-mini-meta";
      const updated = formatShortDate(repo.pushedAt);
      meta.textContent = [
        repo.language,
        repo.stars > 0 ? `★ ${repo.stars}` : "",
        updated ? `Pushed ${updated}` : "",
      ]
        .filter(Boolean)
        .join(" • ");

      card.append(title, desc, meta);
      workingList.appendChild(card);
    });

    const updates = activity.recentUpdates || [];
    if (updatesWrap && updatesList && updates.length > 0) {
      updatesList.innerHTML = "";
      updates.slice(0, 5).forEach((item) => {
        const li = document.createElement("li");
        li.className = "activity-item";

        const badge = document.createElement("span");
        badge.className = "activity-type";
        badge.textContent = item.type;

        const link = document.createElement("a");
        link.className = "activity-link";
        link.href = item.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = `${item.repo} — ${item.summary}`;

        const date = document.createElement("span");
        date.className = "activity-date";
        date.textContent = formatShortDate(item.createdAt);

        li.append(badge, link, date);
        updatesList.appendChild(li);
      });
      updatesWrap.hidden = false;
    }

    wrap.hidden = activeRepos.length === 0 && updates.length === 0;
  }

  function renderShowcase(items) {
    const grid = $("showcase-grid");
    if (!grid) return;
    grid.innerHTML = "";

    (items || []).forEach((item) => {
      const card = document.createElement("article");
      const accent = item.accent || "coral";
      card.className = `showcase-card accent-${accent} reveal`;

      const primaryUrl = item.links?.[0]?.url || "#";
      const isExternalPrimary = /^https?:\/\//i.test(primaryUrl);
      const thumbLink = document.createElement("a");
      thumbLink.className = "showcase-thumb";
      thumbLink.href = primaryUrl;
      if (isExternalPrimary) {
        thumbLink.target = "_blank";
        thumbLink.rel = "noopener noreferrer";
      }
      thumbLink.setAttribute("aria-label", `Open ${item.title}`);

      const img = document.createElement("img");
      img.src = item.image;
      img.alt = `${item.title} preview`;
      img.loading = "lazy";

      const badge = document.createElement("span");
      badge.className = "showcase-badge";
      badge.textContent = item.mediaType || "Showcase";

      thumbLink.append(img, badge);

      const body = document.createElement("div");
      body.className = "showcase-body";

      const meta = document.createElement("div");
      meta.className = "showcase-meta";

      const org = document.createElement("span");
      org.className = "showcase-org";
      org.textContent = item.organization || "";

      const year = document.createElement("span");
      year.className = "mono-tag";
      year.textContent = item.year || "";

      meta.append(org, year);

      const h3 = document.createElement("h3");
      h3.textContent = item.title;

      const summary = document.createElement("p");
      summary.className = "showcase-summary";
      summary.textContent = item.summary || "";

      const linksWrap = document.createElement("div");
      linksWrap.className = "showcase-links";
      (item.links || []).forEach((lnk) => {
        const a = document.createElement("a");
        a.className = "project-link";
        a.href = lnk.url;
        if (/^https?:\/\//i.test(lnk.url)) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        a.innerHTML = `${ICONS[lnk.icon] || ICONS.external}<span></span>`;
        a.querySelector("span").textContent = lnk.label;
        linksWrap.appendChild(a);
      });

      body.append(meta, h3, summary, linksWrap);
      card.append(thumbLink, body);
      grid.appendChild(card);
    });
  }

  function renderJourney(items) {
    const list = $("journey-timeline");
    list.innerHTML = "";

    (items || []).forEach((item) => {
      const li = document.createElement("li");
      li.className = "timeline-item reveal";

      const top = document.createElement("div");
      top.className = "timeline-top";

      const period = document.createElement("span");
      period.className = "timeline-period";
      period.textContent = item.period;

      const type = document.createElement("span");
      type.className = "timeline-type";
      type.textContent = item.type || "";

      top.append(period, type);

      const h3 = document.createElement("h3");
      h3.textContent = item.role;

      const org = document.createElement("p");
      org.className = "timeline-org";
      org.textContent = item.organization;

      const summary = document.createElement("p");
      summary.className = "timeline-summary";
      summary.textContent = item.summary;

      li.append(top, h3, org, summary);

      if (item.highlights && item.highlights.length > 0) {
        const ul = document.createElement("ul");
        ul.className = "timeline-highlights";
        item.highlights.forEach((h) => {
          const hLi = document.createElement("li");
          hLi.textContent = h;
          ul.appendChild(hLi);
        });
        li.appendChild(ul);
      }

      list.appendChild(li);
    });
  }

  function renderCredentials(credentials) {
    const grid = $("credentials-grid");
    if (!grid || !credentials) return;
    grid.innerHTML = "";

    if (credentials.education && credentials.education.length > 0) {
      const card = document.createElement("article");
      card.className = "credential-card";

      const h3 = document.createElement("h3");
      const dot = document.createElement("span");
      dot.className = "toolbox-dot dot-sky";
      dot.setAttribute("aria-hidden", "true");
      h3.append(dot, document.createTextNode("Education"));

      const ul = document.createElement("ul");
      ul.className = "credential-list";
      credentials.education.forEach((edu) => {
        const li = document.createElement("li");
        li.className = "credential-item";

        const left = document.createElement("div");
        const title = document.createElement("span");
        title.className = "credential-title";
        title.textContent = edu.degree;
        const sub = document.createElement("span");
        sub.className = "credential-sub";
        sub.textContent = edu.school;
        left.append(title, sub);

        const year = document.createElement("span");
        year.className = "mono-tag";
        year.textContent = edu.year || "";

        li.append(left, year);
        ul.appendChild(li);
      });

      card.append(h3, ul);
      grid.appendChild(card);
    }

    if (credentials.certifications && credentials.certifications.length > 0) {
      const card = document.createElement("article");
      card.className = "credential-card";

      const h3 = document.createElement("h3");
      const dot = document.createElement("span");
      dot.className = "toolbox-dot dot-amber";
      dot.setAttribute("aria-hidden", "true");
      h3.append(dot, document.createTextNode("Certifications"));

      const ul = document.createElement("ul");
      ul.className = "credential-list";
      credentials.certifications.forEach((cert) => {
        const li = document.createElement("li");
        li.className = "credential-item";

        const left = document.createElement("div");
        const title = document.createElement("span");
        title.className = "credential-title";
        title.textContent = cert.name;
        const sub = document.createElement("span");
        sub.className = "credential-sub";
        sub.textContent = cert.issuer;
        left.append(title, sub);

        li.appendChild(left);
        ul.appendChild(li);
      });

      card.append(h3, ul);
      grid.appendChild(card);
    }
  }

  function renderToolbox(groups) {
    const grid = $("toolbox-grid");
    grid.innerHTML = "";

    (groups || []).forEach((group) => {
      const card = document.createElement("article");
      card.className = "toolbox-card reveal";

      const h3 = document.createElement("h3");
      const dot = document.createElement("span");
      dot.className = `toolbox-dot dot-${group.color || "coral"}`;
      dot.setAttribute("aria-hidden", "true");
      h3.append(dot, document.createTextNode(group.group));

      const pills = document.createElement("div");
      pills.className = "skill-pills";
      (group.items || []).forEach((skill) => {
        const span = document.createElement("span");
        span.className = "skill-pill";
        span.textContent = skill;
        pills.appendChild(span);
      });

      card.append(h3, pills);
      grid.appendChild(card);
    });
  }

  function renderContact(data) {
    const { profile, contact } = data;
    $("contact-heading").textContent = contact.heading || "Let's connect!";
    $("contact-subheading").textContent = contact.subheading || "";
    $("contact-email-btn").href = `mailto:${profile.email}`;

    const contactLinks = $("contact-links");
    contactLinks.innerHTML = "";
    (profile.links || []).forEach((link) => {
      contactLinks.appendChild(createSocialPill(link));
    });

    $("footer-year").textContent = String(new Date().getFullYear());
    $("footer-name").textContent = profile.name;
    $("footer-note").textContent = contact.footerNote || "";

    const copyBtn = $("copy-email-btn");
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(profile.email);
        showToast(`Copied ${profile.email} to clipboard!`);
      } catch {
        showToast(`Email: ${profile.email}`);
      }
    });
  }

  function setupGithubSync(data) {
    const btn = $("load-github-btn");
    const list = $("github-live-list");
    const username = data.meta?.githubUsername;
    if (!btn || !list || !username) return;

    const featuredNames = new Set(
      (data.projects || []).map((p) => (p.name || "").toLowerCase())
    );

    btn.addEventListener("click", async () => {
      btn.disabled = true;
      btn.querySelector("span").textContent = "Loading...";

      try {
        const res = await fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?type=public&sort=updated&per_page=15`
        );
        if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
        const repos = await res.json();

        const extra = repos.filter(
          (r) => !r.private && !r.fork && !featuredNames.has(r.name.toLowerCase()) && r.name.toLowerCase() !== username.toLowerCase()
        );

        list.innerHTML = "";
        if (extra.length === 0) {
          const msg = document.createElement("p");
          msg.style.margin = "0";
          msg.style.color = "var(--ink-secondary)";
          msg.textContent = "All your latest non-fork public repos are already showcased above!";
          list.appendChild(msg);
        } else {
          extra.slice(0, 6).forEach((repo) => {
            const card = document.createElement("a");
            card.className = "gh-mini-card";
            card.href = repo.html_url;
            card.target = "_blank";
            card.rel = "noopener noreferrer";

            const title = document.createElement("strong");
            title.textContent = repo.name;

            const desc = document.createElement("span");
            desc.textContent = repo.description || "Public repository on GitHub";

            const meta = document.createElement("div");
            meta.className = "gh-mini-meta";
            const updated = repo.pushed_at ? repo.pushed_at.slice(0, 10) : "";
            meta.textContent = [repo.language, updated ? `Updated ${updated}` : ""]
              .filter(Boolean)
              .join(" • ");

            card.append(title, desc, meta);
            list.appendChild(card);
          });
        }

        list.hidden = false;
        btn.querySelector("span").textContent = "Refresh Repos";
      } catch (err) {
        showToast("Couldn't reach GitHub right now—try again in a moment.");
        btn.querySelector("span").textContent = "Check Latest Repos";
      } finally {
        btn.disabled = false;
      }
    });
  }

  function setupNavigation() {
    const toggle = $("nav-toggle");
    const nav = $("primary-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function setupScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    els.forEach((el) => observer.observe(el));
  }

  async function init() {
    setupNavigation();

    try {
      const [res, activityRes] = await Promise.all([
        fetch("./data.json", { cache: "no-cache" }),
        fetch("./github-activity.json", { cache: "no-cache" }).catch(() => null),
      ]);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      siteData = await res.json();
      const activityData =
        activityRes && activityRes.ok ? await activityRes.json().catch(() => null) : null;

      renderProfile(siteData);
      renderAbout(siteData.about || {});
      renderAccomplishments(siteData.accomplishments || []);
      const publicProjects = (siteData.projects || []).filter((p) => !p.private);
      renderProjectFilters(publicProjects);
      renderProjects(publicProjects);
      renderGithubActivity(activityData);
      renderShowcase(siteData.featuredWork || []);
      renderJourney(siteData.journey || []);
      renderCredentials(siteData.credentials);
      renderToolbox(siteData.toolbox || []);
      renderContact(siteData);
      setupGithubSync(siteData);
      setupScrollReveal();
    } catch (err) {
      console.error("Failed to load data.json:", err);
      const banner = $("error-banner");
      if (banner) banner.hidden = false;
      setupScrollReveal();
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
