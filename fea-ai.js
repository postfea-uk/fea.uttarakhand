// fea-ai.js — FEA Uttarakhand Official Assistant (Single-ID Unified Member Engine + Text Size Button + Related Site Info + Pure English)
(function () {
  if (window.__FEA_AI_INITIALIZED__) return;
  window.__FEA_AI_INITIALIZED__ = true;

  const LOGO_SRC = "1000021500-modified.png";
  const LOGO_FALLBACK = "1000021500-modified.jpg";

  const STORAGE_CHAT = "fea_ai_session_chat_v5";
  const STORAGE_OPEN = "fea_ai_session_open_v5";
  const STORAGE_TOPIC = "fea_ai_session_topic_v5";
  const STORAGE_FONT = "fea_ai_font_scale_v5";

  const FIREBASE_CONFIG = {
    apiKey: "AIzaSyC7iCcElQL-XNuaGh6DRWVhc3phR-BYpV4",
    authDomain: "fea-voting2026.firebaseapp.com",
    databaseURL: "https://fea-voting2026-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "fea-voting2026",
    storageBucket: "fea-voting2026.firebasestorage.app",
    messagingSenderId: "509840519426",
    appId: "1:509840519426:web:1295c7f5f61f7afa61121b"
  };

  let liveNotices = [];
  let liveEvents = [];
  let liveCustomCerts = [];
  let liveVerifiedMap = {};

  try {
    const cachedN = JSON.parse(localStorage.getItem("fea_2026_custom_notices_v1") || "[]");
    if (Array.isArray(cachedN)) liveNotices = cachedN.filter(v => v && !v.deleted && v.title);
  } catch (e) {}

  try {
    const cachedE = JSON.parse(localStorage.getItem("fea_2026_custom_events_v1") || "[]");
    if (Array.isArray(cachedE)) liveEvents = cachedE.filter(v => v && !v.deleted && v.title);
  } catch (e) {}

  try {
    const cachedC = JSON.parse(localStorage.getItem("fea_2026_custom_certs_v1") || "[]");
    if (Array.isArray(cachedC)) liveCustomCerts = cachedC.filter(v => v && !v.deleted && v.title);
  } catch (e) {}

  try {
    const cachedV = JSON.parse(localStorage.getItem("fea_2026_verified_members_local") || "{}");
    if (cachedV && typeof cachedV === "object") liveVerifiedMap = cachedV;
  } catch (e) {}

  async function syncLiveSiteDatabase() {
    try {
      const { initializeApp, getApps, getApp } = await import("https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js");
      const { getDatabase, ref, onValue } = await import("https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js");
      const app = getApps().length ? getApp() : initializeApp(FIREBASE_CONFIG);
      const db = getDatabase(app);

      onValue(ref(db, "fea_2026_notices"), (snap) => {
        const raw = snap.val() || {};
        liveNotices = Object.entries(raw)
          .filter(([, v]) => v && !v.deleted && v.title)
          .map(([k, v]) => ({ ...v, id: k }))
          .sort((a, b) => Number(b.timestamp || 0) - Number(a.timestamp || 0));
      });

      onValue(ref(db, "fea_2026_events"), (snap) => {
        const raw = snap.val() || {};
        liveEvents = Object.entries(raw)
          .filter(([, v]) => v && !v.deleted && v.title)
          .map(([k, v]) => ({ ...v, id: k }))
          .sort((a, b) => Number(b.ts || 0) - Number(a.ts || 0));
      });

      onValue(ref(db, "fea_2026_certifications"), (snap) => {
        const raw = snap.val() || {};
        liveCustomCerts = Object.entries(raw)
          .filter(([, v]) => v && !v.deleted && v.title)
          .map(([k, v]) => ({ ...v, id: k }))
          .sort((a, b) => Number(b.ts || 0) - Number(a.ts || 0));
      });

      onValue(ref(db, "fea_2026_verified_members"), (snap) => {
        liveVerifiedMap = snap.val() || {};
      });
    } catch (e) {}
  }

  const EXECUTIVE_COUNCIL = [
    { name: "Shivani Joshi", councilRole: "Chairperson (Executive Council)", id: "FEA-GD5786", desc: "Leading Executive Council sessions, strategic alignment, and overarching council decisions for FEA Uttarakhand." },
    { name: "Sarvesh Kushwaha", councilRole: "Vice Chairperson (Executive Council)", id: "FEA-ED2322", desc: "Supporting Executive Council leadership, council initiatives, and cross-wing coordination across FEA Uttarakhand." },
    { name: "Narendra Negi", councilRole: "Director of Founding & Policy", id: "FEA-CC2951", desc: "Advising on foundational association principles, long-term policy direction, and institutional representation." },
    { name: "Ronish", councilRole: "Director of Operations", id: "FEA-CC6234", desc: "Overseeing day-to-day operational execution, workflows, and council coordination across FEA Uttarakhand." },
    { name: "Sunita Dandriyal", councilRole: "Director of Council Coordination", id: "FEA-VX6577", desc: "Coordinating inter-council initiatives, review cycles, and structured execution across FEA Uttarakhand." },
    { name: "Mallika Arora", councilRole: "Director of Member Standards", id: "FEA-SD2250", desc: "Guiding member quality benchmarks, professional conduct, and council standards across FEA Uttarakhand." },
    { name: "Sneha Rana", councilRole: "Director of Outreach & Programs", id: "FEA-GD3190", desc: "Leading outreach programs, community initiatives, and council-backed engagements across FEA Uttarakhand." },
    { name: "Sumit", councilRole: "Director of Governance & FEA Office", id: "FEA-CC2681", desc: "Managing official records, formal council directives, documentation, and administrative governance." },
    { name: "Hemchand Pandey", councilRole: "Director of Regional Chapters", id: "FEA-CC9385", desc: "Connecting regional chapters and member networks across districts under the Executive Council." },
    { name: "Priya Rawat", councilRole: "Director of Legal & Rights Governance", id: "FEA-CC9042", desc: "Overseeing legal compliance, member rights, agreements, and governance policies for FEA Uttarakhand." },
    { name: "Rohit Chauhan", councilRole: "Director of Registry & Member Affairs", id: "FEA-CC8226", desc: "Managing official member registry records, verification audits, and member affairs." },
    { name: "Vivek Singh", councilRole: "Director of Events & Gala Operations", id: "FEA-CC4931", desc: "Overseeing council events, annual galas, gatherings, and event operations." },
    { name: "Neha Karki", councilRole: "Director of Public Relations & Partnerships", id: "FEA-CC1041", desc: "Handling public relations, external communications, and institutional partnerships for FEA Uttarakhand." }
  ];

  const SITE_WINGS = [
    { keys: ["executive council", "council", "board"], code: "Executive Council", name: "Executive Council (13 Members)", head: "Chairperson Shivani Joshi & Vice Chairperson Sarvesh Kushwaha", link: "board.html" },
    { keys: ["core committee", "fea-cc"], code: "FEA-CC", name: "Core Committee (9 Posts)", head: "President Narendra Negi & Vice President Ronish", link: "index.html#committee" },
    { keys: ["editorial directorate", "editorial wing", "video editing", "fea-ed"], code: "FEA-ED", name: "Editorial Directorate (20 Posts)", head: "Executive Director Sarvesh Kushwaha", link: "index.html#video-editing" },
    { keys: ["creative directorate", "creative wing", "graphic design", "fea-gd"], code: "FEA-GD", name: "Creative Directorate (17 Posts)", head: "Creative Director Shivani Joshi", link: "index.html#graphic-design" },
    { keys: ["audio", "sound", "fea-sd"], code: "FEA-SD", name: "Audio & Sound Directorate (9 Posts)", head: "Director of Audio & Sound Mallika Arora", link: "index.html#audio-sound" },
    { keys: ["cinematics", "pre-viz", "fea-cn"], code: "FEA-CN", name: "Cinematics Directorate (12 Posts)", head: "Cinematics Lead Sarthak", link: "index.html#cinematics-dir" },
    { keys: ["vfx", "matchmove", "compositing", "fea-vx"], code: "FEA-VX", name: "VFX Directorate (12 Posts)", head: "VFX Director Sunita Dandriyal", link: "index.html#vfx-dir" },
    { keys: ["cgi", "3d", "houdini", "fea-cg"], code: "FEA-CG", name: "CGI Directorate (12 Posts)", head: "CGI Lead Arjun Bisht", link: "index.html#cgi-dir" },
    { keys: ["motion", "kinetic", "animator", "fea-mt"], code: "FEA-MT", name: "Motion Directorate (12 Posts)", head: "Motion Lead Prashant", link: "index.html#motion-dir" },
    { keys: ["gfx", "hud", "broadcast gfx", "fea-fx"], code: "FEA-FX", name: "GFX Directorate (12 Posts)", head: "GFX Lead Aryan", link: "index.html#gfx-dir" },
    { keys: ["editing craft", "finishing", "fea-ec"], code: "FEA-EC", name: "Editing Craft & Finishing Directorate (10 Posts)", head: "Director Devansh Bhatt", link: "index.html#editing-craft" },
    { keys: ["graphic craft", "visual identity", "fea-gc"], code: "FEA-GC", name: "Graphic Craft & Visual Identity Directorate (10 Posts)", head: "Director Ritika Nautiyal", link: "index.html#graphic-craft" }
  ];

  // Canonical Single-ID mapping per member (every person holds ONE single ID across all roles/directorates)
  const CANONICAL_SINGLE_ID = {
    "Sarvesh Kushwaha": "FEA-ED2322",
    "Shivani Joshi": "FEA-GD5786",
    "Mallika Arora": "FEA-SD2250",
    "Sunita Dandriyal": "FEA-VX6577",
    "Narendra Negi": "FEA-CC2951",
    "Ronish": "FEA-CC6234",
    "Sumit": "FEA-CC2681",
    "Hemchand Pandey": "FEA-CC9385",
    "Priya Rawat": "FEA-CC9042",
    "Rohit Chauhan": "FEA-CC8226",
    "Vivek Singh": "FEA-CC4931",
    "Neha Karki": "FEA-CC1041"
  };

  function getSiteRegistry() {
    return Array.isArray(window.FEA_MEMBER_REGISTRY) ? window.FEA_MEMBER_REGISTRY : [];
  }

  function getCanonicalIdForPerson(personName, fallbackId = "") {
    if (personName && CANONICAL_SINGLE_ID[personName]) {
      return CANONICAL_SINGLE_ID[personName];
    }
    const reg = getSiteRegistry();
    const match = reg.find(m => m.name === personName);
    return (match && match.id) || fallbackId || "";
  }

  function getAllEntriesForPerson(personName) {
    const reg = getSiteRegistry().filter(m => m.name === personName);
    const council = EXECUTIVE_COUNCIL.filter(c => c.name === personName);
    const singleId = getCanonicalIdForPerson(personName, (reg[0] && reg[0].id) || (council[0] && council[0].id) || "");
    const roles = [];
    const directorates = [];
    let exp = "";

    reg.forEach(r => {
      if (r.role && !roles.includes(r.role)) roles.push(r.role);
      if (r.directorate && !directorates.includes(r.directorate)) directorates.push(r.directorate);
      if (!exp && r.exp) exp = r.exp;
    });
    council.forEach(c => {
      if (c.councilRole && !roles.includes(c.councilRole)) roles.push(c.councilRole);
      if (!directorates.includes("Executive Council")) directorates.push("Executive Council");
    });

    return {
      name: personName,
      singleId,
      roles,
      directorates,
      exp
    };
  }

  function isIdVerifiedOnSite(idStr) {
    if (!idStr) return true;
    if (liveVerifiedMap[idStr] && liveVerifiedMap[idStr].verifiedFor2027 === false) return false;
    return true;
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatReplyHTML(raw) {
    return esc(raw)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
      .replace(/\n/g, "<br>");
  }

  function setTopicMemory(topic) {
    try { sessionStorage.setItem(STORAGE_TOPIC, topic); } catch (e) {}
  }

  function getTopicMemory() {
    try { return sessionStorage.getItem(STORAGE_TOPIC) || ""; } catch (e) { return ""; }
  }

  function buildRelatedSiteInfo(personName, extraTerms = "") {
    const related = [];
    const nameLow = (personName || "").toLowerCase();
    const extraLow = (extraTerms || "").toLowerCase();

    const matchedNotices = liveNotices.filter(n =>
      `${n.title || ""} ${n.body || ""} ${n.postedBy || ""} ${n.designation || ""}`.toLowerCase().includes(nameLow) ||
      (extraLow && `${n.title || ""} ${n.body || ""}`.toLowerCase().includes(extraLow))
    );
    if (matchedNotices.length > 0) {
      related.push(`• **Related Notice:** ${matchedNotices[0].title} (${matchedNotices[0].date || "Official"}) — [Notices](notices.html)`);
    }

    const matchedEvents = liveEvents.filter(ev =>
      `${ev.title || ""} ${ev.desc || ""} ${ev.lead || ""}`.toLowerCase().includes(nameLow) ||
      (extraLow && `${ev.title || ""} ${ev.desc || ""}`.toLowerCase().includes(extraLow))
    );
    if (matchedEvents.length > 0) {
    }

    const matchedCerts = liveCustomCerts.filter(c =>
      `${c.title || ""} ${c.lead || ""} ${c.conferredTo || ""} ${c.division || ""}`.toLowerCase().includes(nameLow)
    );
    if (matchedCerts.length > 0) {
      related.push(`• **Related Certificate:** ${matchedCerts[0].title} (\`${matchedCerts[0].refNo || ""}\`) — [Certifications](certifications.html)`);
    }

    if (related.length === 0) {
      related.push(`• **Related Portals:** [Verify](verify.html) • [Notices](notices.html) • [Certifications](certifications.html) • [Rules & Charter](charter.html)`);
    }
    return related.join("\n");
  }

  function formatSinglePersonUnified(personName, focusLabel = "") {
    const info = getAllEntriesForPerson(personName);
    const councilEntry = EXECUTIVE_COUNCIL.find(c => c.name === personName);
    const lines = [];

    if (focusLabel) {
      lines.push(`📌 **${focusLabel}**`);
    } else {
      lines.push(`👤 **${info.name} — Unified Single-ID Profile**`);
    }

    lines.push(`• **Name:** ${info.name}`);
    lines.push(`• **Single Member ID:** \`${info.singleId}\` (One unified ID across all roles & directorates)`);
    if (info.roles.length > 0) {
      lines.push(`• **Role(s) / Post(s):** ${info.roles.join(" • ")}`);
    }
    if (info.directorates.length > 0) {
      lines.push(`• **Directorate(s) / Wing(s):** ${info.directorates.join(" • ")}`);
    }
    if (councilEntry) {
      lines.push(`• **Council Mandate:** ${councilEntry.desc}`);
    }
    if (info.exp) {
      lines.push(`• **Experience:** ${info.exp}`);
    }
    lines.push(`• **Status:** ${isIdVerifiedOnSite(info.singleId) ? "Verified Upto 2027" : "Registry Listed"}`);
    lines.push(buildRelatedSiteInfo(info.name, focusLabel));
    lines.push(`• **Direct Links:** [Verify](verify.html?id=${encodeURIComponent(info.singleId)}) • [Executive Council](board.html) • [Home Directory](index.html)`);

    return lines.join("\n");
  }

  function resolveSiteOnlyAnswer(userQuery) {
    const qRaw = String(userQuery || "").trim();
    const q = qRaw.toLowerCase().replace(/[?.,!]+$/g, "").trim();

    if (!q) {
      return "Hello User!, How can I help you? Please enter a keyword such as `Chairperson`, `Vice Chairperson`, `President`, `FEA-ED2322`, `Address`, `Notices`, `Events`, `Gala`, or `Charter`.";
    }

    if (/(password|passcode|login\s*id|secret|api\s*key|firebase|token|database\s*rule|hack|bypass)/i.test(q)) {
      return "🔒 **Privacy Notice:** Admin login credentials and system keys are not accessible.";
    }

    if (/^(more|details|link|open|where|how)$/i.test(q)) {
      const last = getTopicMemory();
      if (last) {
        return `Continuing on **${last}**: Open the matching page tab on the navigation bar to view full records.`;
      }
    }

    const reg = getSiteRegistry();

    // 1. Member ID Lookup -> resolves to that person's single canonical ID & full related site info
    const idMatch = qRaw.toUpperCase().match(/FEA-(CC|ED|GD|SD|VX|CN|CG|MT|FX|EC|GC)\d{4}/);
    if (idMatch) {
      const queriedId = idMatch[0];
      const found = reg.find(m => m.id.toUpperCase() === queriedId);
      const council = EXECUTIVE_COUNCIL.find(c => c.id.toUpperCase() === queriedId);
      const personName = (found && found.name) || (council && council.name);
      if (personName) {
        const canonicalId = getCanonicalIdForPerson(personName, queriedId);
        setTopicMemory(canonicalId);
        return formatSinglePersonUnified(personName, `Member ID Lookup (\`${queriedId}\` → Unified ID \`${canonicalId}\`)`);
      }
      return `❌ **Not Found on Site:** No member with ID \`${queriedId}\` exists in the current registry.\n• **Related Portal:** [Verify](verify.html)`;
    }

    // 2. Member Name Lookup -> single unified ID + all directorates/roles + related notices/events/certs
    if (reg.length > 0) {
      const nameMatches = reg.filter(m => m.name && m.name.length >= 4 && (q === m.name.toLowerCase() || q.includes(m.name.toLowerCase())));
      if (nameMatches.length > 0) {
        const personName = nameMatches[0].name;
        setTopicMemory(personName);
        return formatSinglePersonUnified(personName);
      }
    }

    // 3. Greeting
    if (/^(hi|hello|hey|hii|helo|good\s*(morning|afternoon|evening))$/i.test(q)) {
      return "Hello User!, How can I help you?";
    }

    // 4. Surgical Role Keywords (Vice Chairperson before Chairperson, Vice President before President)
    if (/^(vice\s*chairperson|vice\s*chair|vice)$/i.test(q) || /\bvice\s*chair(person)?\b/i.test(q)) {
      const vc = EXECUTIVE_COUNCIL.find(c => c.councilRole.toLowerCase().startsWith("vice chairperson"));
      if (vc) {
        setTopicMemory(vc.councilRole);
        return formatSinglePersonUnified(vc.name, vc.councilRole);
      }
    }
    if (/^(chairperson|chair|chairman)$/i.test(q) || /\bchair(person|man)?\b/i.test(q)) {
      const ch = EXECUTIVE_COUNCIL.find(c => c.councilRole.toLowerCase().startsWith("chairperson"));
      if (ch) {
        setTopicMemory(ch.councilRole);
        return formatSinglePersonUnified(ch.name, ch.councilRole);
      }
    }
    if (/^(vice\s*president|vp)$/i.test(q) || /\bvice\s*president\b/i.test(q)) {
      const vp = reg.find(m => m.role.toLowerCase() === "vice president");
      if (vp) {
        setTopicMemory("Vice President");
        return formatSinglePersonUnified(vp.name, "Vice President");
      }
    }
    if (/^president$/i.test(q) || /\bpresident\b/i.test(q)) {
      const pr = reg.find(m => m.role.toLowerCase() === "president");
      if (pr) {
        setTopicMemory("President");
        return formatSinglePersonUnified(pr.name, "President");
      }
    }
    if (/\bgeneral\s*secretary\b/i.test(q)) {
      const gs = reg.find(m => m.role.toLowerCase() === "general secretary");
      if (gs) {
        setTopicMemory("General Secretary");
        return formatSinglePersonUnified(gs.name, "General Secretary");
      }
    }
    if (/\bjoint\s*secretary\b/i.test(q)) {
      const js = reg.find(m => m.role.toLowerCase() === "joint secretary");
      if (js) {
        setTopicMemory("Joint Secretary");
        return formatSinglePersonUnified(js.name, "Joint Secretary");
      }
    }
    if (/^secretary$/i.test(q) || /\bsecretary\b/i.test(q)) {
      const sec = reg.find(m => m.role.toLowerCase() === "secretary");
      if (sec) {
        setTopicMemory("Secretary");
        return formatSinglePersonUnified(sec.name, "Secretary");
      }
    }
    if (/\bexecutive\s*director\b/i.test(q)) {
      const ed = reg.find(m => m.role.toLowerCase() === "executive director");
      if (ed) {
        setTopicMemory("Executive Director");
        return formatSinglePersonUnified(ed.name, "Executive Director");
      }
    }
    if (/\bcreative\s*director\b/i.test(q)) {
      const cd = reg.find(m => m.role.toLowerCase() === "creative director");
      if (cd) {
        setTopicMemory("Creative Director");
        return formatSinglePersonUnified(cd.name, "Creative Director");
      }
    }

    // 5. Dynamic Specific Role/Post Match
    const councilRoleHits = EXECUTIVE_COUNCIL.filter(c => c.councilRole.toLowerCase().includes(q));
    if (councilRoleHits.length === 1) {
      setTopicMemory(councilRoleHits[0].councilRole);
      return formatSinglePersonUnified(councilRoleHits[0].name, councilRoleHits[0].councilRole);
    }
    if (councilRoleHits.length > 1) {
      setTopicMemory(qRaw);
      return councilRoleHits.map(c => `• **${c.councilRole}:** ${c.name} (Single ID: \`${getCanonicalIdForPerson(c.name, c.id)}\`)`).join("\n") +
        `\n` + buildRelatedSiteInfo(councilRoleHits[0].name, qRaw) +
        `\n• **Portal:** [Executive Council](board.html)`;
    }

    const regRoleHits = reg.filter(m => m.role.toLowerCase().includes(q));
    if (regRoleHits.length === 1) {
      setTopicMemory(regRoleHits[0].role);
      return formatSinglePersonUnified(regRoleHits[0].name, regRoleHits[0].role);
    }
    if (regRoleHits.length > 1 && regRoleHits.length <= 6) {
      setTopicMemory(qRaw);
      return regRoleHits.map(r => `• **${r.role}:** ${r.name} (Single ID: \`${getCanonicalIdForPerson(r.name, r.id)}\` • ${r.directorate})`).join("\n") +
        `\n` + buildRelatedSiteInfo(regRoleHits[0].name, qRaw);
    }

    // 6. Full Executive Council list ONLY when explicitly asked
    if (/^(executive\s*council|council|board|council\s*members)$/i.test(q) || /\bexecutive\s*council\b/i.test(q)) {
      setTopicMemory("Executive Council");
      const list = EXECUTIVE_COUNCIL.map(c => `• **${c.councilRole}:** ${c.name} (\`${getCanonicalIdForPerson(c.name, c.id)}\`)`).join("\n");
      return `🏛️ **Executive Council (13 Members)**\n${list}\n• **Related Portals:** [Executive Council](board.html) • [Notices](notices.html) • [Rules & Charter](charter.html)`;
    }

    // 7. Specific Single Wing Lookup
    const matchedWing = SITE_WINGS.find(w => w.keys.some(k => q === k || q.includes(k)));
    if (matchedWing && !/^(wings|7\s*wings|directorates|all\s*wings)$/i.test(q)) {
      setTopicMemory(matchedWing.name);
      return [
        `🎬 **${matchedWing.name}**`,
        `• **Code:** \`${matchedWing.code}\``,
        `• **Leadership:** ${matchedWing.head}`,
        `• **Related Portals:** [Open Wing](${matchedWing.link}) • [Notices](notices.html) • [Certifications](certifications.html) • [Rules & Charter](charter.html)`
      ].join("\n");
    }

    if (/^(wings|7\s*wings|directorates|all\s*wings|7\s*wings\s*\+\s*1\s*council)$/i.test(q)) {
      setTopicMemory("7 Wings + 1 Council");
      return SITE_WINGS.map(w => `• **${w.name}** — ${w.head}`).join("\n") +
        `\n• **Related Portals:** [Executive Council](board.html) • [Certifications](certifications.html) • [Rules & Charter](charter.html)`;
    }

    // 8. Specific Micro-Keywords with related site details
    if (/^(address|location|office|dehradun|pin|pincode)$/i.test(q)) {
      setTopicMemory("Office Address");
      return "📍 **Official Address:** Sahastradhara Road, Dehradun, Uttarakhand – 248013\n• **Related Info:** Official Email: `fea.uttarakhand@gmail.com` • Estd. 2021 • [Gala Pass](gala.html) • [Rules & Charter](charter.html)";
    }
    if (/^(email|mail|contact|gmail)$/i.test(q)) {
      setTopicMemory("Official Email");
      return "✉️ **Official Email:** fea.uttarakhand@gmail.com\n• **Related Info:** Sahastradhara Road, Dehradun, Uttarakhand – 248013 • [Verify](verify.html) • [Notices](notices.html)";
    }
    if (/^(established|estd|founded|year)$/i.test(q)) {
      setTopicMemory("Established");
      return "🏛️ **Established:** 2021 (Dehradun, Uttarakhand) • 15,000+ registered members across all 13 districts.\n• **Related Portals:** [Rules & Charter](charter.html) • [Certifications](certifications.html) • [Executive Council](board.html)";
    }
    if (/(5th\s*jan|january|2027\s*directorate|expansion)/i.test(q)) {
      setTopicMemory("2027 Directorate Expansion");
      return "📢 **2027 Directorate Expansion:** New Directorates for 2027 will be announced on **5th January 2027**.\n• **Related Portals:** [Notices](notices.html) • [Executive Council](board.html)";
    }
    if (/(170\s*gb|resource\s*library|archive)/i.test(q)) {
      setTopicMemory("170 GB Resource Library");
      return "💾 **170 GB Resource Library:** Contributed by **Sarvesh Kushwaha** (Single ID: `FEA-ED2322` • editing assets, LUTs, VFX packs, SFX libraries, and production workflows) alongside scaling FEA from 600 (2024) to 15,000+ members (Sep 2026).\n• **Related Portals:** [Certifications](certifications.html) • [Home Directory](index.html#video-editing)";
    }
    if (/(dress\s*code)/i.test(q)) {
      setTopicMemory("Gala Dress Code");
      return "👔 **Gala Dress Code:** Formal / Traditional / Black & Gold (5th Annual FEA Creative Awards Gala, 10 Dec 2026 • 04:30 PM IST • Dehradun).\n• **Related Portals:** [Gala VIP Pass](gala.html)";
    }

    // 9. Notices
    if (/^(notice|notices|circular|circulars|announcement|mandatory|urgent)$/i.test(q) || /\bnotice(s)?\b/i.test(q)) {
      setTopicMemory("Official Notices");
      if (liveNotices.length > 0) {
        const items = liveNotices.slice(0, 5).map((n, idx) =>
          `${idx + 1}. **[${n.badge || "Circular"}] ${n.title}** (${n.date || "Current"})`
        ).join("\n");
        return `📋 **Live Official Notices (${liveNotices.length} Total)**\n${items}\n• **Related Portals:** [Notices](notices.html) • [Executive Council](board.html)`;
      }
      return "📋 **Official Notices:** New Directorates for 2027 will be announced on **5th January 2027**.\n• **Related Portals:** [Notices](notices.html)";
    }

    // 10. Gala Pass vs Events
    if (/(gala|vip|pass|invitation)/i.test(q)) {
      setTopicMemory("Gala VIP Pass");
      return [
        `🎟️ **5th Annual FEA Creative Awards Gala 2026**`,
        `• **Date & Time:** Thursday, 10 December 2026 • 04:30 PM IST Onwards`,
        `• **Venue:** Sahastradhara Road, Dehradun, Uttarakhand – 248013`,
        `• **Dress Code:** Formal / Traditional / Black & Gold`,
        `• **Related Portals:** [Gala Portal](gala.html) • [Verify](verify.html)`
      ].join("\n");
    }
    if (/(event|events|showreel|workshop|schedule)/i.test(q)) {
      setTopicMemory("Events");
      if (liveEvents.length > 0) {
        const items = liveEvents.slice(0, 5).map((ev, idx) =>
          `${idx + 1}. **${ev.title}** (${ev.date || ""} • ${(ev.phase || "Upcoming").toUpperCase()})`
        ).join("\n");
        return `📅 **Live Events Schedule**\n${items}\n• **Related Portals:** [Notices](notices.html) • [Gala Portal](gala.html)`;
      }
      return "📅 **Events:** Live Ongoing, Closed, and Upcoming events are listed on [Notices](notices.html).\n• **Related Portals:** [Notices](notices.html)";
    }

    // 11. Certifications
    if (/(certif|accreditation|citation)/i.test(q)) {
      setTopicMemory("Certifications");
      const total = 750 + liveCustomCerts.length;
      return `🏅 **Certifications & Accreditations (${total} Records):** Covers Governance & Guild (150), Editorial & Post (170), Creative & Design (130), Audio & Sound (100), VFX, CGI & Motion (100), Editing Craft & Finishing (50), and Graphic Craft & Visual Identity (50).\n• **Related Portals:** [Certifications](certifications.html) • [Verify](verify.html)`;
    }

    // 12. Voting 2026
    if (/(vot|result|winner|ballot|35|title)/i.test(q)) {
      setTopicMemory("Voting 2026");
      return "🗳️ **FEA Titles 2026 Results:** Certified standings across **35 categories** (19 Editorial + 16 Creative).\n• **Related Portals:** [Voting 2026](voting.html) • [Gala Portal](gala.html)";
    }

    // 13. Verify
    if (/(verify|verification|id\s*card|member\s*id|registry)/i.test(q)) {
      setTopicMemory("Verify");
      return "🪪 **Member ID Verification:** Every member holds a **single unified Member ID** (`Verified Upto 2027`) even across multiple roles or directorates.\n• **Related Portals:** [Verify](verify.html) • [Gala VIP Pass](gala.html) • [Home Directory](index.html)";
    }

    // 14. Charter / Rules
    if (/(charter|rule|conduct|credit|eligibility|authority)/i.test(q)) {
      setTopicMemory("Rules & Charter");
      return "📜 **Rules & Charter:** Covers Article 01 (Code of Conduct), Article 02 (Membership Eligibility & Single-ID Rule), Article 03 (Credit Guidelines), Article 04 (7 Wings + 1 Council Structure), and Article 05 (4-Tier Authority Matrix).\n• **Related Portals:** [Rules & Charter](charter.html) • [Executive Council](board.html)";
    }

    // 15. Search inside live Notices & Events titles/bodies for exact keyword
    const matchingNotice = liveNotices.find(n =>
      `${n.title} ${n.body} ${n.postedBy} ${n.adminType}`.toLowerCase().includes(q)
    );
    if (matchingNotice) {
      setTopicMemory("Notice Match");
      return `📋 **Matching Notice:** **${matchingNotice.title}** (${matchingNotice.badge || "Circular"} • ${matchingNotice.date || ""})\n${String(matchingNotice.body || "").slice(0, 220)}...\n• **Related Portals:** [Notices](notices.html)`;
    }

    const matchingEvent = liveEvents.find(ev =>
      `${ev.title} ${ev.desc} ${ev.venue}`.toLowerCase().includes(q)
    );
    if (matchingEvent) {
      setTopicMemory("Event Match");
      return `📅 **Matching Event:** **${matchingEvent.title}** (${matchingEvent.date || ""} • ${(matchingEvent.phase || "").toUpperCase()}) — ${matchingEvent.venue || "Dehradun"}\n• **Related Portals:** [Notices](notices.html)`;
    }

    return `No direct match found on this site for **"${qRaw}"**. Please enter a specific keyword such as \`Chairperson\`, \`Vice Chairperson\`, \`President\`, \`FEA-ED2322\`, \`Address\`, \`Notices\`, \`Events\`, \`Gala\`, or \`Charter\`.`;
  }

  function injectWhiteCardStyles() {
    if (document.getElementById("fea-ai-white-styles")) return;
    const style = document.createElement("style");
    style.id = "fea-ai-white-styles";
    style.textContent = `
      #fea-ai-launcher {
        position: fixed;
        right: 22px;
        bottom: 82px;
        z-index: 1850;
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 8px;
        border-radius: 999px;
        background: linear-gradient(135deg, #ffffff 0%, #fefcf5 100%);
        border: 2px solid #c59b27;
        color: #0f172a;
        cursor: pointer;
        box-shadow: 0 14px 34px rgba(0, 0, 0, 0.45), 0 0 18px rgba(212, 175, 55, 0.25);
        transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.24s ease, bottom 0.14s ease;
        user-select: none;
      }
      #fea-ai-launcher:hover {
        transform: translateY(-3px) scale(1.02);
        box-shadow: 0 18px 40px rgba(0, 0, 0, 0.58), 0 0 26px rgba(212, 175, 55, 0.4);
      }
      .fea-ai-launcher-avatar {
        position: relative;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: 1.5px solid #0d3b4c;
        background: #092631;
        flex-shrink: 0;
      }
      .fea-ai-launcher-avatar img {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        object-fit: cover;
        display: block;
      }
      .fea-ai-online-dot {
        position: absolute;
        right: -1px;
        bottom: -1px;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #16a34a;
        border: 2px solid #ffffff;
        box-shadow: 0 0 6px #16a34a;
      }
      .fea-ai-launcher-text {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        line-height: 1.15;
      }
      .fea-ai-launcher-title {
        font-family: 'Cinzel', Georgia, serif;
        font-size: 0.8rem;
        font-weight: 800;
        letter-spacing: 0.8px;
        color: #0d3b4c;
      }
      .fea-ai-launcher-sub {
        font-size: 0.62rem;
        font-weight: 700;
        color: #8a6510;
        letter-spacing: 0.3px;
      }

      #fea-ai-window {
        --fea-ai-font-scale: 1;
        position: fixed;
        right: 22px;
        bottom: 82px;
        width: 430px;
        height: 550px;
        min-width: 320px;
        min-height: 360px;
        max-width: calc(100vw - 28px);
        max-height: calc(100vh - 96px);
        z-index: 2400;
        display: none;
        flex-direction: column;
        border-radius: 18px;
        overflow: hidden;
        background: #ffffff;
        border: 2px solid #c59b27;
        border-top: 5px solid #0d3b4c;
        box-shadow: 0 26px 70px rgba(0, 0, 0, 0.65), 0 0 28px rgba(212, 175, 55, 0.22);
        font-family: 'Inter', sans-serif;
        color: #0f172a;
      }
      #fea-ai-window.open {
        display: flex;
        animation: feaAiWhitePop 0.24s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #fea-ai-window.expanded {
        width: min(760px, calc(100vw - 32px)) !important;
        height: min(760px, calc(100vh - 84px)) !important;
      }
      @keyframes feaAiWhitePop {
        from { opacity: 0; transform: translateY(16px) scale(0.97); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }

      .fea-ai-resizer-corner {
        position: absolute;
        top: 0;
        left: 0;
        width: 24px;
        height: 24px;
        cursor: nwse-resize;
        z-index: 30;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #0d3b4c;
        font-size: 11px;
        font-weight: 800;
        background: #fef9e7;
        border-right: 1px solid #e6c667;
        border-bottom: 1px solid #e6c667;
        border-bottom-right-radius: 8px;
        touch-action: none;
      }
      .fea-ai-resizer-left {
        position: absolute;
        top: 24px;
        bottom: 0;
        left: 0;
        width: 7px;
        cursor: ew-resize;
        z-index: 25;
        touch-action: none;
      }
      .fea-ai-resizer-top {
        position: absolute;
        top: 0;
        left: 24px;
        right: 0;
        height: 7px;
        cursor: ns-resize;
        z-index: 25;
        touch-action: none;
      }

      .fea-ai-header {
        padding: 13px 16px 13px 28px;
        background: linear-gradient(135deg, #ffffff 0%, #fefcf5 100%);
        border-bottom: 1.5px solid #e2e8f0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-shrink: 0;
      }
      .fea-ai-head-left {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }
      .fea-ai-head-logo {
        width: 38px;
        height: 38px;
        border-radius: 50%;
        border: 1.5px solid #c59b27;
        object-fit: cover;
        flex-shrink: 0;
      }
      .fea-ai-head-title {
        font-family: 'Cinzel', Georgia, serif;
        font-size: 0.92rem;
        font-weight: 800;
        color: #0d3b4c;
        letter-spacing: 0.5px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .fea-ai-head-badge {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 0.62rem;
        font-weight: 700;
        color: #15803d;
        letter-spacing: 0.3px;
      }
      .fea-ai-head-actions {
        display: flex;
        align-items: center;
        gap: 5px;
        flex-shrink: 0;
      }
      .fea-ai-icon-btn {
        min-width: 30px;
        height: 30px;
        padding: 0 7px;
        border-radius: 8px;
        background: #f1f5f9;
        border: 1px solid #cbd5e1;
        color: #0f172a;
        font-size: 0.78rem;
        font-weight: 800;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: all 0.18s ease;
      }
      .fea-ai-icon-btn:hover {
        background: #0d3b4c;
        border-color: #0d3b4c;
        color: #ffffff;
      }

      .fea-ai-messages {
        flex: 1;
        overflow-y: auto;
        padding: 16px 14px;
        background: #f8fafc;
        display: flex;
        flex-direction: column;
        gap: 12px;
        scroll-behavior: smooth;
      }
      .fea-ai-msg {
        max-width: 90%;
        padding: 11px 14px;
        border-radius: 14px;
        font-size: calc(0.82rem * var(--fea-ai-font-scale, 1));
        line-height: 1.56;
        word-wrap: break-word;
      }
      .fea-ai-msg.bot {
        align-self: flex-start;
        background: #ffffff;
        border: 1px solid #cbd5e1;
        border-left: 3.5px solid #0d3b4c;
        border-bottom-left-radius: 4px;
        color: #0f172a;
        box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);
      }
      .fea-ai-msg.bot strong { color: #0d3b4c; }
      .fea-ai-msg.bot a {
        color: #0369a1;
        font-weight: 700;
        text-decoration: underline;
      }
      .fea-ai-msg.bot code {
        background: #fef9e7;
        border: 1px solid #e6c667;
        padding: 1px 5px;
        border-radius: 4px;
        font-family: monospace;
        color: #78550a;
        font-weight: 700;
      }
      .fea-ai-msg.user {
        align-self: flex-end;
        background: linear-gradient(135deg, #0d3b4c 0%, #15536b 100%);
        color: #ffffff;
        font-weight: 600;
        border-bottom-right-radius: 4px;
        box-shadow: 0 4px 12px rgba(13, 59, 76, 0.22);
      }

      .fea-ai-typing {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 0.78rem;
        font-weight: 700;
        color: #0d3b4c;
      }
      .fea-ai-dots {
        display: inline-flex;
        gap: 4px;
      }
      .fea-ai-dots span {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #c59b27;
        animation: feaDotPulse 1.1s infinite ease-in-out;
      }
      .fea-ai-dots span:nth-child(2) { animation-delay: 0.2s; }
      .fea-ai-dots span:nth-child(3) { animation-delay: 0.4s; }
      @keyframes feaDotPulse {
        0%, 80%, 100% { transform: scale(0.65); opacity: 0.4; }
        40% { transform: scale(1.1); opacity: 1; }
      }

      .fea-ai-input-bar {
        padding: 11px 12px;
        background: #ffffff;
        border-top: 1.5px solid #e2e8f0;
        display: flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }
      #fea-ai-input {
        flex: 1;
        min-width: 0;
        background: #f8fafc;
        border: 1.5px solid #cbd5e1;
        border-radius: 10px;
        padding: 10px 12px;
        color: #0f172a;
        font-size: calc(0.82rem * var(--fea-ai-font-scale, 1));
        font-weight: 600;
        outline: none;
      }
      #fea-ai-input::placeholder { color: #94a3b8; font-weight: 500; }
      #fea-ai-input:focus { border-color: #0d3b4c; background: #ffffff; }
      #fea-ai-send {
        background: #0d3b4c;
        border: 1px solid #0d3b4c;
        color: #ffffff;
        font-weight: 800;
        font-size: 0.76rem;
        letter-spacing: 0.6px;
        text-transform: uppercase;
        padding: 10px 16px;
        border-radius: 10px;
        cursor: pointer;
        flex-shrink: 0;
        transition: background 0.18s ease;
      }
      #fea-ai-send:hover { background: #092631; }
      #fea-ai-send:disabled { opacity: 0.55; cursor: not-allowed; }

      @media (max-width: 680px) {
        #fea-ai-launcher {
          right: 14px;
          padding: 7px 13px 7px 8px;
        }
        .fea-ai-launcher-sub { display: none; }
        #fea-ai-window {
          left: 10px !important;
          right: 10px !important;
          width: auto !important;
          max-width: none !important;
          min-width: 0 !important;
          height: 66vh;
          min-height: 290px;
          max-height: calc(100vh - 84px);
          border-radius: 16px;
        }
        #fea-ai-window.expanded {
          height: calc(100vh - 88px) !important;
        }
        .fea-ai-resizer-left { display: none; }
        .fea-ai-resizer-corner {
          width: 28px;
          height: 24px;
          font-size: 12px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function mountWhiteAiWidget() {
    if (document.getElementById("fea-ai-launcher")) return;
    injectWhiteCardStyles();

    const launcher = document.createElement("button");
    launcher.id = "fea-ai-launcher";
    launcher.type = "button";
    launcher.setAttribute("aria-label", "Open FEA Uttarakhand AI Assistant");
    launcher.innerHTML = `
      <span class="fea-ai-launcher-avatar">
        <img src="${LOGO_SRC}" onerror="if(!this.dataset.tried){this.dataset.tried='1';this.src='${LOGO_FALLBACK}';}" alt="FEA Logo">
        <span class="fea-ai-online-dot"></span>
      </span>
      <span class="fea-ai-launcher-label" style="display:none; font-family:'Cinzel',Georgia,serif; font-size:0.78rem; font-weight:800; letter-spacing:0.7px; color:#0d3b4c; white-space:nowrap;">FEA AI</span>
    `;

    const win = document.createElement("section");
    win.id = "fea-ai-window";
    win.setAttribute("aria-label", "FEA Uttarakhand AI Assistant");
    win.innerHTML = `
      <div class="fea-ai-resizer-corner" title="Drag to resize window">⤢</div>
      <div class="fea-ai-resizer-left" title="Drag to resize width"></div>
      <div class="fea-ai-resizer-top" title="Drag to resize height"></div>

      <div class="fea-ai-header">
        <div class="fea-ai-head-left">
          <img class="fea-ai-head-logo" src="${LOGO_SRC}" onerror="if(!this.dataset.tried){this.dataset.tried='1';this.src='${LOGO_FALLBACK}';}" alt="FEA Uttarakhand">
          <div style="min-width:0;">
            <div class="fea-ai-head-title">FEA UTTARAKHAND AI</div>
            <div class="fea-ai-head-badge">● Live Site Registry • Session Active</div>
          </div>
        </div>
        <div class="fea-ai-head-actions">
          <button type="button" class="fea-ai-icon-btn" id="fea-ai-font-inc" title="Increase text size">A+</button>
          <button type="button" class="fea-ai-icon-btn" id="fea-ai-clear" title="Clear chat">↺</button>
          <button type="button" class="fea-ai-icon-btn" id="fea-ai-expand" title="Expand / Restore size">⛶</button>
          <button type="button" class="fea-ai-icon-btn" id="fea-ai-close" title="Close">✕</button>
        </div>
      </div>

      <div class="fea-ai-messages" id="fea-ai-messages"></div>

      <form class="fea-ai-input-bar" id="fea-ai-form">
        <input type="text" id="fea-ai-input" placeholder="Enter keyword (e.g. Chairperson, Vice Chairperson, FEA-ED2322)..." autocomplete="off">
        <button type="submit" id="fea-ai-send">Ask ↗</button>
      </form>
    `;

    document.body.appendChild(launcher);
    document.body.appendChild(win);

    const FONT_SCALES = [1, 1.15, 1.3, 1.45];
    let fontScaleIdx = 0;
    try {
      const savedScale = parseFloat(sessionStorage.getItem(STORAGE_FONT) || "1");
      const foundIdx = FONT_SCALES.indexOf(savedScale);
      if (foundIdx >= 0) fontScaleIdx = foundIdx;
    } catch (e) {}

    const fontIncBtn = document.getElementById("fea-ai-font-inc");
    function applyFontScale() {
      const sc = FONT_SCALES[fontScaleIdx] || 1;
      win.style.setProperty("--fea-ai-font-scale", String(sc));
      if (fontIncBtn) {
        fontIncBtn.textContent = sc === 1 ? "A+" : `${Math.round(sc * 100)}%`;
      }
      try { sessionStorage.setItem(STORAGE_FONT, String(sc)); } catch (e) {}
    }
    applyFontScale();

    fontIncBtn?.addEventListener("click", () => {
      fontScaleIdx = (fontScaleIdx + 1) % FONT_SCALES.length;
      applyFontScale();
    });

    const msgsEl = document.getElementById("fea-ai-messages");
    const inputEl = document.getElementById("fea-ai-input");
    const sendBtn = document.getElementById("fea-ai-send");
    const formEl = document.getElementById("fea-ai-form");

    const DEFAULT_WELCOME = "Hello User!, How can I help you?";

    let chatHistory = [];
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_CHAT) || "null");
      if (Array.isArray(saved) && saved.length > 0) chatHistory = saved;
    } catch (e) {}

    if (chatHistory.length === 0) {
      chatHistory = [{ sender: "bot", text: DEFAULT_WELCOME }];
      try { sessionStorage.setItem(STORAGE_CHAT, JSON.stringify(chatHistory)); } catch (e) {}
    }

    function renderChatHistory() {
      msgsEl.innerHTML = "";
      chatHistory.forEach((item) => {
        const div = document.createElement("div");
        div.className = `fea-ai-msg ${item.sender}`;
        if (item.sender === "bot") {
          div.innerHTML = formatReplyHTML(item.text);
        } else {
          div.textContent = item.text;
        }
        msgsEl.appendChild(div);
      });
      msgsEl.scrollTop = msgsEl.scrollHeight;
    }

    function pushMessage(sender, text) {
      chatHistory.push({ sender, text });
      try { sessionStorage.setItem(STORAGE_CHAT, JSON.stringify(chatHistory)); } catch (e) {}
      renderChatHistory();
    }

    renderChatHistory();

    try {
      
    } catch (e) {}

    let isThinking = false;

    function handleAsk(qText) {
      const clean = String(qText || "").trim();
      if (!clean || isThinking) return;

      pushMessage("user", clean);
      isThinking = true;
      if (sendBtn) sendBtn.disabled = true;

      const typingDiv = document.createElement("div");
      typingDiv.className = "fea-ai-msg bot";
      typingDiv.innerHTML = `
        <div class="fea-ai-typing">
          <span>Checking live site details</span>
          <span class="fea-ai-dots"><span></span><span></span><span></span></span>
        </div>
      `;
      msgsEl.appendChild(typingDiv);
      msgsEl.scrollTop = msgsEl.scrollHeight;

      const delayMs = 3400 + Math.floor(Math.random() * 400);
      setTimeout(() => {
        typingDiv.remove();
        const reply = resolveSiteOnlyAnswer(clean);
        pushMessage("bot", reply);
        isThinking = false;
        if (sendBtn) sendBtn.disabled = false;
        inputEl.focus();
      }, delayMs);
    }

    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = inputEl.value;
      inputEl.value = "";
      handleAsk(val);
    });

    let aiLabelShown = false;
    function syncAiFloatPosition() {
      const footerEl = document.querySelector("footer");
      let baseBottom = 22;
      if (footerEl) {
        const rect = footerEl.getBoundingClientRect();
        const visibleFooter = Math.max(0, window.innerHeight - rect.top);
        if (visibleFooter > 0) baseBottom = Math.ceil(visibleFooter) + 14;
      }
      launcher.style.bottom = baseBottom + "px";
      win.style.bottom = (baseBottom + 56) + "px";
      const topBtn = document.querySelector(".back-to-top");
      if (topBtn) {
        topBtn.style.bottom = (baseBottom + 62) + "px";
      }
    }

    window.addEventListener("scroll", syncAiFloatPosition, { passive: true });
    window.addEventListener("resize", syncAiFloatPosition, { passive: true });
    syncAiFloatPosition();
    setTimeout(syncAiFloatPosition, 300);

    launcher.addEventListener("click", () => {
      if (!aiLabelShown && !win.classList.contains("open")) {
        aiLabelShown = true;
        const lbl = launcher.querySelector(".fea-ai-launcher-label");
        if (lbl) lbl.style.display = "inline-block";
        return;
      }
      const willOpen = !win.classList.contains("open");
      win.classList.toggle("open", willOpen);
      try { sessionStorage.setItem(STORAGE_OPEN, willOpen ? "true" : "false"); } catch (e) {}
      syncAiFloatPosition();
      if (willOpen) {
        renderChatHistory();
        inputEl.focus();
      }
    });

    document.getElementById("fea-ai-close").addEventListener("click", () => {
      win.classList.remove("open");
      try { sessionStorage.setItem(STORAGE_OPEN, "false"); } catch (e) {}
    });

    document.getElementById("fea-ai-clear").addEventListener("click", () => {
      chatHistory = [{ sender: "bot", text: DEFAULT_WELCOME }];
      try {
        sessionStorage.removeItem(STORAGE_TOPIC);
        sessionStorage.setItem(STORAGE_CHAT, JSON.stringify(chatHistory));
      } catch (e) {}
      renderChatHistory();
    });

    document.getElementById("fea-ai-expand").addEventListener("click", () => {
      win.classList.toggle("expanded");
    });

    function attachResizer(handleEl, mode) {
      if (!handleEl) return;
      handleEl.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        win.classList.remove("expanded");
        const startX = e.clientX;
        const startY = e.clientY;
        const rect = win.getBoundingClientRect();
        const startW = rect.width;
        const startH = rect.height;

        function onMove(ev) {
          if ((mode === "both" || mode === "width") && window.innerWidth > 680) {
            const nextW = Math.min(window.innerWidth - 28, Math.max(320, startW + (startX - ev.clientX)));
            win.style.width = nextW + "px";
          }
          if (mode === "both" || mode === "height") {
            const nextH = Math.min(window.innerHeight - 90, Math.max(290, startH + (startY - ev.clientY)));
            win.style.height = nextH + "px";
          }
        }

        function onUp() {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
        }

        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
      });
    }

    attachResizer(win.querySelector(".fea-ai-resizer-corner"), "both");
    attachResizer(win.querySelector(".fea-ai-resizer-left"), "width");
    attachResizer(win.querySelector(".fea-ai-resizer-top"), "height");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      mountWhiteAiWidget();
      syncLiveSiteDatabase();
    });
  } else {
    mountWhiteAiWidget();
    syncLiveSiteDatabase();
  }
})();
