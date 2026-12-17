(() => {
  const data = window.SITE_DATA;
  let currentLang = "zh";
  let currentFilter = "all";
  let searchQuery = "";
  let currentBibtex = "";

  const i18n = {
    zh: {
      navAbout: "简介",
      navResearch: "研究方向",
      navPubs: "学术成果",
      navExp: "实习经历",
      navHonors: "教育与荣誉",
      copyEmail: "复制邮箱",
      labelPhone: "电话",
      labelWechat: "微信",
      viewPubs: "浏览代表论文 ↓",
      spotAcmmm: "CCF-A 会议 & 期刊 · MLLM & VLM",
      spotBytedance: "前沿技术领域人才计划 · Online Memory",
      secAbout: "个人简介",
      secResearch: "核心研究方向",
      secPubs: "学术论文（含主图与主表展示）",
      secExp: "研究与实习经历",
      secHonors: "教育背景、荣誉与技术栈",
      filterAll: "全部 (15)",
      filterFeatured: "代表作 · 含主图主表 (11)",
      filterFirst: "第一作者 / 共一 (11)",
      panelEdu: "🎓 教育背景 Education",
      panelSkills: "🛠️ 技术栈 Technical Stack",
      panelHonors: "🏆 荣誉奖项 Honors & Awards",
      serviceTitle: "社会实践与学生工作",
      serviceDesc: "上海交通大学电院青志队外联部成员（前） · 电院星火计划组织部成员（前）",
      copyBibtex: "复制 BibTeX",
      searchPlaceholder: "搜索论文标题、会议或关键词...",
      noMatch: "未找到匹配的论文，请尝试更换筛选条件或关键词。",
      zoomHint: "🔍 点击放大",
      showArtifacts: "展开主图 / 主表",
      hideArtifacts: "收起主图 / 主表",
      copiedEmail: "已复制邮箱：",
      copiedPhone: "已复制电话：",
      copiedWechat: "已复制微信号：",
      copiedBibtex: "已复制 BibTeX 到剪贴板"
    },
    en: {
      navAbout: "About",
      navResearch: "Research",
      navPubs: "Publications",
      navExp: "Experience",
      navHonors: "Education & Honors",
      copyEmail: "Copy Email",
      labelPhone: "Phone",
      labelWechat: "WeChat",
      viewPubs: "Selected Papers ↓",
      spotAcmmm: "CCF-A Conf. & Journal · MLLM & VLM",
      spotBytedance: "Frontier Tech Talent Program · Online Memory",
      secAbout: "Biography",
      secResearch: "Research Pillars",
      secPubs: "Publications (with Main Figures & Tables)",
      secExp: "Research & Industry Experience",
      secHonors: "Education, Honors & Skills",
      filterAll: "All (15)",
      filterFeatured: "Featured · Figure & Table (11)",
      filterFirst: "First / Co-First Author (11)",
      panelEdu: "🎓 Education",
      panelSkills: "🛠️ Technical Stack",
      panelHonors: "🏆 Honors & Awards",
      serviceTitle: "Campus Service & Outreach",
      serviceDesc: "Former External Relations Member, SJTU SEIEE Volunteer Corps · Former Organizer, Spark Program",
      copyBibtex: "Copy BibTeX",
      searchPlaceholder: "Search title, venue, or keyword...",
      noMatch: "No matching publications found. Try another filter or keyword.",
      zoomHint: "🔍 Click to zoom",
      showArtifacts: "Show Figure & Table",
      hideArtifacts: "Hide Figure & Table",
      copiedEmail: "Copied email: ",
      copiedPhone: "Copied phone: ",
      copiedWechat: "Copied WeChat ID: ",
      copiedBibtex: "BibTeX copied to clipboard"
    }
  };

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    setTimeout(() => el.classList.remove("show"), 2200);
  }

  function renderProfile() {
    const p = data.profile;
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.getElementById("hero-status").textContent = currentLang === "zh" ? p.statusBadgeZh : p.statusBadgeEn;
    document.getElementById("hero-name-main").textContent = currentLang === "zh" ? p.nameZh : p.nameEn;
    document.getElementById("hero-name-sub").textContent = currentLang === "zh" ? p.nameEn : p.nameZh;
    document.getElementById("hero-role").textContent = currentLang === "zh" ? p.roleZh : p.roleEn;
    document.getElementById("hero-tagline").textContent = currentLang === "zh" ? p.taglineZh : p.taglineEn;
    document.getElementById("hero-edu-ms").textContent =
      currentLang === "zh" ? "🎓 硕士：2025.09 – 2027.06（预计）" : "🎓 M.S.: 2025.09 – 2027.06 (Expected)";
    document.getElementById("hero-edu-bs").textContent =
      currentLang === "zh" ? "🎓 本科：2021.09 – 2025.06（双学位）" : "🎓 B.S.: 2021.09 – 2025.06 (Dual Degree)";
    document.getElementById("hero-advisor").innerHTML =
      (currentLang === "zh" ? "导师：" : "Advisor: ") +
      `<a href="${p.advisor.url}" target="_blank" rel="noopener">${currentLang === "zh" ? p.advisor.nameZh : p.advisor.nameEn}</a>`;
    document.getElementById("link-scholar").href = p.scholar;
    document.getElementById("val-email").textContent = p.email;
    document.getElementById("val-phone").textContent = p.phone;
    document.getElementById("val-wechat").textContent = p.wechat;

    const bioParagraphs = currentLang === "zh" ? p.bioZh : p.bioEn;
    document.getElementById("about-content").innerHTML = bioParagraphs.map((t) => `<p>${t}</p>`).join("");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (i18n[currentLang][key]) el.textContent = i18n[currentLang][key];
    });
    document.getElementById("pub-search").placeholder = i18n[currentLang].searchPlaceholder;
  }

  function renderMetrics() {
    const container = document.getElementById("metrics-grid");
    container.innerHTML = data.metrics
      .map(
        (m) => `
      <div class="metric-card">
        <div class="metric-val">${m.value}</div>
        <div class="metric-label">${currentLang === "zh" ? m.labelZh : m.labelEn}</div>
        <div class="metric-sub">${currentLang === "zh" ? m.subZh : m.subEn}</div>
      </div>`
      )
      .join("");
  }

  function renderResearchAreas() {
    const container = document.getElementById("research-grid");
    container.innerHTML = data.researchAreas
      .map(
        (r) => `
      <article class="research-card" data-area="${r.id}">
        <span class="en-sub">${currentLang === "zh" ? r.titleEn : r.id.toUpperCase()}</span>
        <h3>${currentLang === "zh" ? r.titleZh : r.titleEn}</h3>
        <p>${currentLang === "zh" ? r.descZh : r.descEn}</p>
        <div class="tag-row">
          ${r.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");

    container.querySelectorAll(".research-card").forEach((card) => {
      card.addEventListener("click", () => {
        const area = card.getAttribute("data-area");
        setFilter(area);
        document.getElementById("publications").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderPublications() {
    const list = document.getElementById("pub-list");
    const q = searchQuery.trim().toLowerCase();

    const filtered = data.publications.filter((pub) => {
      if (currentFilter === "iclr" && pub.venue !== "ICLR 2027") return false;
      if (currentFilter === "featured" && !pub.featured) return false;
      if (currentFilter === "first" && !["First Author", "Co-First Author"].includes(pub.role)) return false;
      if (["agent", "robotics", "driving"].includes(currentFilter) && pub.category !== currentFilter) return false;
      if (q) {
        const hay = `${pub.title} ${pub.venue} ${pub.tldrZh} ${pub.tldrEn} ${pub.highlightZh} ${pub.highlightEn}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      list.innerHTML = `<div class="about-card">${i18n[currentLang].noMatch}</div>`;
      return;
    }

    const renderCard = (pub) => {
      const hasArtifacts = Boolean(pub.mainFigure || pub.mainTable);
      const primaryUrl = pub.links?.paper || pub.links?.arxiv || "#";
      const highlightText = currentLang === "zh" ? pub.highlightZh : pub.highlightEn;
      const tldrText = currentLang === "zh" ? pub.tldrZh : pub.tldrEn;

      const linkBtns = [];
      if (pub.links?.paper) {
        const label = pub.links.paper.startsWith("https://openreview.net/") ? "OpenReview" : "Paper";
        linkBtns.push(`<a class="pub-btn" href="${pub.links.paper}" target="_blank" rel="noopener">📄 ${label} ↗</a>`);
      }
      if (pub.links?.arxiv) {
        linkBtns.push(`<a class="pub-btn" href="${pub.links.arxiv}" target="_blank" rel="noopener">📑 arXiv ↗</a>`);
      }
      if (pub.links?.code) {
        linkBtns.push(`<a class="pub-btn" href="${pub.links.code}" target="_blank" rel="noopener">💻 Code ↗</a>`);
      }
      if (pub.links?.project) {
        linkBtns.push(`<a class="pub-btn" href="${pub.links.project}" target="_blank" rel="noopener">🌐 Project ↗</a>`);
      }
      if (pub.bibtex) {
        linkBtns.push(`<button class="pub-btn btn-bib" data-id="${pub.id}">❝ BibTeX</button>`);
      }
      if (hasArtifacts) {
        linkBtns.push(
          `<button class="pub-btn toggle-artifacts" data-id="${pub.id}">${i18n[currentLang].hideArtifacts}</button>`
        );
      }

      let artifactsHtml = "";
      if (hasArtifacts) {
        const figHtml = pub.mainFigure
          ? `
          <div class="artifact-box">
            <div class="artifact-label">
              <span>MAIN FIGURE</span>
              <span class="zoom-hint" data-zoom-src="${pub.mainFigure.src}" data-zoom-cap="${pub.mainFigure.caption.replace(/"/g, "&quot;")}">${i18n[currentLang].zoomHint}</span>
            </div>
            <div class="figure-wrap" data-zoom-src="${pub.mainFigure.src}" data-zoom-cap="${pub.mainFigure.caption.replace(/"/g, "&quot;")}">
              <img src="${pub.mainFigure.src}" alt="${pub.title} Main Figure" loading="lazy" />
            </div>
            <p class="artifact-caption">${pub.mainFigure.caption}</p>
          </div>`
          : "";

        const tableHtml = pub.mainTable
          ? `
          <div class="artifact-box">
            <div class="artifact-label">
              <span>MAIN TABLE</span>
              <span>Benchmark Results</span>
            </div>
            <div class="table-scroll">
              <table class="academic-table">
                <thead>
                  <tr>${pub.mainTable.headers.map((h) => `<th>${h}</th>`).join("")}</tr>
                </thead>
                <tbody>
                  ${pub.mainTable.rows
                    .map(
                      (row, idx) => `
                    <tr class="${idx === pub.mainTable.highlightRow ? "best-row" : ""}">
                      ${row
                        .map(
                          (cell, cIdx) =>
                            `<td class="${pub.mainTable.highlightLastCol && cIdx === row.length - 1 ? "best-col" : ""}">${cell}</td>`
                        )
                        .join("")}
                    </tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
            <p class="artifact-caption">${pub.mainTable.caption}</p>
          </div>`
          : "";

        artifactsHtml = `<div class="pub-artifacts" id="artifacts-${pub.id}">${figHtml}${tableHtml}</div>`;
      }

      return `
      <article class="pub-card ${pub.featured ? "featured" : ""}">
        <div class="pub-top-row">
          <span class="venue-badge ${pub.venueTier}">${pub.venue}</span>
          <span class="role-badge ${["First Author", "Co-First Author"].includes(pub.role) ? "" : "secondary"}">${pub.role}</span>
          ${highlightText ? `<span class="highlight-chip">${highlightText}</span>` : ""}
        </div>
        <h3 class="pub-title">
          <a href="${primaryUrl}" target="_blank" rel="noopener">${pub.title}</a>
        </h3>
        <div class="pub-authors">${pub.authors}</div>
        <p class="pub-tldr">${tldrText}</p>
        <div class="pub-actions">${linkBtns.join("")}</div>
        ${artifactsHtml}
      </article>`;
    };

    const accepted = filtered.filter((p) => p.venueTier !== "preprint");
    const preprints = filtered.filter((p) => p.venueTier === "preprint");

    let html = "";
    if (accepted.length) {
      if (preprints.length) {
        html += `<div class="pub-group-divider"><span>${currentLang === "zh" ? "已录用 / 已发表 · Accepted & Published" : "Accepted & Published"} (${accepted.length})</span></div>`;
      }
      html += accepted.map(renderCard).join("");
    }
    if (preprints.length) {
      if (accepted.length) {
        html += `<div class="pub-group-divider preprint"><span>${currentLang === "zh" ? "预印本 · Preprints" : "Preprints"} (${preprints.length})</span></div>`;
      }
      html += preprints.map(renderCard).join("");
    }
    list.innerHTML = html;

    // Bind BibTeX buttons
    list.querySelectorAll(".btn-bib").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pub = data.publications.find((p) => p.id === btn.dataset.id);
        if (!pub) return;
        currentBibtex = pub.bibtex;
        document.getElementById("bibtex-title").textContent = `BibTeX · ${pub.venue}`;
        document.getElementById("bibtex-code").textContent = pub.bibtex;
        document.getElementById("bibtex-modal").classList.add("open");
      });
    });

    // Bind toggle artifacts
    list.querySelectorAll(".toggle-artifacts").forEach((btn) => {
      btn.addEventListener("click", () => {
        const box = document.getElementById(`artifacts-${btn.dataset.id}`);
        if (!box) return;
        const isCollapsed = box.classList.toggle("collapsed");
        btn.textContent = isCollapsed ? i18n[currentLang].showArtifacts : i18n[currentLang].hideArtifacts;
      });
    });

    // Bind lightbox zoom
    list.querySelectorAll("[data-zoom-src]").forEach((el) => {
      el.addEventListener("click", () => {
        document.getElementById("lightbox-img").src = el.getAttribute("data-zoom-src");
        document.getElementById("lightbox-caption").textContent = el.getAttribute("data-zoom-cap");
        document.getElementById("lightbox-modal").classList.add("open");
      });
    });
  }

  function renderExperiences() {
    const container = document.getElementById("experience-timeline");
    container.innerHTML = data.experiences
      .map((exp) => {
        const orgMain = currentLang === "zh" ? exp.orgZh : exp.orgEn;
        const orgSub = currentLang === "zh" ? `<span class="exp-org-en">${exp.orgEn}</span>` : "";
        const role = currentLang === "zh" ? exp.roleZh : exp.roleEn;
        const period = currentLang === "zh" ? (exp.periodZh || exp.period) : (exp.periodEn || exp.period);
        const impacts = currentLang === "zh" ? exp.impactZh : exp.impactEn;
        const bullets = currentLang === "zh" ? exp.bulletsZh : exp.bulletsEn;
        return `
      <article class="exp-card">
        <div class="exp-header">
          <div>
            <div class="exp-org">${orgMain}${orgSub}</div>
            <div class="exp-role">${role}</div>
          </div>
          <span class="exp-period">${period}</span>
        </div>
        <div class="exp-impact">
          ${impacts.map((i) => `<span class="impact-pill">${i}</span>`).join("")}
        </div>
        <ul class="exp-bullets">
          ${bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
      </article>`;
      })
      .join("");
  }

  function renderEduHonorsSkills() {
    document.getElementById("education-list").innerHTML = data.education
      .map(
        (e) => `
      <div class="edu-item">
        <div class="edu-school">${currentLang === "zh" ? e.schoolZh : e.schoolEn}</div>
        <div class="edu-degree">${currentLang === "zh" ? e.degreeZh : e.degreeEn}</div>
        <div class="edu-meta">${currentLang === "zh" ? e.periodZh : e.periodEn} · ${currentLang === "zh" ? e.detailZh : e.detailEn}</div>
      </div>`
      )
      .join("");

    document.getElementById("honors-list").innerHTML = data.honors
      .map((h) => {
        const title = currentLang === "zh" ? h.titleZh : h.titleEn;
        const ratio = currentLang === "zh" ? h.ratioZh : h.ratioEn;
        return `
      <div class="honor-item ${h.tier}">
        <div class="honor-main">
          <span class="honor-title">${title}</span>
          ${ratio ? `<span class="honor-ratio ${h.tier}">${ratio}</span>` : ""}
        </div>
        <span class="honor-sub">${h.year}</span>
      </div>`;
      })
      .join("");

    const sk = data.skills;
    document.getElementById("skills-list").innerHTML = `
      <div class="skill-row"><span class="skill-cat">Languages</span>${sk.languages.map((s) => `<span class="tag">${s}</span>`).join("")}</div>
      <div class="skill-row"><span class="skill-cat">AI / Training</span>${sk.frameworks.map((s) => `<span class="tag">${s}</span>`).join("")}</div>
      <div class="skill-row"><span class="skill-cat">Robotics / Ops</span>${sk.robotics.map((s) => `<span class="tag">${s}</span>`).join("")}</div>
    `;
  }

  function setFilter(filterKey) {
    currentFilter = filterKey;
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      const selected = pill.dataset.filter === filterKey;
      pill.classList.toggle("active", selected);
      pill.setAttribute("aria-pressed", String(selected));
    });
    renderPublications();
  }

  // Interactive DAG / Agent Constellation Background
  function initCanvas() {
    const canvas = document.getElementById("dag-canvas");
    const ctx = canvas.getContext("2d");
    let w, h, nodes;
    const mouse = { x: -999, y: -999 };

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const count = Math.min(48, Math.floor((w * h) / 28000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 1.2
      }));
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    resize();

    function tick() {
      ctx.clearRect(0, 0, w, h);
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const nodeColor = isLight ? "rgba(2, 132, 199, 0.55)" : "rgba(56, 189, 248, 0.55)";
      const lineBase = isLight ? "2, 132, 199" : "56, 189, 248";

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 155) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${(1 - dist / 155) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 170) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(129, 140, 248, ${(1 - md / 170) * 0.35})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  function showICLR() {
    searchQuery = "";
    document.getElementById("pub-search").value = "";
    setFilter("iclr");
  }

  document.querySelector(".spot-iclr").addEventListener("click", () => {
    if (location.hash === "#iclr-2027") showICLR();
  });
  window.addEventListener("hashchange", () => {
    if (location.hash === "#iclr-2027") showICLR();
    else if (currentFilter === "iclr") setFilter("all");
  });

  // Event Listeners
  document.getElementById("pub-filters").addEventListener("click", (e) => {
    const pill = e.target.closest(".filter-pill");
    if (!pill) return;
    if (pill.dataset.filter === "iclr") {
      showICLR();
      history.replaceState(null, "", "#iclr-2027");
    } else {
      if (location.hash === "#iclr-2027") history.replaceState(null, "", "#publications");
      setFilter(pill.dataset.filter);
    }
  });

  document.getElementById("pub-search").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderPublications();
  });

  document.getElementById("btn-copy-email").addEventListener("click", () => {
    navigator.clipboard?.writeText(data.profile.email);
    showToast(i18n[currentLang].copiedEmail + data.profile.email);
  });

  document.getElementById("chip-email").addEventListener("click", () => {
    navigator.clipboard?.writeText(data.profile.email);
    showToast(i18n[currentLang].copiedEmail + data.profile.email);
  });

  document.getElementById("chip-phone").addEventListener("click", () => {
    navigator.clipboard?.writeText(data.profile.phone);
    showToast(i18n[currentLang].copiedPhone + data.profile.phone);
  });

  document.getElementById("chip-wechat").addEventListener("click", () => {
    navigator.clipboard?.writeText(data.profile.wechat);
    showToast(i18n[currentLang].copiedWechat + data.profile.wechat);
  });

  document.getElementById("lang-toggle").addEventListener("click", (e) => {
    const heading = document.getElementById("iclr-2027");
    const keepHeading = currentFilter === "iclr" && Math.abs(heading.getBoundingClientRect().top - 88) < 40;
    currentLang = currentLang === "zh" ? "en" : "zh";
    e.target.textContent = currentLang === "zh" ? "EN" : "中";
    renderProfile();
    renderMetrics();
    renderResearchAreas();
    renderPublications();
    renderExperiences();
    renderEduHonorsSkills();
    if (keepHeading) heading.scrollIntoView({ behavior: "instant" });
  });

  // Modal closing
  function closeModals() {
    document.getElementById("bibtex-modal").classList.remove("open");
    document.getElementById("lightbox-modal").classList.remove("open");
  }

  document.getElementById("bibtex-close").addEventListener("click", closeModals);
  document.getElementById("lightbox-close").addEventListener("click", closeModals);
  document.querySelectorAll(".modal-backdrop").forEach((b) => b.addEventListener("click", closeModals));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModals();
  });

  document.getElementById("bibtex-copy").addEventListener("click", () => {
    navigator.clipboard?.writeText(currentBibtex);
    showToast(i18n[currentLang].copiedBibtex);
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const html = document.documentElement;
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    document.getElementById("theme-icon-sun").style.display = next === "light" ? "block" : "none";
    document.getElementById("theme-icon-moon").style.display = next === "dark" ? "block" : "none";
  });

  // Init
  if (location.hash === "#iclr-2027") currentFilter = "iclr";
  renderProfile();
  renderMetrics();
  renderResearchAreas();
  setFilter(currentFilter);
  renderExperiences();
  renderEduHonorsSkills();
  initCanvas();
})();
