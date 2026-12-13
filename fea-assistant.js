// fea-assistant.js — Full-Site Knowledge Assistant + Positioned Right Beside Back-to-Top Button
(function () {
    const FIREBASE_DB_URL = "https://fea-voting2026-default-rtdb.asia-southeast1.firebasedatabase.app";
    const PROCESSING_DELAY_MS = 5500;

    let liveNotices = [];
    let liveEvents = [];
    let isBusy = false;

    const SITE_PAGES_TO_INDEX = [
        "index.html",
        "board.html",
        "notices.html",
        "events.html",
        "voting.html",
        "certifications.html",
        "verify.html",
        "charter.html",
        "gala.html",
        "admin.html"
    ];

    let indexedSiteChunks = [];
    let indexLoaded = false;

    function resetSessionMemory() {
        liveNotices = [];
        liveEvents = [];
        indexedSiteChunks = [];
        indexLoaded = false;
        isBusy = false;
    }
    window.addEventListener("pagehide", resetSessionMemory);
    window.addEventListener("beforeunload", resetSessionMemory);

    function esc(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function formatRichText(text) {
        return esc(text).replace(/\n/g, "<br>");
    }

    function extractTextChunksFromHtml(htmlText, pageLabel) {
        try {
            const parser = new DOMParser();
            const doc = parser.parseFromString(htmlText, "text/html");
            const out = [];
            doc.querySelectorAll("h1, h2, h3, h4, p, li, .reg-card, .event-card, .board-card, .charter-card, .wing-box, .placeholder-step, .verify-meta-box").forEach(el => {
                if (el.closest("header") || el.closest("footer")) return;
                const clean = (el.textContent || "").replace(/\s+/g, " ").trim();
                if (clean.length >= 10 && clean.length <= 500) {
                    out.push(`[${pageLabel}] ${clean}`);
                }
            });
            return [...new Set(out)];
        } catch (e) {
            return [];
        }
    }

    async function loadAllSiteKnowledge() {
        // Always include current DOM blocks immediately
        const currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase() || "index.html";
        const currentBlocks = [];
        document.querySelectorAll("h1, h2, h3, h4, p, li, .reg-card, .event-card, .board-card, .charter-card, .wing-box, .placeholder-step, .verify-meta-box").forEach(el => {
            if (el.closest("#fea-site-ai-root") || el.closest("header") || el.closest("footer")) return;
            const clean = (el.textContent || "").replace(/\s+/g, " ").trim();
            if (clean.length >= 10 && clean.length <= 500) {
                currentBlocks.push(`[${currentPage}] ${clean}`);
            }
        });

        const baseCombined = [...new Set([...currentBlocks, ...indexedSiteChunks])];

        if (!indexLoaded && window.location.protocol !== "file:") {
            indexLoaded = true;
            const fetchedChunks = [];
            await Promise.all(
                SITE_PAGES_TO_INDEX.map(async (pg) => {
                    try {
                        const res = await fetch(`./${pg}`);
                        if (!res.ok) return;
                        const html = await res.text();
                        fetchedChunks.push(...extractTextChunksFromHtml(html, pg));
                    } catch (e) {}
                })
            );
            if (fetchedChunks.length > 0) {
                indexedSiteChunks = [...new Set([...indexedSiteChunks, ...fetchedChunks])];
            }
        }

        try {
            const [nRes, eRes] = await Promise.all([
                fetch(`${FIREBASE_DB_URL}/fea_2026_notices.json`).then(r => r.ok ? r.json() : null).catch(() => null),
                fetch(`${FIREBASE_DB_URL}/fea_2026_events.json`).then(r => r.ok ? r.json() : null).catch(() => null)
            ]);
            if (nRes && typeof nRes === "object") {
                liveNotices = Object.values(nRes)
                    .filter(v => v && !v.deleted && v.title)
                    .sort((a, b) => (Number(Boolean(b.pinned)) - Number(Boolean(a.pinned))) || ((b.timestamp || 0) - (a.timestamp || 0)));
            }
            if (eRes && typeof eRes === "object") {
                liveEvents = Object.values(eRes)
                    .filter(v => v && !v.deleted && v.title)
                    .sort((a, b) => Number(b.ts || 0) - Number(a.ts || 0));
            }
        } catch (err) {}

        return [...new Set([...currentBlocks, ...indexedSiteChunks])];
    }

    function getRegistry() {
        return Array.isArray(window.FEA_MEMBER_REGISTRY) ? window.FEA_MEMBER_REGISTRY : [];
    }

    function extractMeaningfulKeywords(ql) {
        const stop = new Set([
            "what", "who", "whom", "whose", "which", "where", "when", "why", "how",
            "is", "are", "was", "were", "am", "be", "been", "being", "have", "has", "had",
            "do", "does", "did", "can", "could", "will", "would", "shall", "should", "may", "might",
            "the", "a", "an", "and", "or", "but", "if", "in", "on", "at", "to", "for", "of",
            "with", "by", "from", "as", "into", "about", "tell", "me", "show", "give", "find",
            "kya", "kaun", "kahan", "kab", "kyun", "kaise", "hai", "hain", "tha", "thi", "the",
            "ka", "ki", "ke", "ko", "se", "me", "mein", "par", "aur", "ya", "batao", "bataiye", "btao"
        ]);
        return ql
            .replace(/[^a-z0-9\-]+/gi, " ")
            .split(/\s+/)
            .map(w => w.trim().toLowerCase())
            .filter(w => w.length >= 2 && !stop.has(w));
    }

    function answerFromAllSiteData(rawQuery, siteBlocks) {
        const q = String(rawQuery || "").trim();
        const ql = q.toLowerCase();
        if (!ql) {
            return "Please ask a specific question about anything on the FEA Uttarakhand website.";
        }

        const registry = getRegistry();

        // 1. Member ID lookup
        const idMatch = ql.match(/\bfea-[a-z]{2}\d{4}\b/i);
        if (idMatch) {
            const code = idMatch[0].toUpperCase();
            const hits = registry.filter(m => m.id && m.id.toUpperCase() === code);
            if (hits.length > 0) {
                return hits.map(m =>
                    `${m.name} — ${m.role} in ${m.directorate} (ID: ${m.id}, Exp: ${m.exp || "N/A"}, Status: Verified Upto 2027).`
                ).join("\n");
            }
            return `No member record with ID ${code} was found on the website.`;
        }

        // 2. Member Name lookup
        const nameHits = registry.filter(m => m.name && ql.includes(m.name.toLowerCase()));
        if (nameHits.length > 0) {
            const seen = new Set();
            const unique = nameHits.filter(m => {
                const k = `${m.id}|${m.role}`;
                if (seen.has(k)) return false;
                seen.add(k);
                return true;
            });
            return unique.slice(0, 5).map(m =>
                `${m.name} — ${m.role} (${m.directorate}, ID: ${m.id}, Exp: ${m.exp || "N/A"}, Verified Upto 2027).`
            ).join("\n");
        }

        // 3. Specific Gala question handling
        if (/\bgala\b/i.test(ql)) {
            if (/\b(date|kab|when)\b/i.test(ql)) return "5th Annual FEA Uttarakhand Creative Awards Gala date: 10 DEC 2026.";
            if (/\b(time|reporting|pm|am)\b/i.test(ql)) return "Reporting time for 5th Annual FEA Gala: 04:30 PM IST.";
            if (/\b(venue|where|place|kahan)\b/i.test(ql)) return "Venue for 5th Annual FEA Gala: Dehradun, Uttarakhand.";
            if (/\b(dress|wear|attire)\b/i.test(ql)) return "Dress code for 5th Annual FEA Gala: Formal / Traditional / Black & Gold.";
            return "5th Annual FEA Gala: Date 10 DEC 2026, Reporting Time 04:30 PM IST, Venue Dehradun, Uttarakhand, Dress Code Formal / Traditional / Black & Gold.";
        }

        const keywords = extractMeaningfulKeywords(ql);
        if (keywords.length === 0) {
            return "Please ask a specific question about any member, ID, wing, notice, event, gala, certification, or rule on this website.";
        }

        // 4. Matching registry entries across roles/directorates
        const memberMatches = registry.filter(m => {
            const hay = `${m.name} ${m.role} ${m.directorate} ${m.id}`.toLowerCase();
            return keywords.every(kw => hay.includes(kw));
        });
        if (memberMatches.length > 0 && memberMatches.length <= 8) {
            return memberMatches.map(m =>
                `• ${m.name} — ${m.role} (${m.directorate}, ID: ${m.id})`
            ).join("\n");
        }

        // 5. Matching live notices
        const noticeMatches = liveNotices.filter(n => {
            const hay = `${n.title || ""} ${n.body || ""} ${n.postedBy || ""} ${n.adminType || ""} ${n.date || ""}`.toLowerCase();
            return keywords.every(kw => hay.includes(kw));
        });
        if (noticeMatches.length > 0) {
            return noticeMatches.slice(0, 3).map(n =>
                `[Notice • ${n.date || ""}] ${n.title}\n${n.body || ""}`
            ).join("\n\n");
        }

        // 6. Matching live events
        const eventMatches = liveEvents.filter(ev => {
            const hay = `${ev.title || ""} ${ev.desc || ""} ${ev.venue || ""} ${ev.date || ""}`.toLowerCase();
            return keywords.every(kw => hay.includes(kw));
        });
        if (eventMatches.length > 0) {
            return eventMatches.slice(0, 3).map(ev =>
                `[Event • ${ev.date || ""}] ${ev.title} — ${ev.desc || ""}`
            ).join("\n\n");
        }

        // 7. Search all indexed site blocks across all pages
        const exactAllKw = siteBlocks.filter(blk => {
            const low = blk.toLowerCase();
            return keywords.every(kw => low.includes(kw));
        });
        if (exactAllKw.length > 0) {
            return exactAllKw.slice(0, 3).join("\n\n");
        }

        // Fallback partial match if multi-word query is slightly broader
        const partialHits = siteBlocks.filter(blk => {
            const low = blk.toLowerCase();
            return keywords.some(kw => low.includes(kw));
        });
        if (partialHits.length > 0) {
            return partialHits.slice(0, 2).join("\n\n");
        }

        return "This information was not found on the FEA Uttarakhand website.";
    }

    function placeNextToBackToTop() {
        const root = document.getElementById("fea-site-ai-root");
        if (!root) return;
        const topBtn = document.querySelector(".back-to-top");
        if (topBtn) {
            // Keep AI button right beside the back-to-top button on both desktop and mobile
            const isMobile = window.innerWidth <= 640;
            root.style.right = isMobile ? "66px" : "84px";
            root.style.bottom = isMobile ? "18px" : "24px";
            topBtn.style.bottom = isMobile ? "18px" : "24px";
            topBtn.style.right = isMobile ? "14px" : "28px";
            topBtn.style.opacity = "1";
            topBtn.style.pointerEvents = "all";
            topBtn.style.transform = "translateY(0)";
        }
    }

    function mountAssistantWidget() {
        if (document.getElementById("fea-site-ai-root")) return;

        const style = document.createElement("style");
        style.textContent = `
            #fea-site-ai-root {
                position: fixed;
                right: 84px;
                bottom: 24px;
                z-index: 2100;
                font-family: 'Inter', sans-serif;
            }
            #fea-site-ai-toggle {
                width: 46px;
                height: 46px;
                border-radius: 50%;
                background: linear-gradient(145deg, #162238 0%, #090d16 100%);
                color: #f6e27a;
                border: 2px solid #d4af37;
                box-shadow: 0 8px 25px rgba(0, 0, 0, 0.65);
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
            }
            #fea-site-ai-toggle:hover {
                transform: translateY(-2px) scale(1.04);
                border-color: #fef08a;
                box-shadow: 0 12px 30px rgba(0, 0, 0, 0.8), 0 0 20px rgba(246, 226, 122, 0.35);
            }
            #fea-site-ai-toggle svg {
                width: 24px;
                height: 24px;
                display: block;
            }
            #fea-site-ai-panel {
                display: none;
                position: fixed;
                right: 18px;
                bottom: 82px;
                width: 312px;
                height: 540px;
                min-width: 280px;
                min-height: 360px;
                max-width: calc(100vw - 20px);
                max-height: calc(100vh - 96px);
                background: #f8fafc;
                color: #0f172a;
                border: 1.5px solid #cbd5e1;
                border-radius: 20px;
                box-shadow: 0 24px 60px rgba(0, 0, 0, 0.82);
                flex-direction: column;
                overflow: hidden;
                z-index: 2150;
            }
            #fea-site-ai-panel.open {
                display: flex;
            }
            .fea-resize-handle-top {
                position: absolute;
                top: 0;
                left: 14px;
                right: 44px;
                height: 8px;
                cursor: ns-resize;
                z-index: 30;
            }
            .fea-resize-handle-left {
                position: absolute;
                top: 14px;
                left: 0;
                bottom: 14px;
                width: 8px;
                cursor: ew-resize;
                z-index: 30;
            }
            .fea-resize-handle-tl {
                position: absolute;
                top: 0;
                left: 0;
                width: 14px;
                height: 14px;
                cursor: nwse-resize;
                z-index: 35;
            }
            .fea-ai-head {
                background: #0f172a;
                color: #ffffff;
                padding: 12px 14px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 8px;
                border-bottom: 2px solid #d4af37;
                flex-shrink: 0;
            }
            .fea-ai-head strong {
                font-family: 'Cinzel', Georgia, serif;
                font-size: 0.88rem;
                color: #f6e27a;
                display: block;
            }
            .fea-ai-head span {
                font-size: 0.62rem;
                color: #cbd5e1;
                display: block;
                margin-top: 1px;
            }
            .fea-ai-close {
                background: #1e293b;
                border: 1px solid #475569;
                color: #f8fafc;
                border-radius: 8px;
                width: 30px;
                height: 30px;
                font-size: 0.85rem;
                font-weight: 900;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                position: relative;
                z-index: 40;
            }
            .fea-ai-close:hover {
                background: #dc2626;
                border-color: #dc2626;
                color: #ffffff;
            }
            .fea-ai-msgs {
                padding: 12px;
                overflow-y: auto;
                display: flex;
                flex-direction: column;
                gap: 9px;
                flex: 1 1 auto;
                background: #f8fafc;
            }
            .fea-ai-msg {
                padding: 10px 12px;
                border-radius: 13px;
                font-size: 0.78rem;
                line-height: 1.5;
                max-width: 92%;
                word-break: break-word;
            }
            .fea-ai-msg.bot {
                background: #ffffff;
                border: 1px solid #e2e8f0;
                color: #0f172a;
                align-self: flex-start;
            }
            .fea-ai-msg.user {
                background: #0f172a;
                color: #ffffff;
                align-self: flex-end;
            }
            .fea-ai-msg.processing {
                background: #fef9e7;
                border: 1px solid #e6c667;
                color: #78550a;
                font-weight: 700;
                align-self: flex-start;
            }
            .fea-ai-form {
                display: flex;
                gap: 7px;
                padding: 10px 12px;
                border-top: 1px solid #e2e8f0;
                background: #ffffff;
                flex-shrink: 0;
            }
            .fea-ai-input {
                flex: 1 1 auto;
                min-width: 0;
                padding: 9px 11px;
                border-radius: 10px;
                border: 1.5px solid #cbd5e1;
                background: #f8fafc;
                font-size: 0.8rem;
                color: #0f172a;
                outline: none;
            }
            .fea-ai-input:focus {
                border-color: #0f172a;
                background: #ffffff;
            }
            .fea-ai-send {
                background: #0f172a;
                color: #f6e27a;
                border: 1px solid #0f172a;
                border-radius: 10px;
                padding: 9px 13px;
                font-size: 0.74rem;
                font-weight: 800;
                cursor: pointer;
                flex-shrink: 0;
            }
            .fea-ai-send:disabled {
                opacity: 0.55;
                cursor: not-allowed;
            }
            @media (max-width: 640px) {
                #fea-site-ai-root {
                    right: 66px;
                    bottom: 18px;
                }
                #fea-site-ai-panel.open {
                    position: fixed !important;
                    top: 0 !important;
                    left: 0 !important;
                    right: 0 !important;
                    bottom: 0 !important;
                    width: 100vw !important;
                    height: 100dvh !important;
                    max-width: 100vw !important;
                    max-height: 100dvh !important;
                    border-radius: 0 !important;
                    border: none !important;
                    z-index: 3000 !important;
                }
            }
        `;
        document.head.appendChild(style);

        const root = document.createElement("div");
        root.id = "fea-site-ai-root";
        root.innerHTML = `
            <div id="fea-site-ai-panel" role="dialog" aria-label="FEA Site Assistant">
                <div class="fea-resize-handle-tl" id="fea-resize-tl" title="Drag to resize"></div>
                <div class="fea-resize-handle-top" id="fea-resize-top" title="Drag top edge to expand height"></div>
                <div class="fea-resize-handle-left" id="fea-resize-left" title="Drag left edge to expand width"></div>
                <div class="fea-ai-head">
                    <div>
                        <strong>FEA Site Assistant</strong>
                        <span>Drag top/left edge to resize</span>
                    </div>
                    <button type="button" class="fea-ai-close" id="fea-ai-close-btn" aria-label="Close assistant">✕</button>
                </div>
                <div class="fea-ai-msgs" id="fea-ai-msgs">
                    <div class="fea-ai-msg bot">Ask anything from the website. Memory clears when you close the site.</div>
                </div>
                <form class="fea-ai-form" id="fea-ai-form">
                    <input type="text" class="fea-ai-input" id="fea-ai-input" placeholder="Ask a question..." autocomplete="off" required>
                    <button type="submit" class="fea-ai-send" id="fea-ai-send-btn">Ask</button>
                </form>
            </div>
            <button type="button" id="fea-site-ai-toggle" aria-label="Open FEA Site Assistant">
                <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <circle cx="16" cy="16" r="12" stroke="#f6e27a" stroke-width="1.8"/>
                    <path d="M16 7.5L18.1 13.9L24.5 16L18.1 18.1L16 24.5L13.9 18.1L7.5 16L13.9 13.9L16 7.5Z" fill="#f6e27a"/>
                    <circle cx="24" cy="8" r="1.7" fill="#38bdf8"/>
                </svg>
            </button>
        `;
        document.body.appendChild(root);
        placeNextToBackToTop();
        window.addEventListener("resize", placeNextToBackToTop);

        const panel = document.getElementById("fea-site-ai-panel");
        const toggleBtn = document.getElementById("fea-site-ai-toggle");
        const closeBtn = document.getElementById("fea-ai-close-btn");
        const form = document.getElementById("fea-ai-form");
        const input = document.getElementById("fea-ai-input");
        const sendBtn = document.getElementById("fea-ai-send-btn");
        const msgs = document.getElementById("fea-ai-msgs");

        function enableEdgeResize(handleEl, mode) {
            if (!handleEl || !panel) return;
            handleEl.addEventListener("pointerdown", (e) => {
                if (window.innerWidth <= 640) return;
                e.preventDefault();
                const startX = e.clientX;
                const startY = e.clientY;
                const rect = panel.getBoundingClientRect();
                const startW = rect.width;
                const startH = rect.height;

                function onMove(ev) {
                    if (mode === "left" || mode === "tl") {
                        const dx = startX - ev.clientX;
                        const nextW = Math.max(280, Math.min(window.innerWidth - 36, startW + dx));
                        panel.style.width = `${nextW}px`;
                        panel.style.maxWidth = `${nextW}px`;
                    }
                    if (mode === "top" || mode === "tl") {
                        const dy = startY - ev.clientY;
                        const nextH = Math.max(360, Math.min(window.innerHeight - 96, startH + dy));
                        panel.style.height = `${nextH}px`;
                        panel.style.maxHeight = `${nextH}px`;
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

        enableEdgeResize(document.getElementById("fea-resize-top"), "top");
        enableEdgeResize(document.getElementById("fea-resize-left"), "left");
        enableEdgeResize(document.getElementById("fea-resize-tl"), "tl");

        function appendMsg(text, sender, extraClass = "") {
            const div = document.createElement("div");
            div.className = `fea-ai-msg ${sender}${extraClass ? " " + extraClass : ""}`;
            div.innerHTML = formatRichText(text);
            msgs.appendChild(div);
            msgs.scrollTop = msgs.scrollHeight;
            return div;
        }

        function askQuestion(qText) {
            const clean = String(qText || "").trim();
            if (!clean || isBusy) return;
            isBusy = true;
            if (sendBtn) sendBtn.disabled = true;

            appendMsg(clean, "user");
            const procBubble = appendMsg("Processing...", "bot", "processing");
            loadAllSiteKnowledge();

            setTimeout(async () => {
                const siteBlocks = await loadAllSiteKnowledge();
                const reply = answerFromAllSiteData(clean, siteBlocks);
                procBubble.classList.remove("processing");
                procBubble.innerHTML = formatRichText(reply);
                msgs.scrollTop = msgs.scrollHeight;
                isBusy = false;
                if (sendBtn) sendBtn.disabled = false;
                input?.focus();
            }, PROCESSING_DELAY_MS);
        }

        toggleBtn?.addEventListener("click", () => {
            panel?.classList.toggle("open");
            if (panel?.classList.contains("open")) {
                loadAllSiteKnowledge();
                input?.focus();
            }
        });

        closeBtn?.addEventListener("click", () => {
            panel?.classList.remove("open");
        });

        form?.addEventListener("submit", (e) => {
            e.preventDefault();
            askQuestion(input.value);
            input.value = "";
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => {
            mountAssistantWidget();
            loadAllSiteKnowledge();
        });
    } else {
        mountAssistantWidget();
        loadAllSiteKnowledge();
    }
})();
