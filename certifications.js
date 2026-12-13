// certifications.js — Official Accreditations & Institutional Certifications (Up To Today's Date + Live Firebase Admin Sync)
document.addEventListener("DOMContentLoaded", () => {
    const firebaseConfig = {
        apiKey: "AIzaSyC7iCcElQL-XNuaGh6DRWVhc3phR-BYpV4",
        authDomain: "fea-voting2026.firebaseapp.com",
        databaseURL: "https://fea-voting2026-default-rtdb.asia-southeast1.firebasedatabase.app",
        projectId: "fea-voting2026",
        storageBucket: "fea-voting2026.firebasestorage.app",
        messagingSenderId: "509840519426",
        appId: "1:509840519426:web:1295c7f5f61f7afa61121b",
        measurementId: "G-DJ9NCS4DLC"
    };

    const LOCAL_CUSTOM_CERTS_KEY = "fea_2026_custom_certs_v1";

    const WING_CONFIG = [
        {
            key: "core",
            code: "CC",
            wingName: "Governance & Guild (Core Committee)",
            count: 150,
            leads: ["Narendra Negi", "Ronish", "Sarvesh Kushwaha", "Karanveer Rawat", "Sumit", "Hemchand Pandey", "Priya Rawat", "Rohit Chauhan", "Vivek Singh", "Neha Karki"],
            divisions: [
                "13-District Uttarakhand Guild Charter",
                "13-District Uttarakhand Guild Charter",
                "Freelance Contract & Credit Protection",
                "Annual Registry & ID Verification Audit",
                "Regional Film Production Policy Council"
            ],
            titles: [
                "State Post-Production Guild Governance Accreditation",
                "Standardized Freelance Milestone & Credit Protection Honor",
                "Annual Secretariat Registry Integrity Certification",
                "Uttarakhand Regional Cinema Industry Representation Award"
            ],
            reasons: "Establishing verified institutional representation, fair studio pay charters, and transparent member governance across all 13 districts of Uttarakhand.",
            purpose: "Safeguarding creative rights, contract transparency, and professional recognition for registered post-production artists."
        },
        {
            key: "editorial",
            code: "ED",
            wingName: "Editorial Directorate (FEA-ED)",
            count: 170,
            leads: ["Sarvesh Kushwaha", "Raghavendra Negi", "Deepak", "Tanmay Pant", "Ankit Khanduri", "Anurag Shukla", "Meenakshi Bhatt", "Abhishek Yadav", "Saurabh Panwar", "Ritu Srivastava", "Prerna"],
            divisions: [
                "Feature & Narrative Offline Assembly",
                "ACEScct & HDR/SDR DI Color Grading",
                "Theatrical Trailer & Promo Pacing",
                "Multiplex DCP Conform & Broadcast QC",
                "70 TB Shared Post-Production Asset Vault"
            ],
            titles: [
                "ACEScct & Wide-Gamut DI Color Pipeline Certification",
                "Theatrical Narrative Assembly & Continuity Standard",
                "Zero-Artifact Broadcast & OTT Master QC Seal",
                "High-Retention Trailer & Promo Editorial Excellence",
                "70 TB Open Resource Library & Workflow Benchmark"
            ],
            reasons: "Delivering frame-accurate editorial assembly, calibrated DI color grading, and multiplex-compliant finishing workflows across regional productions.",
            purpose: "Elevating Uttarakhand feature films, documentaries, and music videos to national theatrical and streaming delivery standards."
        },
        {
            key: "creative",
            code: "GD",
            wingName: "Creative Directorate (FEA-GD)",
            count: 130,
            leads: ["Shivani Joshi", "Sneha Rana", "Sachin", "Devika Bora", "Priyanshi Joshi", "Udit Sharma", "Rohan Mishra", "Simran Bisht", "Kunal Pandey", "Kavita Rautela"],
            divisions: [
                "Theatrical Key Art & 300-DPI Print",
                "Devanagari & Regional Film Calligraphy",
                "Script-to-Screen Concept & Storyboards",
                "Diegetic Screen UI & FUI Graphics",
                "Unreal Engine 5 Virtual Set Design"
            ],
            titles: [
                "300-DPI Theatrical Key-Art & Pre-Press Excellence Seal",
                "Regional Script & Devanagari Title Calligraphy Honor",
                "Pre-Production Concept Art & Storyboard Standard",
                "Cinematic FUI & Diegetic Screen Interface Accreditation",
                "Virtual Production Stage & Environment Design Certification"
            ],
            reasons: "Setting unified visual identity, typographic craft, and print/digital campaign benchmarks across regional cinema.",
            purpose: "Providing production houses with cohesive key art, visual pitch decks, and pre-production concept blueprints."
        },
        {
            key: "audio",
            code: "SD",
            wingName: "Audio & Sound Directorate (FEA-SD)",
            count: 100,
            leads: ["Mallika Arora", "Raghavendra Joshi", "Devansh Nautiyal", "Shreya Semwal", "Manish Kandari", "Aarav Uniyal", "Kanika Bahuguna", "Siddharth Gairola", "Yashika Dobhal"],
            divisions: [
                "-24 LKFS Broadcast & Cinema Loudness",
                "5.1 / 7.1 Theatrical Surround Mixing",
                "Dolby Atmos & 3D Spatial Audio",
                "Organic Himalayan Foley & Location Sync",
                "Dialogue Restoration & Original BGM"
            ],
            titles: [
                "-24 LKFS Cinema & OTT Loudness Compliance Seal",
                "5.1 / 7.1 Theatrical Surround Mix Architecture Honor",
                "Dolby Atmos & Spatial Object Audio Certification",
                "Organic Foley Staging & Acoustic Sync Standard",
                "Location Dialogue Restoration & Folk-Orchestral BGM Award"
            ],
            reasons: "Standardizing calibrated loudness mastering, clean location dialogue recovery, and immersive surround soundscapes.",
            purpose: "Eliminating streaming audio rejections and bringing theatrical sonic depth to Uttarakhand cinema."
        },
        {
            key: "vfx",
            code: "VX",
            wingName: "VFX, CGI & Motion Directorate (FEA-VX)",
            count: 100,
            leads: ["Sunita Dandriyal", "Prashant", "Arjun Bisht", "Keshav Rawat", "Vikrant Rawat", "Tanya Bisht", "Harshita Negi", "Nitin Bhatt", "Saurav Joshi"],
            divisions: [
                "ACES Color-Managed Nuke Compositing",
                "Sub-Pixel 3D Camera Matchmove",
                "Frame-Accurate Silhouette Rotoscoping",
                "Houdini Atmospheric & Mountain FX",
                "Ethical AI Visual & ComfyUI Pipelines"
            ],
            titles: [
                "ACES Color-Managed Nuke Node Compositing Seal",
                "Sub-Pixel 3D Camera Matchmove & Tracking Certification",
                "Invisible Clean-Plate & Silhouette Roto Standard",
                "Procedural Houdini FX & HDRI CG Lighting Honor",
                "Responsible Generative AI & Neural Upscaling Accreditation"
            ],
            reasons: "Establishing node-based compositing discipline, accurate 3D camera tracking, and ethical AI-assisted visual workflows.",
            purpose: "Enabling seamless CGI integration, title animation, and atmospheric VFX across regional films."
        },
        {
            key: "editing-craft",
            code: "EC",
            wingName: "Editing Craft & Finishing Directorate (FEA-EC)",
            count: 50,
            leads: ["Devansh Bhatt", "Kavya Rawat", "Siddharth Joshi", "Megha Bisht", "Rohan Kandpal", "Aarohi Negi", "Harshvardhan Pant", "Ishita Chauhan", "Prateek Uniyal", "Tanvi Dobhal"],
            divisions: [
                "Narrative Cut & Pacing Architecture",
                "Color Grading & DI Finishing",
                "Sound & Motion Integration",
                "Cut-to-Color EDL/XML Conform",
                "Master QC & Final Export Delivery"
            ],
            titles: [
                "Narrative Cut & Dramatic Pacing Excellence Seal",
                "DI Color Finishing & Tonal Consistency Certification",
                "Sound-Sync & Motion Title Integration Honor",
                "Frame-Accurate Cut-to-Color Conform Accreditation",
                "Master QC & Multi-Platform Delivery Benchmark"
            ],
            reasons: "Uniting the top three pillars of editing — Narrative Cut & Pacing, Color Grading & DI Finishing, and Sound & Motion Integration — into one dedicated finishing workflow.",
            purpose: "Ensuring emotional story rhythm, calibrated visual tone, and locked audio-motion delivery on every cut."
        },
        {
            key: "graphic-craft",
            code: "GC",
            wingName: "Graphic Craft & Visual Identity Directorate (FEA-GC)",
            count: 50,
            leads: ["Ritika Nautiyal", "Aryan Semwal", "Nandini Pant", "Karan Bisht", "Shruti Kandari", "Manan Joshi", "Pallavi Rawat", "Yashvardhan Negi", "Ankita Bahuguna", "Dhruv Gairola"],
            divisions: [
                "Key Art & Theatrical Poster Design",
                "Typography & Brand Identity Systems",
                "Editorial Layout & Visual Composition",
                "Digital Illustration & Photo-Manipulation",
                "CMYK Pre-Press & Animated Title Cards"
            ],
            titles: [
                "Theatrical Key-Art & Focal Composition Certification",
                "Custom Typography & Brand Visual System Seal",
                "Swiss-Grid Editorial Layout & Lookbook Honor",
                "Multi-Layer Composite & Illustration Craft Accreditation",
                "CMYK Pre-Press & Motion Title Card Standard"
            ],
            reasons: "Uniting the top three pillars of graphic design — Key Art & Poster Design, Typography & Brand Identity, and Layout & Visual Composition — across all visual deliverables.",
            purpose: "Delivering iconic key art, unmistakable title typography, and structured brand systems across digital and print."
        }
    ];

    const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    const PRIORITY_LABELS = {
        1: "P1 • Apex Honor",
        2: "P2 • National Standard",
        3: "P3 • Directorate Seal",
        4: "P4 • Technical Compliance",
        5: "P5 • Guild Recognition"
    };

    // Strict cutoff: only up to TODAY's date (end of today)
    const now = new Date();
    const TODAY_END_TS = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999).getTime();
    const MIN_START_TS = new Date(2021, 0, 15, 12, 0, 0).getTime();
    const SPAN_MS = Math.max(86400000, TODAY_END_TS - MIN_START_TS);

    const baseRecords = [];
    let serialCounter = 1001;

    WING_CONFIG.forEach((wing) => {
        for (let i = 0; i < wing.count; i++) {
            // Deterministic pseudo-random offset strictly between 2021-01-15 and TODAY
            const seed = ((serialCounter * 2654435761) >>> 0) / 4294967295;
            const dt = new Date(MIN_START_TS + Math.floor(seed * SPAN_MS));
            const year = dt.getFullYear();
            const monthIdx = dt.getMonth();
            const day = String(dt.getDate()).padStart(2, "0");
            const dateStr = `${day} ${MONTHS[monthIdx]} ${year}`;
            const ts = new Date(year, monthIdx, Number(day), 12, 0, 0).getTime();

            const priority = i === 0 ? 1 : ((i % 4) + 2);
            const division = wing.divisions[i % wing.divisions.length];
            const baseTitle = wing.titles[i % wing.titles.length];
            const lead = wing.leads[i % wing.leads.length];
            const batchNum = Math.floor(i / wing.titles.length) + 1;
            const title = batchNum > 1 ? `${baseTitle} — Series ${batchNum}` : baseTitle;
            const refNo = `UK-${wing.code}-${serialCounter}-${String(year).slice(-2)}`;

            baseRecords.push({
                refNo,
                wing: wing.key,
                wingName: wing.wingName,
                division,
                title,
                lead,
                conferredTo: "Film Editor's Association (FEA), Uttarakhand",
                year,
                dateStr,
                ts,
                priority,
                why: wing.reasons,
                purpose: wing.purpose,
                createdByWing: "Core Committee"
            });
            serialCounter++;
        }
    });

    let customRecords = [];

    function loadLocalCustomCerts() {
        try {
            const raw = JSON.parse(localStorage.getItem(LOCAL_CUSTOM_CERTS_KEY) || "[]");
            if (Array.isArray(raw)) {
                customRecords = raw.filter(r => r && !r.deleted && Number(r.ts || 0) <= TODAY_END_TS);
            }
        } catch (e) {}
    }

    const container = document.getElementById("certs-dynamic-container");
    const searchInput = document.getElementById("certs-search");
    const wingBtns = document.querySelectorAll("#certs-filters .wing-pill[data-wing]");
    const subcatSelect = document.getElementById("certs-subcat-select");
    const prioritySelect = document.getElementById("certs-priority-select");
    const sortSelect = document.getElementById("certs-sort-select");
    const showingCountEl = document.getElementById("certs-showing-count");
    const totalCountEl = document.getElementById("certs-total-count");
    const heroTotalKpi = document.getElementById("certs-hero-total-kpi");
    const emptyStateEl = document.getElementById("certs-empty-state");
    const prevBtn = document.getElementById("prev-page-btn");
    const nextBtn = document.getElementById("next-page-btn");
    const pageIndicator = document.getElementById("page-indicator");
    const certModal = document.getElementById("cert-detail-modal");

    let activeWing = "all";
    let activeDivision = "all";
    let activePriority = "all";
    let sortOrder = "newest";
    let query = "";
    let currentPage = 1;
    const PAGE_SIZE = 25;


    function enforceSarveshOnlyNetworkUnification(rec) {
        if (!rec) return rec;
        const text = `${rec.title || ""} ${rec.division || ""} ${rec.why || ""} ${rec.purpose || ""}`;
        if (/network unification|15,000\+|community & network expansion/i.test(text)) {
            return { ...rec, lead: "Sarvesh Kushwaha" };
        }
        return rec;
    }

    function getCombinedRecords() {
        return [...customRecords, ...baseRecords].filter(r => Number(r.ts || 0) <= TODAY_END_TS).map(enforceSarveshOnlyNetworkUnification);
    }

    function updateWingPillCounts(all) {
        const countByWing = {};
        all.forEach(r => {
            countByWing[r.wing] = (countByWing[r.wing] || 0) + 1;
        });
        const labelMap = {
            all: `All Credentials (${all.length})`,
            core: `Governance & Guild (${countByWing.core || 0})`,
            editorial: `Editorial & Post (${countByWing.editorial || 0})`,
            creative: `Creative & Design (${countByWing.creative || 0})`,
            audio: `Audio & Sound (${countByWing.audio || 0})`,
            vfx: `VFX, CGI & Motion (${countByWing.vfx || 0})`,
            "editing-craft": `Editing Craft & Finishing (${countByWing["editing-craft"] || 0})`,
            "graphic-craft": `Graphic Craft & Visual Identity (${countByWing["graphic-craft"] || 0})`
        };
        wingBtns.forEach(btn => {
            const k = btn.getAttribute("data-wing");
            if (labelMap[k]) btn.textContent = labelMap[k];
        });
        if (heroTotalKpi) heroTotalKpi.textContent = String(all.length);
    }

    function populateDivisions() {
        if (!subcatSelect) return;
        const all = getCombinedRecords();
        const relevant = activeWing === "all" ? all : all.filter(r => r.wing === activeWing);
        const divs = [...new Set(relevant.map(r => r.division))];
        subcatSelect.innerHTML = `<option value="all">All Divisions (${divs.length})</option>` +
            divs.map(d => `<option value="${d}">${d}</option>`).join("");
        activeDivision = "all";
    }

    function openCertModal(rec) {
        if (!certModal || !rec) return;
        const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
        const recipientName = (rec.conferredTo || "Film Editor's Association (FEA), Uttarakhand").toUpperCase();
        setTxt("cert-modal-id", `Ref. No.: ${rec.refNo}`);
        setTxt("cert-modal-year", `Date Conferred: ${rec.dateStr}`);
        setTxt("cert-modal-recipient", recipientName);
        setTxt("cert-modal-division", `${rec.wingName} • ${rec.division}`);
        setTxt("cert-modal-subject", `SUBJECT: ${rec.title.toUpperCase()}`);
        setTxt("cert-modal-intro", `This official citation certifies that ${rec.conferredTo || "Film Editor's Association (FEA), Uttarakhand"} has been formally conferred with this accreditation under ${rec.wingName}.`);
        setTxt("cert-modal-ledby", rec.lead);
        setTxt("cert-modal-why", rec.why);
        setTxt("cert-modal-purpose", rec.purpose);
        setTxt("cert-modal-level", `${PRIORITY_LABELS[rec.priority] || "P2 • National Standard"} (${rec.dateStr})`);
        certModal.style.display = "flex";
        certModal.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function render() {
        if (!container) return;
        const all = getCombinedRecords();
        updateWingPillCounts(all);
        if (totalCountEl) totalCountEl.textContent = String(all.length);

        const filtered = all
            .filter(r => {
                const mWing = activeWing === "all" || r.wing === activeWing;
                const mDiv = activeDivision === "all" || r.division === activeDivision;
                const mPri = activePriority === "all" || String(r.priority) === activePriority;
                const hay = `${r.refNo} ${r.title} ${r.division} ${r.wingName} ${r.lead} ${r.conferredTo || ""} ${r.dateStr}`.toLowerCase();
                const mQ = !query || hay.includes(query);
                return mWing && mDiv && mPri && mQ;
            })
            .sort((a, b) => {
                if (sortOrder === "newest") return b.ts - a.ts || a.priority - b.priority;
                return a.priority - b.priority || b.ts - a.ts;
            });

        const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
        if (currentPage > totalPages) currentPage = totalPages;
        const start = (currentPage - 1) * PAGE_SIZE;
        const pageItems = filtered.slice(start, start + PAGE_SIZE);

        if (showingCountEl) showingCountEl.textContent = String(filtered.length);
        if (emptyStateEl) emptyStateEl.style.display = filtered.length === 0 ? "block" : "none";
        if (pageIndicator) pageIndicator.textContent = `Page ${currentPage} of ${totalPages}`;
        if (prevBtn) prevBtn.disabled = currentPage <= 1;
        if (nextBtn) nextBtn.disabled = currentPage >= totalPages;

        container.innerHTML = "";
        pageItems.forEach(rec => {
            const card = document.createElement("div");
            card.className = `reg-card${Number(rec.priority) === 1 ? " apex" : ""}`;
            card.innerHTML = `
                <div class="reg-top">
                    <span class="reg-code">${rec.refNo}</span>
                    <span class="reg-year-tag">${rec.dateStr}</span>
                </div>
                <div class="reg-center-block">
                    <div class="reg-div-label">${rec.wingName} • ${rec.division}</div>
                    <h4>${rec.title}</h4>
                    <p class="reg-sub">${rec.why}</p>
                </div>
                <div class="reg-bottom">
                    <div class="reg-led">Spearheaded by ${rec.lead}</div>
                    <div class="reg-action-row">
                        <span>${PRIORITY_LABELS[rec.priority] || "P2 • National Standard"}</span>
                        <span class="reg-arrow">View Citation ↗</span>
                    </div>
                </div>
            `;
            card.addEventListener("click", () => openCertModal(rec));
            container.appendChild(card);
        });

        // Automatically feature the latest certificate in the top ribbon banner
        const latestRecRaw = [...all].sort((a, b) => (b.ts || 0) - (a.ts || 0))[0];
        const latestRec = enforceSarveshOnlyNetworkUnification(latestRecRaw);
        if (latestRec) {
            const tagEl = document.querySelector("#apex-15k-banner .apex-ribbon-tag");
            const h2El = document.querySelector("#apex-15k-banner h2");
            const pEl = document.querySelector("#apex-15k-banner p");
            const isNetUnif = /network unification|15,000\+|community & network expansion/i.test(`${latestRec.title || ""} ${latestRec.division || ""} ${latestRec.why || ""}`);
            const leadAuthor = isNetUnif ? "Sarvesh Kushwaha" : latestRec.lead;
            if (tagEl) tagEl.textContent = `${PRIORITY_LABELS[latestRec.priority] || "LATEST CREDENTIAL"} • ${latestRec.dateStr}`;
            if (h2El) h2El.textContent = latestRec.title;
            if (pEl) pEl.innerHTML = `Spearheaded by <strong>${leadAuthor}</strong> • ${latestRec.wingName} — ${latestRec.why}`;

            const apexEl = document.getElementById("apex-15k-banner");
            if (apexEl) {
                apexEl.onclick = (ev) => {
                    ev.preventDefault();
                    ev.stopPropagation();
                    openCertModal({ ...latestRec, lead: leadAuthor });
                };
            }
        }
    }

    wingBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            wingBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeWing = btn.getAttribute("data-wing") || "all";
            currentPage = 1;
            populateDivisions();
            render();
        });
    });

    subcatSelect?.addEventListener("change", (e) => {
        activeDivision = e.target.value;
        currentPage = 1;
        render();
    });

    prioritySelect?.addEventListener("change", (e) => {
        activePriority = e.target.value;
        currentPage = 1;
        render();
    });

    sortSelect?.addEventListener("change", (e) => {
        sortOrder = e.target.value;
        currentPage = 1;
        render();
    });

    searchInput?.addEventListener("input", (e) => {
        query = e.target.value.trim().toLowerCase();
        currentPage = 1;
        render();
    });

    prevBtn?.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            render();
            window.scrollTo({ top: 220, behavior: "smooth" });
        }
    });

    nextBtn?.addEventListener("click", () => {
        currentPage++;
        render();
        window.scrollTo({ top: 220, behavior: "smooth" });
    });

    loadLocalCustomCerts();
    populateDivisions();
    render();

    // Sync custom certificates live from Firebase (`fea_2026_certifications`)
    (async function syncCustomCertsFromFirebase() {
        try {
            const { initializeApp, getApps, getApp } = await import("https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js");
            const { getDatabase, ref, onValue } = await import("https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js");
            const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
            const db = getDatabase(app);
            onValue(ref(db, "fea_2026_certifications"), (snap) => {
                const raw = snap.val() || {};
                customRecords = Object.entries(raw)
                    .filter(([, v]) => v && !v.deleted && v.title && Number(v.ts || 0) <= TODAY_END_TS)
                    .map(([key, v]) => ({ ...v, firebaseKey: key }))
                    .sort((a, b) => Number(b.ts || 0) - Number(a.ts || 0));
                localStorage.setItem(LOCAL_CUSTOM_CERTS_KEY, JSON.stringify(customRecords));
                populateDivisions();
                render();
            });
        } catch (err) {
            console.warn("Firebase certifications sync fallback to local:", err);
        }
    })();
});
