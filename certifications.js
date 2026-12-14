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
                "Guild Governance Seal",
                "Freelance Credit Honor",
                "Registry Integrity Seal",
                "Regional Cinema Honor"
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
                "170 GB Shared Post-Production Asset Vault"
            ],
            titles: [
                "ACEScct DI Pipeline Seal",
                "Narrative Assembly Seal",
                "Broadcast & OTT QC Seal",
                "Trailer & Promo Honor",
                "170 GB Asset Vault Seal"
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
                "300-DPI Key-Art Seal",
                "Script Calligraphy Honor",
                "Concept & Storyboard Seal",
                "Cinematic FUI Seal",
                "Virtual Stage Seal"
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
                "-24 LKFS Loudness Seal",
                "5.1 / 7.1 Surround Honor",
                "Dolby Atmos Seal",
                "Organic Foley Seal",
                "Dialogue & BGM Honor"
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
                "Nuke Compositing Seal",
                "3D Matchmove Seal",
                "Roto & Clean-Plate Seal",
                "Houdini & Lighting Honor",
                "AI Visual Pipeline Seal"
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
                "Narrative Pacing Seal",
                "DI Finishing Seal",
                "Sound & Title Honor",
                "Cut-to-Color Conform Seal",
                "Master QC Delivery Seal"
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
                "Key-Art Composition Seal",
                "Brand Typography Seal",
                "Editorial Grid Honor",
                "Composite & Art Seal",
                "Print & Title Card Seal"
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

    const LOCAL_CERT_OVERRIDES_KEY = "fea_2026_cert_overrides_v1";
    let customRecords = [];
    let certOverridesMap = {};

    function loadLocalCustomCerts() {
        try {
            const raw = JSON.parse(localStorage.getItem(LOCAL_CUSTOM_CERTS_KEY) || "[]");
            if (Array.isArray(raw)) {
                customRecords = raw.filter(r => r && !r.deleted && Number(r.ts || 0) <= TODAY_END_TS);
            }
        } catch (e) {}
        try {
            const ov = JSON.parse(localStorage.getItem(LOCAL_CERT_OVERRIDES_KEY) || "{}");
            if (ov && typeof ov === "object") {
                certOverridesMap = ov;
            }
        } catch (e) {}
    }

    function applyCertOverride(rec) {
        if (!rec || !rec.refNo) return rec;
        const ov = certOverridesMap[rec.refNo];
        if (!ov) return rec;
        if (ov.deleted) return null;
        return {
            ...rec,
            ...ov,
            refNo: rec.refNo,
            _hasOverride: true
        };
    }

    function getAllCatalogRecordsIncludingHidden() {
        const rawAll = [...PERSON_CONTRIBUTION_CERTIFICATES, ...customRecords, ...baseRecords];
        return rawAll.map(r => {
            const ov = certOverridesMap[r.refNo];
            if (ov && typeof ov === "object") {
                return {
                    ...r,
                    ...ov,
                    refNo: r.refNo,
                    isDeleted: Boolean(ov.deleted),
                    _hasOverride: !Boolean(ov.deleted)
                };
            }
            return { ...r, isDeleted: false };
        });
    }

    window.FEA_CERT_CATALOG_API = {
        getAll: getAllCatalogRecordsIncludingHidden,
        refresh: () => {
            loadLocalCustomCerts();
            populateDivisions();
            render();
        }
    };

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
        if (rec.isPersonContribution && rec.lead) {
            return { ...rec, conferredTo: rec.lead };
        }
        const text = `${rec.title || ""} ${rec.division || ""} ${rec.why || ""} ${rec.purpose || ""}`;
        if (/network unification|15,000\+|community & network expansion/i.test(text)) {
            const ov = certOverridesMap[rec.refNo] || {};
            return {
                ...rec,
                lead: ov.lead || "Sarvesh Kushwaha",
                conferredTo: ov.conferredTo || "Film Editor's Association (FEA), Uttarakhand",
                dateStr: ov.dateStr || "07 DEC 2026",
                ts: ov.ts || new Date(2026, 11, 7, 12, 0, 0).getTime()
            };
        }
        return rec;
    }

    const PERSON_CONTRIBUTION_CERTIFICATES = [
        {
                "refNo": "UK-CC-KC101-26",
                "wing": "core",
                "wingName": "Governance & Guild (Core Committee)",
                "division": "Key Contribution • Narendra Negi",
                "title": "Foundational Establishment (2021) — Key Contribution Certificate (Narendra Negi)",
                "lead": "Narendra Negi",
                "conferredTo": "Narendra Negi",
                "year": 2025,
                "dateStr": "13 AUG 2025",
                "ts": 1755086400000,
                "priority": 1,
                "why": "Founded FEA Uttarakhand to unite post-production professionals across Garhwal and Kumaon.",
                "purpose": "Official key contribution certificate conferred solely to Narendra Negi for Foundational Establishment (2021).",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Narendra Negi",
                "hideRecipientPost": true,
                "issueDate": "17 AUG 2025"
        },
        {
                "refNo": "UK-CC-KC102-26",
                "wing": "core",
                "wingName": "Governance & Guild (Core Committee)",
                "division": "Key Contribution • Narendra Negi",
                "title": "State-Wide Policy & Governance — Key Contribution Certificate (Narendra Negi)",
                "lead": "Narendra Negi",
                "conferredTo": "Narendra Negi",
                "year": 2025,
                "dateStr": "13 AUG 2025",
                "ts": 1755086400001,
                "priority": 1,
                "why": "Led institutional representation and guild recognition across all 13 districts of Uttarakhand.",
                "purpose": "Official key contribution certificate conferred solely to Narendra Negi for State-Wide Policy & Governance.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Narendra Negi",
                "hideRecipientPost": true,
                "issueDate": "18 AUG 2025"
        },
        {
                "refNo": "UK-CC-KC103-26",
                "wing": "core",
                "wingName": "Governance & Guild (Core Committee)",
                "division": "Key Contribution • Ronish",
                "title": "Commercial Pay Standardization — Key Contribution Certificate (Ronish)",
                "lead": "Ronish",
                "conferredTo": "Ronish",
                "year": 2025,
                "dateStr": "13 AUG 2025",
                "ts": 1755086400002,
                "priority": 1,
                "why": "Structured standardized studio rate cards and fair freelance payment terms.",
                "purpose": "Official key contribution certificate conferred solely to Ronish for Commercial Pay Standardization.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Ronish",
                "hideRecipientPost": true,
                "issueDate": "19 AUG 2025"
        },
        {
                "refNo": "UK-CC-KC104-26",
                "wing": "core",
                "wingName": "Governance & Guild (Core Committee)",
                "division": "Key Contribution • Ronish",
                "title": "Inter-Directorate Operations — Key Contribution Certificate (Ronish)",
                "lead": "Ronish",
                "conferredTo": "Ronish",
                "year": 2025,
                "dateStr": "13 AUG 2025",
                "ts": 1755086400003,
                "priority": 1,
                "why": "Streamlined operational coordination between Core Committee and all technical wings.",
                "purpose": "Official key contribution certificate conferred solely to Ronish for Inter-Directorate Operations.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Ronish",
                "hideRecipientPost": true,
                "issueDate": "20 AUG 2025"
        },
        {
                "refNo": "UK-CC-KC105-26",
                "wing": "core",
                "wingName": "Governance & Guild (Core Committee)",
                "division": "Key Contribution • Sumit",
                "title": "FEA Office Governance — Key Contribution Certificate (Sumit)",
                "lead": "Sumit",
                "conferredTo": "Sumit",
                "year": 2025,
                "dateStr": "13 AUG 2025",
                "ts": 1755086400004,
                "priority": 1,
                "why": "Managed executive guild resolutions, official directives, and inter-wing alignment.",
                "purpose": "Official key contribution certificate conferred solely to Sumit for FEA Office Governance.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Sumit",
                "hideRecipientPost": true,
                "issueDate": "17 AUG 2025"
        },
        {
                "refNo": "UK-CC-KC106-26",
                "wing": "core",
                "wingName": "Governance & Guild (Core Committee)",
                "division": "Key Contribution • Sumit",
                "title": "Institutional Audits — Key Contribution Certificate (Sumit)",
                "lead": "Sumit",
                "conferredTo": "Sumit",
                "year": 2025,
                "dateStr": "13 AUG 2025",
                "ts": 1755086400005,
                "priority": 1,
                "why": "Streamlined annual compliance records and administrative documentation protocols.",
                "purpose": "Official key contribution certificate conferred solely to Sumit for Institutional Audits.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Sumit",
                "hideRecipientPost": true,
                "issueDate": "18 AUG 2025"
        },
        {
                "refNo": "UK-CC-KC107-26",
                "wing": "core",
                "wingName": "Governance & Guild (Core Committee)",
                "division": "Key Contribution • Hemchand Pandey",
                "title": "Kumaon Chapter Expansion — Key Contribution Certificate (Hemchand Pandey)",
                "lead": "Hemchand Pandey",
                "conferredTo": "Hemchand Pandey",
                "year": 2025,
                "dateStr": "13 AUG 2025",
                "ts": 1755086400006,
                "priority": 1,
                "why": "Connected regional Kumaon studios and grassroots artists into the main FEA network.",
                "purpose": "Official key contribution certificate conferred solely to Hemchand Pandey for Kumaon Chapter Expansion.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Hemchand Pandey",
                "hideRecipientPost": true,
                "issueDate": "19 AUG 2025"
        },
        {
                "refNo": "UK-CC-KC108-26",
                "wing": "core",
                "wingName": "Governance & Guild (Core Committee)",
                "division": "Key Contribution • Hemchand Pandey",
                "title": "Member Onboarding & Support — Key Contribution Certificate (Hemchand Pandey)",
                "lead": "Hemchand Pandey",
                "conferredTo": "Hemchand Pandey",
                "year": 2025,
                "dateStr": "13 AUG 2025",
                "ts": 1755086400007,
                "priority": 1,
                "why": "Facilitated regional verification drives and mentorship onboarding for emerging editors.",
                "purpose": "Official key contribution certificate conferred solely to Hemchand Pandey for Member Onboarding & Support.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Hemchand Pandey",
                "hideRecipientPost": true,
                "issueDate": "20 AUG 2025"
        },
        {
                "refNo": "UK-CC-KC109-26",
                "wing": "core",
                "wingName": "Governance & Guild (Core Committee)",
                "division": "Key Contribution • Karanveer Rawat",
                "title": "FEA Office & Documentation Governance — Key Contribution Certificate (Karanveer Rawat)",
                "lead": "Karanveer Rawat",
                "conferredTo": "Karanveer Rawat",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600009,
                "priority": 1,
                "why": "Manages official Core Committee minutes, correspondence, and formal association circulars.",
                "purpose": "Official key contribution certificate conferred solely to Karanveer Rawat for FEA Office & Documentation Governance.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Karanveer Rawat",
                "hideRecipientPost": true,
                "issueDate": "17 DEC 2026"
        },
        {
                "refNo": "UK-CC-KC110-26",
                "wing": "core",
                "wingName": "Governance & Guild (Core Committee)",
                "division": "Key Contribution • Karanveer Rawat",
                "title": "All-Wing FEA Office Alignment — Key Contribution Certificate (Karanveer Rawat)",
                "lead": "Karanveer Rawat",
                "conferredTo": "Karanveer Rawat",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600010,
                "priority": 1,
                "why": "Streamlined official circular issuance and administrative communication across all 7 wings and the Executive Council.",
                "purpose": "Official key contribution certificate conferred solely to Karanveer Rawat for All-Wing FEA Office Alignment.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Karanveer Rawat",
                "hideRecipientPost": true,
                "issueDate": "18 DEC 2026"
        },
        {
                "refNo": "UK-ED-KC111-26",
                "wing": "editorial",
                "wingName": "Editorial Directorate (FEA-ED)",
                "division": "Key Contribution • Sarvesh Kushwaha",
                "title": "Exponential Network Growth — Key Contribution Certificate (Sarvesh Kushwaha)",
                "lead": "Sarvesh Kushwaha",
                "conferredTo": "Sarvesh Kushwaha",
                "year": 2025,
                "dateStr": "13 AUG 2025",
                "ts": 1755086400008,
                "priority": 1,
                "why": "Expanded FEA's network from 600 to 6,000 members in January 2025, scaled to 10,000 by December 2025, and surpassed 15,000+ active members by September 2026.",
                "purpose": "Official key contribution certificate conferred solely to Sarvesh Kushwaha for Exponential Network Growth.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Sarvesh Kushwaha",
                "hideRecipientPost": true,
                "issueDate": "12 DEC 2026"
        },
        {
                "refNo": "UK-ED-KC112-26",
                "wing": "editorial",
                "wingName": "Editorial Directorate (FEA-ED)",
                "division": "Key Contribution • Sarvesh Kushwaha",
                "title": "170 GB Resource Library — Key Contribution Certificate (Sarvesh Kushwaha)",
                "lead": "Sarvesh Kushwaha",
                "conferredTo": "Sarvesh Kushwaha",
                "year": 2025,
                "dateStr": "13 AUG 2025",
                "ts": 1755086400009,
                "priority": 1,
                "why": "Contributed his complete personal archive (170 GB of editing assets, LUTs, VFX packs, SFX libraries, and production workflows) to the association.",
                "purpose": "Official key contribution certificate conferred solely to Sarvesh Kushwaha for 170 GB Resource Library.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Sarvesh Kushwaha",
                "hideRecipientPost": true,
                "issueDate": "20 AUG 2025"
        },
        {
                "refNo": "UK-ED-KC113-26",
                "wing": "editorial",
                "wingName": "Editorial Directorate (FEA-ED)",
                "division": "Key Contribution • Raghavendra Negi",
                "title": "Studio Pipeline Coordination — Key Contribution Certificate (Raghavendra Negi)",
                "lead": "Raghavendra Negi",
                "conferredTo": "Raghavendra Negi",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600013,
                "priority": 1,
                "why": "Standardized multi-editor timeline handoffs and deputy editorial governance across Dehradun and Kumaon post-houses.",
                "purpose": "Official key contribution certificate conferred solely to Raghavendra Negi for Studio Pipeline Coordination.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Raghavendra Negi",
                "hideRecipientPost": true,
                "issueDate": "17 DEC 2026"
        },
        {
                "refNo": "UK-ED-KC114-26",
                "wing": "editorial",
                "wingName": "Editorial Directorate (FEA-ED)",
                "division": "Key Contribution • Raghavendra Negi",
                "title": "Editorial Quality Audits — Key Contribution Certificate (Raghavendra Negi)",
                "lead": "Raghavendra Negi",
                "conferredTo": "Raghavendra Negi",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600014,
                "priority": 1,
                "why": "Mentored emerging offline editors to meet feature and commercial delivery benchmarks.",
                "purpose": "Official key contribution certificate conferred solely to Raghavendra Negi for Editorial Quality Audits.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Raghavendra Negi",
                "hideRecipientPost": true,
                "issueDate": "18 DEC 2026"
        },
        {
                "refNo": "UK-ED-KC115-26",
                "wing": "editorial",
                "wingName": "Editorial Directorate (FEA-ED)",
                "division": "Key Contribution • Tanmay Pant",
                "title": "ACEScct & HDR Pipeline Architecture — Key Contribution Certificate (Tanmay Pant)",
                "lead": "Tanmay Pant",
                "conferredTo": "Tanmay Pant",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600015,
                "priority": 1,
                "why": "Designed end-to-end wide-gamut color workflows for regional features and OTT originals.",
                "purpose": "Official key contribution certificate conferred solely to Tanmay Pant for ACEScct & HDR Pipeline Architecture.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Tanmay Pant",
                "hideRecipientPost": true,
                "issueDate": "19 DEC 2026"
        },
        {
                "refNo": "UK-ED-KC116-26",
                "wing": "editorial",
                "wingName": "Editorial Directorate (FEA-ED)",
                "division": "Key Contribution • Tanmay Pant",
                "title": "Custom Show LUT Engineering — Key Contribution Certificate (Tanmay Pant)",
                "lead": "Tanmay Pant",
                "conferredTo": "Tanmay Pant",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600016,
                "priority": 1,
                "why": "Built camera-matched LUT libraries across ARRI, RED, and Sony RAW sensors.",
                "purpose": "Official key contribution certificate conferred solely to Tanmay Pant for Custom Show LUT Engineering.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Tanmay Pant",
                "hideRecipientPost": true,
                "issueDate": "20 DEC 2026"
        },
        {
                "refNo": "UK-ED-KC117-26",
                "wing": "editorial",
                "wingName": "Editorial Directorate (FEA-ED)",
                "division": "Key Contribution • Ritika Bisht",
                "title": "Multi-Camera Shot Matching — Key Contribution Certificate (Ritika Bisht)",
                "lead": "Ritika Bisht",
                "conferredTo": "Ritika Bisht",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600017,
                "priority": 1,
                "why": "Standardized primary exposure balancing and skin-tone isolation across commercial timelines.",
                "purpose": "Official key contribution certificate conferred solely to Ritika Bisht for Multi-Camera Shot Matching.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Ritika Bisht",
                "hideRecipientPost": true,
                "issueDate": "17 DEC 2026"
        },
        {
                "refNo": "UK-ED-KC118-26",
                "wing": "editorial",
                "wingName": "Editorial Directorate (FEA-ED)",
                "division": "Key Contribution • Ritika Bisht",
                "title": "Rec.709 Finishing Support — Key Contribution Certificate (Ritika Bisht)",
                "lead": "Ritika Bisht",
                "conferredTo": "Ritika Bisht",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600018,
                "priority": 1,
                "why": "Assisted senior DI colorists in maintaining consistent tonal continuity across episodes.",
                "purpose": "Official key contribution certificate conferred solely to Ritika Bisht for Rec.709 Finishing Support.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Ritika Bisht",
                "hideRecipientPost": true,
                "issueDate": "18 DEC 2026"
        },
        {
                "refNo": "UK-ED-KC119-26",
                "wing": "editorial",
                "wingName": "Editorial Directorate (FEA-ED)",
                "division": "Key Contribution • Deepak",
                "title": "Post-Production Workflow Design — Key Contribution Certificate (Deepak)",
                "lead": "Deepak",
                "conferredTo": "Deepak",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600019,
                "priority": 1,
                "why": "Streamlined data ingestion, edit-bay storage, and cross-department handoffs in Dehradun studios.",
                "purpose": "Official key contribution certificate conferred solely to Deepak for Post-Production Workflow Design.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Deepak",
                "hideRecipientPost": true,
                "issueDate": "19 DEC 2026"
        },
        {
                "refNo": "UK-ED-KC120-26",
                "wing": "editorial",
                "wingName": "Editorial Directorate (FEA-ED)",
                "division": "Key Contribution • Deepak",
                "title": "Technical Troubleshooting — Key Contribution Certificate (Deepak)",
                "lead": "Deepak",
                "conferredTo": "Deepak",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600020,
                "priority": 1,
                "why": "Resolved complex codec, frame-rate, and conform bottlenecks across high-pressure release slates.",
                "purpose": "Official key contribution certificate conferred solely to Deepak for Technical Troubleshooting.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Deepak",
                "hideRecipientPost": true,
                "issueDate": "20 DEC 2026"
        },
        {
                "refNo": "UK-GD-KC121-26",
                "wing": "creative",
                "wingName": "Creative Directorate (FEA-GD)",
                "division": "Key Contribution • Sneha Rana",
                "title": "Multi-Platform Campaign Execution — Key Contribution Certificate (Sneha Rana)",
                "lead": "Sneha Rana",
                "conferredTo": "Sneha Rana",
                "year": 2025,
                "dateStr": "13 AUG 2025",
                "ts": 1755086400010,
                "priority": 1,
                "why": "Directed digital poster rollouts, festival lookbooks, and promotional visual systems.",
                "purpose": "Official key contribution certificate conferred solely to Sneha Rana for Multi-Platform Campaign Execution.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Sneha Rana",
                "hideRecipientPost": true,
                "issueDate": "17 AUG 2025"
        },
        {
                "refNo": "UK-GD-KC122-26",
                "wing": "creative",
                "wingName": "Creative Directorate (FEA-GD)",
                "division": "Key Contribution • Sneha Rana",
                "title": "Creative Pipeline Coordination — Key Contribution Certificate (Sneha Rana)",
                "lead": "Sneha Rana",
                "conferredTo": "Sneha Rana",
                "year": 2025,
                "dateStr": "13 AUG 2025",
                "ts": 1755086400011,
                "priority": 1,
                "why": "Streamlined collaborative artist reviews across the Creative Directorate.",
                "purpose": "Official key contribution certificate conferred solely to Sneha Rana for Creative Pipeline Coordination.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Sneha Rana",
                "hideRecipientPost": true,
                "issueDate": "18 AUG 2025"
        },
        {
                "refNo": "UK-GD-KC123-26",
                "wing": "creative",
                "wingName": "Creative Directorate (FEA-GD)",
                "division": "Key Contribution • Harshit Kandpal",
                "title": "Procedural PBR Shader Libraries — Key Contribution Certificate (Harshit Kandpal)",
                "lead": "Harshit Kandpal",
                "conferredTo": "Harshit Kandpal",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600023,
                "priority": 1,
                "why": "Created physically accurate weathered surface materials and node shaders in Blender and Octane.",
                "purpose": "Official key contribution certificate conferred solely to Harshit Kandpal for Procedural PBR Shader Libraries.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Harshit Kandpal",
                "hideRecipientPost": true,
                "issueDate": "19 DEC 2026"
        },
        {
                "refNo": "UK-GD-KC124-26",
                "wing": "creative",
                "wingName": "Creative Directorate (FEA-GD)",
                "division": "Key Contribution • Harshit Kandpal",
                "title": "3D LookDev Standardization — Key Contribution Certificate (Harshit Kandpal)",
                "lead": "Harshit Kandpal",
                "conferredTo": "Harshit Kandpal",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600024,
                "priority": 1,
                "why": "Elevated tactile realism across 3D title sequences and virtual assets.",
                "purpose": "Official key contribution certificate conferred solely to Harshit Kandpal for 3D LookDev Standardization.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Harshit Kandpal",
                "hideRecipientPost": true,
                "issueDate": "20 DEC 2026"
        },
        {
                "refNo": "UK-SD-KC125-26",
                "wing": "audio",
                "wingName": "Audio & Sound Directorate (FEA-SD)",
                "division": "Key Contribution • Raghavendra Joshi",
                "title": "Theatrical Soundscape Architecture — Key Contribution Certificate (Raghavendra Joshi)",
                "lead": "Raghavendra Joshi",
                "conferredTo": "Raghavendra Joshi",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600025,
                "priority": 1,
                "why": "Designed layered ambient beds, cinematic impacts, and signature SFX for regional features.",
                "purpose": "Official key contribution certificate conferred solely to Raghavendra Joshi for Theatrical Soundscape Architecture.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Raghavendra Joshi",
                "hideRecipientPost": true,
                "issueDate": "17 DEC 2026"
        },
        {
                "refNo": "UK-SD-KC126-26",
                "wing": "audio",
                "wingName": "Audio & Sound Directorate (FEA-SD)",
                "division": "Key Contribution • Raghavendra Joshi",
                "title": "Pro Tools SFX Libraries — Key Contribution Certificate (Raghavendra Joshi)",
                "lead": "Raghavendra Joshi",
                "conferredTo": "Raghavendra Joshi",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600026,
                "priority": 1,
                "why": "Built curated Himalayan environmental sound packs for FEA-SD members.",
                "purpose": "Official key contribution certificate conferred solely to Raghavendra Joshi for Pro Tools SFX Libraries.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Raghavendra Joshi",
                "hideRecipientPost": true,
                "issueDate": "18 DEC 2026"
        },
        {
                "refNo": "UK-SD-KC127-26",
                "wing": "audio",
                "wingName": "Audio & Sound Directorate (FEA-SD)",
                "division": "Key Contribution • Devansh Nautiyal",
                "title": "Organic Foley Staging & Acoustic Sync — Key Contribution Certificate (Devansh Nautiyal)",
                "lead": "Devansh Nautiyal",
                "conferredTo": "Devansh Nautiyal",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600027,
                "priority": 1,
                "why": "Recorded frame-accurate footsteps, prop interactions, and natural mountain textures.",
                "purpose": "Official key contribution certificate conferred solely to Devansh Nautiyal for Organic Foley Staging & Acoustic Sync.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Devansh Nautiyal",
                "hideRecipientPost": true,
                "issueDate": "19 DEC 2026"
        },
        {
                "refNo": "UK-SD-KC128-26",
                "wing": "audio",
                "wingName": "Audio & Sound Directorate (FEA-SD)",
                "division": "Key Contribution • Devansh Nautiyal",
                "title": "Studio Foley Pit Standards — Key Contribution Certificate (Devansh Nautiyal)",
                "lead": "Devansh Nautiyal",
                "conferredTo": "Devansh Nautiyal",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600028,
                "priority": 1,
                "why": "Elevated physical sonic realism across Uttarakhand post-production.",
                "purpose": "Official key contribution certificate conferred solely to Devansh Nautiyal for Studio Foley Pit Standards.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Devansh Nautiyal",
                "hideRecipientPost": true,
                "issueDate": "20 DEC 2026"
        },
        {
                "refNo": "UK-SD-KC129-26",
                "wing": "audio",
                "wingName": "Audio & Sound Directorate (FEA-SD)",
                "division": "Key Contribution • Shreya Semwal",
                "title": "Location Dialogue Restoration & ADR — Key Contribution Certificate (Shreya Semwal)",
                "lead": "Shreya Semwal",
                "conferredTo": "Shreya Semwal",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600029,
                "priority": 1,
                "why": "Cleaned outdoor wind/noise artifacts using iZotope RX and integrated seamless ADR loops.",
                "purpose": "Official key contribution certificate conferred solely to Shreya Semwal for Location Dialogue Restoration & ADR.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Shreya Semwal",
                "hideRecipientPost": true,
                "issueDate": "17 DEC 2026"
        },
        {
                "refNo": "UK-SD-KC130-26",
                "wing": "audio",
                "wingName": "Audio & Sound Directorate (FEA-SD)",
                "division": "Key Contribution • Shreya Semwal",
                "title": "Vocal Clarity Standards — Key Contribution Certificate (Shreya Semwal)",
                "lead": "Shreya Semwal",
                "conferredTo": "Shreya Semwal",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600030,
                "priority": 1,
                "why": "Preserved natural actor performances recorded across challenging outdoor terrains.",
                "purpose": "Official key contribution certificate conferred solely to Shreya Semwal for Vocal Clarity Standards.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Shreya Semwal",
                "hideRecipientPost": true,
                "issueDate": "18 DEC 2026"
        },
        {
                "refNo": "UK-SD-KC131-26",
                "wing": "audio",
                "wingName": "Audio & Sound Directorate (FEA-SD)",
                "division": "Key Contribution • Manish Kandari",
                "title": "5.1 / 7.1 Theatrical Surround Mixing — Key Contribution Certificate (Manish Kandari)",
                "lead": "Manish Kandari",
                "conferredTo": "Manish Kandari",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600031,
                "priority": 1,
                "why": "Balanced dialogue, foley, SFX, and scores to -24 LKFS broadcast and cinema standards.",
                "purpose": "Official key contribution certificate conferred solely to Manish Kandari for 5.1 / 7.1 Theatrical Surround Mixing.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Manish Kandari",
                "hideRecipientPost": true,
                "issueDate": "19 DEC 2026"
        },
        {
                "refNo": "UK-SD-KC132-26",
                "wing": "audio",
                "wingName": "Audio & Sound Directorate (FEA-SD)",
                "division": "Key Contribution • Manish Kandari",
                "title": "Final Stem Mastering — Key Contribution Certificate (Manish Kandari)",
                "lead": "Manish Kandari",
                "conferredTo": "Manish Kandari",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600032,
                "priority": 1,
                "why": "Delivered multiplex-ready and OTT-compliant final audio mixes.",
                "purpose": "Official key contribution certificate conferred solely to Manish Kandari for Final Stem Mastering.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Manish Kandari",
                "hideRecipientPost": true,
                "issueDate": "20 DEC 2026"
        },
        {
                "refNo": "UK-SD-KC133-26",
                "wing": "audio",
                "wingName": "Audio & Sound Directorate (FEA-SD)",
                "division": "Key Contribution • Aarav Uniyal",
                "title": "Original Theatrical Background Scores — Key Contribution Certificate (Aarav Uniyal)",
                "lead": "Aarav Uniyal",
                "conferredTo": "Aarav Uniyal",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600033,
                "priority": 1,
                "why": "Composed orchestral and Garhwali-Kumaoni folk-hybrid scores for regional films.",
                "purpose": "Official key contribution certificate conferred solely to Aarav Uniyal for Original Theatrical Background Scores.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Aarav Uniyal",
                "hideRecipientPost": true,
                "issueDate": "17 DEC 2026"
        },
        {
                "refNo": "UK-SD-KC134-26",
                "wing": "audio",
                "wingName": "Audio & Sound Directorate (FEA-SD)",
                "division": "Key Contribution • Aarav Uniyal",
                "title": "Independent Composer Onboarding — Key Contribution Certificate (Aarav Uniyal)",
                "lead": "Aarav Uniyal",
                "conferredTo": "Aarav Uniyal",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600034,
                "priority": 1,
                "why": "Helped unite regional music producers under FEA-SD.",
                "purpose": "Official key contribution certificate conferred solely to Aarav Uniyal for Independent Composer Onboarding.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Aarav Uniyal",
                "hideRecipientPost": true,
                "issueDate": "18 DEC 2026"
        },
        {
                "refNo": "UK-SD-KC135-26",
                "wing": "audio",
                "wingName": "Audio & Sound Directorate (FEA-SD)",
                "division": "Key Contribution • Kanika Bahuguna",
                "title": "Broadcast & OTT Loudness Mastering — Key Contribution Certificate (Kanika Bahuguna)",
                "lead": "Kanika Bahuguna",
                "conferredTo": "Kanika Bahuguna",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600035,
                "priority": 1,
                "why": "Verified integrated LUFS, true-peak limits, and stem integrity for digital releases.",
                "purpose": "Official key contribution certificate conferred solely to Kanika Bahuguna for Broadcast & OTT Loudness Mastering.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Kanika Bahuguna",
                "hideRecipientPost": true,
                "issueDate": "19 DEC 2026"
        },
        {
                "refNo": "UK-SD-KC136-26",
                "wing": "audio",
                "wingName": "Audio & Sound Directorate (FEA-SD)",
                "division": "Key Contribution • Kanika Bahuguna",
                "title": "Streaming Audio Compliance — Key Contribution Certificate (Kanika Bahuguna)",
                "lead": "Kanika Bahuguna",
                "conferredTo": "Kanika Bahuguna",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600036,
                "priority": 1,
                "why": "Eliminated loudness rejection issues across YouTube cinema and OTT platforms.",
                "purpose": "Official key contribution certificate conferred solely to Kanika Bahuguna for Streaming Audio Compliance.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Kanika Bahuguna",
                "hideRecipientPost": true,
                "issueDate": "20 DEC 2026"
        },
        {
                "refNo": "UK-SD-KC137-26",
                "wing": "audio",
                "wingName": "Audio & Sound Directorate (FEA-SD)",
                "division": "Key Contribution • Siddharth Gairola",
                "title": "Dolby Atmos & 3D Spatial Audio Mixing — Key Contribution Certificate (Siddharth Gairola)",
                "lead": "Siddharth Gairola",
                "conferredTo": "Siddharth Gairola",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600037,
                "priority": 1,
                "why": "Engineered object-based surround mixes and binaural headphone fold-downs.",
                "purpose": "Official key contribution certificate conferred solely to Siddharth Gairola for Dolby Atmos & 3D Spatial Audio Mixing.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Siddharth Gairola",
                "hideRecipientPost": true,
                "issueDate": "17 DEC 2026"
        },
        {
                "refNo": "UK-SD-KC138-26",
                "wing": "audio",
                "wingName": "Audio & Sound Directorate (FEA-SD)",
                "division": "Key Contribution • Siddharth Gairola",
                "title": "Next-Gen Spatial Workflows — Key Contribution Certificate (Siddharth Gairola)",
                "lead": "Siddharth Gairola",
                "conferredTo": "Siddharth Gairola",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600038,
                "priority": 1,
                "why": "Introduced immersive audio positioning to Uttarakhand studios.",
                "purpose": "Official key contribution certificate conferred solely to Siddharth Gairola for Next-Gen Spatial Workflows.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Siddharth Gairola",
                "hideRecipientPost": true,
                "issueDate": "18 DEC 2026"
        },
        {
                "refNo": "UK-SD-KC139-26",
                "wing": "audio",
                "wingName": "Audio & Sound Directorate (FEA-SD)",
                "division": "Key Contribution • Yashika Dobhal",
                "title": "Multi-Track Location Sound & Timecode Sync — Key Contribution Certificate (Yashika Dobhal)",
                "lead": "Yashika Dobhal",
                "conferredTo": "Yashika Dobhal",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600039,
                "priority": 1,
                "why": "Captured clean production dialogue and jammed timecode on set for zero-drift edits.",
                "purpose": "Official key contribution certificate conferred solely to Yashika Dobhal for Multi-Track Location Sound & Timecode Sync.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Yashika Dobhal",
                "hideRecipientPost": true,
                "issueDate": "19 DEC 2026"
        },
        {
                "refNo": "UK-SD-KC140-26",
                "wing": "audio",
                "wingName": "Audio & Sound Directorate (FEA-SD)",
                "division": "Key Contribution • Yashika Dobhal",
                "title": "Field Recording Protocols — Key Contribution Certificate (Yashika Dobhal)",
                "lead": "Yashika Dobhal",
                "conferredTo": "Yashika Dobhal",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600040,
                "priority": 1,
                "why": "Standardized on-set mic placement and sound report logs.",
                "purpose": "Official key contribution certificate conferred solely to Yashika Dobhal for Field Recording Protocols.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Yashika Dobhal",
                "hideRecipientPost": true,
                "issueDate": "20 DEC 2026"
        },
        {
                "refNo": "UK-VX-KC141-26",
                "wing": "vfx",
                "wingName": "VFX, CGI & Motion Directorate (FEA-VX)",
                "division": "Key Contribution • Prashant",
                "title": "Theatrical Opening Title Animation — Key Contribution Certificate (Prashant)",
                "lead": "Prashant",
                "conferredTo": "Prashant",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600041,
                "priority": 1,
                "why": "Directed high-impact 2D/3D title sequences and kinetic motion packages under FEA-VX.",
                "purpose": "Official key contribution certificate conferred solely to Prashant for Theatrical Opening Title Animation.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Prashant",
                "hideRecipientPost": true,
                "issueDate": "17 DEC 2026"
        },
        {
                "refNo": "UK-VX-KC142-26",
                "wing": "vfx",
                "wingName": "VFX, CGI & Motion Directorate (FEA-VX)",
                "division": "Key Contribution • Prashant",
                "title": "Keyframe Choreography Standards — Key Contribution Certificate (Prashant)",
                "lead": "Prashant",
                "conferredTo": "Prashant",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600042,
                "priority": 1,
                "why": "Mentored motion artists on smooth graph-editor easing and visual rhythm.",
                "purpose": "Official key contribution certificate conferred solely to Prashant for Keyframe Choreography Standards.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Prashant",
                "hideRecipientPost": true,
                "issueDate": "18 DEC 2026"
        },
        {
                "refNo": "UK-VX-KC143-26",
                "wing": "vfx",
                "wingName": "VFX, CGI & Motion Directorate (FEA-VX)",
                "division": "Key Contribution • Arjun Bisht",
                "title": "3D CGI Asset & Environment Production — Key Contribution Certificate (Arjun Bisht)",
                "lead": "Arjun Bisht",
                "conferredTo": "Arjun Bisht",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600043,
                "priority": 1,
                "why": "Built photorealistic 3D models, volumetric scenes, and CGI shots in Blender and Unreal.",
                "purpose": "Official key contribution certificate conferred solely to Arjun Bisht for 3D CGI Asset & Environment Production.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Arjun Bisht",
                "hideRecipientPost": true,
                "issueDate": "19 DEC 2026"
        },
        {
                "refNo": "UK-VX-KC144-26",
                "wing": "vfx",
                "wingName": "VFX, CGI & Motion Directorate (FEA-VX)",
                "division": "Key Contribution • Arjun Bisht",
                "title": "CGI Pipeline Mentorship — Key Contribution Certificate (Arjun Bisht)",
                "lead": "Arjun Bisht",
                "conferredTo": "Arjun Bisht",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600044,
                "priority": 1,
                "why": "Trained regional artists in 3D scene optimization and rendering.",
                "purpose": "Official key contribution certificate conferred solely to Arjun Bisht for CGI Pipeline Mentorship.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Arjun Bisht",
                "hideRecipientPost": true,
                "issueDate": "20 DEC 2026"
        },
        {
                "refNo": "UK-VX-KC145-26",
                "wing": "vfx",
                "wingName": "VFX, CGI & Motion Directorate (FEA-VX)",
                "division": "Key Contribution • Keshav Rawat",
                "title": "Sub-Pixel 3D Camera Matchmove — Key Contribution Certificate (Keshav Rawat)",
                "lead": "Keshav Rawat",
                "conferredTo": "Keshav Rawat",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600045,
                "priority": 1,
                "why": "Solved complex handheld camera tracks and planar inserts in SynthEyes and Mocha Pro.",
                "purpose": "Official key contribution certificate conferred solely to Keshav Rawat for Sub-Pixel 3D Camera Matchmove.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Keshav Rawat",
                "hideRecipientPost": true,
                "issueDate": "17 DEC 2026"
        },
        {
                "refNo": "UK-VX-KC146-26",
                "wing": "vfx",
                "wingName": "VFX, CGI & Motion Directorate (FEA-VX)",
                "division": "Key Contribution • Keshav Rawat",
                "title": "VFX Tracking Precision — Key Contribution Certificate (Keshav Rawat)",
                "lead": "Keshav Rawat",
                "conferredTo": "Keshav Rawat",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600046,
                "priority": 1,
                "why": "Enabled seamless 3D CGI and set-extension locking on live-action plates.",
                "purpose": "Official key contribution certificate conferred solely to Keshav Rawat for VFX Tracking Precision.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Keshav Rawat",
                "hideRecipientPost": true,
                "issueDate": "18 DEC 2026"
        },
        {
                "refNo": "UK-VX-KC147-26",
                "wing": "vfx",
                "wingName": "VFX, CGI & Motion Directorate (FEA-VX)",
                "division": "Key Contribution • Vikrant Rawat",
                "title": "Senior Nuke Node Compositing — Key Contribution Certificate (Vikrant Rawat)",
                "lead": "Vikrant Rawat",
                "conferredTo": "Vikrant Rawat",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600047,
                "priority": 1,
                "why": "Integrated multi-pass CG renders, chroma-key plates, and atmospheric depth into final shots.",
                "purpose": "Official key contribution certificate conferred solely to Vikrant Rawat for Senior Nuke Node Compositing.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Vikrant Rawat",
                "hideRecipientPost": true,
                "issueDate": "19 DEC 2026"
        },
        {
                "refNo": "UK-VX-KC148-26",
                "wing": "vfx",
                "wingName": "VFX, CGI & Motion Directorate (FEA-VX)",
                "division": "Key Contribution • Vikrant Rawat",
                "title": "Compositing Quality Benchmarks — Key Contribution Certificate (Vikrant Rawat)",
                "lead": "Vikrant Rawat",
                "conferredTo": "Vikrant Rawat",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600048,
                "priority": 1,
                "why": "Standardized ACES color-managed Nuke scripts across FEA-VX.",
                "purpose": "Official key contribution certificate conferred solely to Vikrant Rawat for Compositing Quality Benchmarks.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Vikrant Rawat",
                "hideRecipientPost": true,
                "issueDate": "20 DEC 2026"
        },
        {
                "refNo": "UK-VX-KC149-26",
                "wing": "vfx",
                "wingName": "VFX, CGI & Motion Directorate (FEA-VX)",
                "division": "Key Contribution • Tanya Bisht",
                "title": "Frame-Accurate Rotoscoping & Wire Removal — Key Contribution Certificate (Tanya Bisht)",
                "lead": "Tanya Bisht",
                "conferredTo": "Tanya Bisht",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600049,
                "priority": 1,
                "why": "Led Silhouette roto mattes, rig clean-ups, and invisible clean-plate reconstruction.",
                "purpose": "Official key contribution certificate conferred solely to Tanya Bisht for Frame-Accurate Rotoscoping & Wire Removal.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Tanya Bisht",
                "hideRecipientPost": true,
                "issueDate": "17 DEC 2026"
        },
        {
                "refNo": "UK-VX-KC150-26",
                "wing": "vfx",
                "wingName": "VFX, CGI & Motion Directorate (FEA-VX)",
                "division": "Key Contribution • Tanya Bisht",
                "title": "Clean-Plate Prep Workflows — Key Contribution Certificate (Tanya Bisht)",
                "lead": "Tanya Bisht",
                "conferredTo": "Tanya Bisht",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600050,
                "priority": 1,
                "why": "Delivered hair-detail mattes for complex compositing shots.",
                "purpose": "Official key contribution certificate conferred solely to Tanya Bisht for Clean-Plate Prep Workflows.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Tanya Bisht",
                "hideRecipientPost": true,
                "issueDate": "18 DEC 2026"
        },
        {
                "refNo": "UK-VX-KC151-26",
                "wing": "vfx",
                "wingName": "VFX, CGI & Motion Directorate (FEA-VX)",
                "division": "Key Contribution • Harshita Negi",
                "title": "Ethical AI Visual & ComfyUI Workflows — Key Contribution Certificate (Harshita Negi)",
                "lead": "Harshita Negi",
                "conferredTo": "Harshita Negi",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600051,
                "priority": 1,
                "why": "Integrated neural upscaling, AI pre-viz, and assisted roto into modern VFX pipelines.",
                "purpose": "Official key contribution certificate conferred solely to Harshita Negi for Ethical AI Visual & ComfyUI Workflows.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Harshita Negi",
                "hideRecipientPost": true,
                "issueDate": "19 DEC 2026"
        },
        {
                "refNo": "UK-VX-KC152-26",
                "wing": "vfx",
                "wingName": "VFX, CGI & Motion Directorate (FEA-VX)",
                "division": "Key Contribution • Harshita Negi",
                "title": "AI Tool Benchmarking — Key Contribution Certificate (Harshita Negi)",
                "lead": "Harshita Negi",
                "conferredTo": "Harshita Negi",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600052,
                "priority": 1,
                "why": "Trained FEA-VX members on responsible generative visual tools.",
                "purpose": "Official key contribution certificate conferred solely to Harshita Negi for AI Tool Benchmarking.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Harshita Negi",
                "hideRecipientPost": true,
                "issueDate": "20 DEC 2026"
        },
        {
                "refNo": "UK-VX-KC153-26",
                "wing": "vfx",
                "wingName": "VFX, CGI & Motion Directorate (FEA-VX)",
                "division": "Key Contribution • Nitin Bhatt",
                "title": "Procedural Houdini FX Simulations — Key Contribution Certificate (Nitin Bhatt)",
                "lead": "Nitin Bhatt",
                "conferredTo": "Nitin Bhatt",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600053,
                "priority": 1,
                "why": "Created realistic mountain mist, snow, fire, and particle simulations for cinema.",
                "purpose": "Official key contribution certificate conferred solely to Nitin Bhatt for Procedural Houdini FX Simulations.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Nitin Bhatt",
                "hideRecipientPost": true,
                "issueDate": "17 DEC 2026"
        },
        {
                "refNo": "UK-VX-KC154-26",
                "wing": "vfx",
                "wingName": "VFX, CGI & Motion Directorate (FEA-VX)",
                "division": "Key Contribution • Nitin Bhatt",
                "title": "Dynamic FX Caching — Key Contribution Certificate (Nitin Bhatt)",
                "lead": "Nitin Bhatt",
                "conferredTo": "Nitin Bhatt",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600054,
                "priority": 1,
                "why": "Optimized VDB simulation pipelines for studio workstations.",
                "purpose": "Official key contribution certificate conferred solely to Nitin Bhatt for Dynamic FX Caching.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Nitin Bhatt",
                "hideRecipientPost": true,
                "issueDate": "18 DEC 2026"
        },
        {
                "refNo": "UK-VX-KC155-26",
                "wing": "vfx",
                "wingName": "VFX, CGI & Motion Directorate (FEA-VX)",
                "division": "Key Contribution • Saurav Joshi",
                "title": "HDRI CG Lighting & ACES LookDev — Key Contribution Certificate (Saurav Joshi)",
                "lead": "Saurav Joshi",
                "conferredTo": "Saurav Joshi",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600055,
                "priority": 1,
                "why": "Matched on-set HDRI lighting probes with 3D renders for photorealistic integration.",
                "purpose": "Official key contribution certificate conferred solely to Saurav Joshi for HDRI CG Lighting & ACES LookDev.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Saurav Joshi",
                "hideRecipientPost": true,
                "issueDate": "19 DEC 2026"
        },
        {
                "refNo": "UK-VX-KC156-26",
                "wing": "vfx",
                "wingName": "VFX, CGI & Motion Directorate (FEA-VX)",
                "division": "Key Contribution • Saurav Joshi",
                "title": "Render Pass Optimization — Key Contribution Certificate (Saurav Joshi)",
                "lead": "Saurav Joshi",
                "conferredTo": "Saurav Joshi",
                "year": 2026,
                "dateStr": "13 DEC 2026",
                "ts": 1765617600056,
                "priority": 1,
                "why": "Streamlined multi-AOV lighting deliverables for Nuke compositors.",
                "purpose": "Official key contribution certificate conferred solely to Saurav Joshi for Render Pass Optimization.",
                "createdByWing": "Core Committee",
                "isPersonContribution": true,
                "strictOwner": "Saurav Joshi",
                "hideRecipientPost": true,
                "issueDate": "20 DEC 2026"
        }
];
    function getCombinedRecords() {
        return [...PERSON_CONTRIBUTION_CERTIFICATES, ...customRecords, ...baseRecords]
            .map(applyCertOverride)
            .filter(r => r && !r.deleted && Number(r.ts || 0) <= TODAY_END_TS)
            .map(enforceSarveshOnlyNetworkUnification);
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
        const solePerson = rec.isPersonContribution ? (rec.lead || rec.conferredTo) : (rec.conferredTo || rec.lead || "Film Editor's Association (FEA), Uttarakhand");
        const recipientName = String(solePerson).toUpperCase();
        setTxt("cert-modal-id", `Ref. No.: ${rec.refNo}`);
        setTxt("cert-modal-year", `Date Conferred: ${rec.dateStr}`);
        setTxt("cert-modal-recipient", recipientName);
        setTxt("cert-modal-division", `${rec.wingName} • ${rec.division}`);
        setTxt("cert-modal-subject", `SUBJECT: ${rec.title.toUpperCase()}`);
        setTxt("cert-modal-intro", `This official certificate is conferred exclusively to ${solePerson} for their key contribution under ${rec.wingName}.`);
        setTxt("cert-modal-ledby", solePerson);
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
            onValue(ref(db, "fea_2026_cert_overrides"), (snap) => {
                certOverridesMap = snap.val() || {};
                localStorage.setItem(LOCAL_CERT_OVERRIDES_KEY, JSON.stringify(certOverridesMap));
                populateDivisions();
                render();
            });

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
