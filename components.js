// components.js — Shared Header, Footer, About Us Modal & Join FEA Modal
(function () {
    const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

    function activeClass(page) {
        return currentPage === page ? ' class="active"' : '';
    }
    function utilActiveClass(page) {
        return currentPage === page ? ' fea-util-pill active' : ' fea-util-pill';
    }
    function navActiveClass(page) {
        return currentPage === page ? ' class="active"' : '';
    }


    const mobileTabs = [
        ['index.html', 'Home'],
        ['board.html', 'Council'],
        ['notices.html', 'Notices'],
['voting.html', 'Voting'],
        ['certifications.html', 'Certs'],
        ['verify.html', 'Verify'],
        ['charter.html', 'Charter'],
['admin.html', 'Admin']
    ];
    const mobileStripHTML = '<div class="fea-mobile-nav-strip" aria-label="Quick Mobile Navigation">' +
        mobileTabs.map(([href, label]) => '<a href="' + href + '"' + (currentPage === href ? ' class="active"' : '') + '>' + label + '</a>').join('') +
        '</div>';

    const headerHTML = `
<header>
<a href="index.html" class="logo-link">
        <img src="1000021500-modified.png" onerror="if(!this.dataset.triedJpg){this.dataset.triedJpg='1';this.src='1000021500-modified.jpg';}" alt="FEA Logo" class="header-logo-img">
        <div class="logo">FEA <span>Uttarakhand</span></div>
    </a>
    <div class="menu-toggle" id="mobile-menu">
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
    </div>
    ${mobileStripHTML}
    <nav class="nav-container">
        <ul class="nav-links">
            <li><a href="index.html"${navActiveClass('index.html')}>Home</a></li>
            <li><a href="#" class="about-trigger" data-type="about">About Us</a></li>
            <li><a href="board.html"${navActiveClass('board.html')}>Executive Council</a></li>
            <li><a href="notices.html"${navActiveClass('notices.html')}>Notices</a></li>
<li><a href="voting.html"${navActiveClass('voting.html')}>Voting 2026</a></li>
            <li><a href="verify.html"${navActiveClass('verify.html')}>Verify</a></li>
<li><a href="charter.html"${navActiveClass('charter.html')}>Rules &amp; Charter</a></li>
            <li><a href="admin.html"${navActiveClass('admin.html')}>Admin Portal</a></li>
        </ul>
    </nav>
</header>`;

    const modalsHTML = `
<!-- About Us Modal -->
<div id="about-modal" class="modal-overlay">
    <div class="modal-content" style="text-align: center;">
        <span class="close-btn" id="close-about-modal">×</span>
        <div class="modal-header">
            <h2 id="about-modal-title">Title</h2>
            <div class="divider" style="margin-bottom: 20px;"></div>
        </div>
        <div class="modal-body">
            <p id="about-modal-desc" class="main-desc">Details will appear here...</p>
        </div>
    </div>
</div>

<!-- Join FEA Modal -->
<div id="join-modal" class="modal-overlay">
    <div class="modal-content glass-panel" style="text-align: center;">
        <span class="close-btn" id="close-join-modal">×</span>
        <div class="modal-header">
            <h2>Join FEA Uttarakhand</h2>
            <p style="color: var(--accent-gold); font-size: 0.9rem; margin-top: 5px;">Become a part of the state's largest post-production community.</p>
            <div class="divider" style="margin-bottom: 20px;"></div>
        </div>
        <div class="modal-body">
            <form id="join-form" action="https://formspree.io/f/mdeeelgj" method="POST" style="display: flex; flex-direction: column; gap: 14px; text-align: left;">
                <div class="join-form-row">
                    <input type="text" name="name" placeholder="Full Name *" required class="glass-input">
                    <input type="email" name="email" placeholder="Email Address *" required class="glass-input">
                </div>

                <div class="join-form-row">
                    <select name="district" required class="glass-input">
                        <option value="" disabled selected>Select District *</option>
                        <option value="Almora">Almora</option>
                        <option value="Bageshwar">Bageshwar</option>
                        <option value="Chamoli">Chamoli</option>
                        <option value="Champawat">Champawat</option>
                        <option value="Dehradun">Dehradun</option>
                        <option value="Haridwar">Haridwar</option>
                        <option value="Nainital">Nainital</option>
                        <option value="Pauri Garhwal">Pauri Garhwal</option>
                        <option value="Pithoragarh">Pithoragarh</option>
                        <option value="Rudraprayag">Rudraprayag</option>
                        <option value="Tehri Garhwal">Tehri Garhwal</option>
                        <option value="Udham Singh Nagar">Udham Singh Nagar</option>
                        <option value="Uttarkashi">Uttarkashi</option>
                        <option value="Other">Other</option>
                    </select>

                    <select name="experience" required class="glass-input">
                        <option value="" disabled selected>Years of Experience *</option>
                        <option value="Student / Fresher">Student / Fresher</option>
                        <option value="1-2 Years">1–2 Years</option>
                        <option value="3-5 Years">3–5 Years</option>
                        <option value="5+ Years">5+ Years</option>
                    </select>
                </div>

                <div>
                    <select name="role" required class="glass-input">
                        <option value="General Member" selected>General Member</option>
                    </select>
                </div>

                <div>
                    <label class="join-field-label">Primary Software / Tools</label>
                    <div class="join-tools-grid">
                        <label class="join-tool-chip"><input type="checkbox" name="tools[]" value="Premiere Pro"><span>Premiere Pro</span></label>
                        <label class="join-tool-chip"><input type="checkbox" name="tools[]" value="DaVinci Resolve"><span>DaVinci Resolve</span></label>
                        <label class="join-tool-chip"><input type="checkbox" name="tools[]" value="After Effects"><span>After Effects</span></label>
                        <label class="join-tool-chip"><input type="checkbox" name="tools[]" value="Nuke"><span>Nuke</span></label>
                        <label class="join-tool-chip"><input type="checkbox" name="tools[]" value="Photoshop"><span>Photoshop</span></label>
                        <label class="join-tool-chip"><input type="checkbox" name="tools[]" value="Illustrator"><span>Illustrator</span></label>
                        <label class="join-tool-chip"><input type="checkbox" name="tools[]" value="Blender"><span>Blender</span></label>
                        <label class="join-tool-chip"><input type="checkbox" name="tools[]" value="Other"><span>Other</span></label>
                    </div>
                </div>

                <input type="url" name="portfolio" placeholder="Portfolio / Reel Link (Optional)" class="glass-input">

                <textarea name="bio" rows="2" required class="glass-input" placeholder="Short Bio / Reason for Joining — What do you specialize in or how would you like to contribute? *" style="resize: vertical;"></textarea>

                <label class="join-declaration">
                    <input type="checkbox" name="declaration" value="Agreed" required>
                    <span>I confirm my details are accurate and agree to abide by the FEA Uttarakhand Code of Conduct.</span>
                </label>

                <button type="submit" class="glass-btn">Submit Application</button>
            </form>
        </div>
    </div>
</div>`;

    const footerHTML = `
<footer>
    <div class="fea-pinned-footer-inner">
        <div class="fea-footer-brand">
            <span class="fea-footer-badge">ESTD. 2021</span>
            <div class="footer-logo"><span class="highlight">FEA</span> UTTARAKHAND</div>
            <span class="fea-footer-sep">•</span>
            <span class="fea-footer-addr">📍 Sahastradhara Road, Dehradun, UK 248013</span>
        </div>
        <div class="fea-footer-links">
            <a href="mailto:fea.uttarakhand@gmail.com" class="fea-footer-mail">✉ fea.uttarakhand@gmail.com</a>
        </div>
        <div class="fea-footer-copy">© 2021–2026 Film Editor's Association, Uttarakhand</div>
    </div>
</footer>`;

    const headerMount = document.getElementById('site-header');
    if (headerMount) headerMount.outerHTML = headerHTML;

    const modalsMount = document.getElementById('site-modals');
    if (modalsMount) modalsMount.outerHTML = modalsHTML;

    const footerMount = document.getElementById('site-footer');
    if (footerMount) footerMount.outerHTML = footerHTML;
})();
(function initMobileDropdowns() {
  const run = () => {
    document.querySelectorAll(".fea-drop-btn").forEach((btn) => {
        if (btn.dataset.mobileBound) return;
        btn.dataset.mobileBound = "1";
        btn.addEventListener("click", (e) => {
            if (window.innerWidth <= 980) {
                e.preventDefault();
                e.stopPropagation();
                const parent = btn.closest(".fea-nav-dropdown");
                if (parent) {
                    parent.classList.toggle("open");
                }
            }
        });
    });
};
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  setTimeout(run, 150);
})();


(function syncFeaHeaderOffset() {
  function applyOffset() {
    var hdr = document.querySelector("header");
    if (!hdr) return;
    var h = Math.ceil(hdr.getBoundingClientRect().height || 60);
    var tabBar = document.getElementById("fea-mobile-tab-bar");
    if (tabBar && window.innerWidth <= 980) {
      h += Math.ceil(tabBar.getBoundingClientRect().height || 46);
    }
    document.documentElement.style.setProperty("--fea-header-height", h + "px");
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyOffset);
  } else {
    applyOffset();
  }
  window.addEventListener("load", applyOffset);
  window.addEventListener("resize", applyOffset);
  setTimeout(applyOffset, 120);
})();


(function ensureFeaAboutModalWorks() {
  const ABOUT_MAP = {
    intro: {
      title: "History & Introduction — Full Overview",
      desc: "<div style=\"text-align:left;max-height:66vh;overflow-y:auto;padding-right:6px;display:flex;flex-direction:column;gap:12px;\"><div style=\"background:#fffbeb;border:1.5px solid #d4af37;border-left:5px solid #b45309;border-radius:12px;padding:16px 18px;width:100%;box-sizing:border-box;\"><div style=\"font-size:0.78rem;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:#92400e;margin-bottom:8px;\">About FEA Uttarakhand</div><p style=\"margin:0;line-height:1.72;color:#0f172a;font-size:0.88rem;\">Established in 2021 with its office on Sahastradhara Road, Dehradun, the Film Editor's Association (FEA), Uttarakhand is the state's dedicated guild for post-production and visual artists. It connects editors, colorists, graphic designers, sound engineers, and VFX/CGI specialists across all 13 districts of Garhwal and Kumaon. The association works to protect on-screen credits, encourage fair studio compensation, and establish clear milestone and delivery standards. Through verified member credentials and an offline-safe registry, studios and production houses can authenticate talent with confidence. Its structure brings together the Executive Council, Core Committee, and specialized directorates under a unified governance charter. From narrative offline cuts and DI finishing to theatrical key art, spatial audio, and 3D pipelines, FEA supports regional and independent cinema. The guild also hosts technical workshops, archival sharing, and community reviews so emerging creators can grow alongside seasoned leads. With transparent notices and role-based administration, FEA Uttarakhand keeps statewide operations accountable and future-ready.</p></div><div style=\"display:flex;flex-direction:column;gap:12px;\"><div style=\"background:#fefcf5;border:1.5px solid #d4af37;border-left:5px solid #0d3b4c;border-radius:12px;padding:15px 18px;width:100%;box-sizing:border-box;box-shadow:0 6px 18px rgba(15,23,42,0.08);\"><div style=\"font-size:0.92rem;font-weight:800;color:#0d3b4c;letter-spacing:0.4px;margin-bottom:6px;\">Mission</div><div style=\"font-size:0.86rem;line-height:1.62;color:#1e293b;\">Safeguard creator rights, enforce fair studio compensation and milestone agreements, protect on-screen credits, and expand technical mentorship across Uttarakhand.</div></div><div style=\"background:#fefcf5;border:1.5px solid #d4af37;border-left:5px solid #0d3b4c;border-radius:12px;padding:15px 18px;width:100%;box-sizing:border-box;box-shadow:0 6px 18px rgba(15,23,42,0.08);\"><div style=\"font-size:0.92rem;font-weight:800;color:#0d3b4c;letter-spacing:0.4px;margin-bottom:6px;\">Vision</div><div style=\"font-size:0.86rem;line-height:1.62;color:#1e293b;\">Build Uttarakhand into a premier hub for post-production, DI color grading, key-art design, spatial audio, and VFX/CGI craft rooted in regional storytelling.</div></div><div data-fea-page-target=\"board.html\" role=\"button\" tabindex=\"0\" style=\"background:#fefcf5;border:1.5px solid #d4af37;border-left:5px solid #0d3b4c;border-radius:12px;padding:15px 18px;width:100%;box-sizing:border-box;box-shadow:0 6px 18px rgba(15,23,42,0.08);cursor:pointer;\"><div style=\"font-size:0.92rem;font-weight:800;color:#0d3b4c;letter-spacing:0.4px;margin-bottom:6px;\">Executive Council <span style=\"color:#64748b;opacity:0.72;font-size:0.75rem;font-weight:500;font-style:italic;\">(Click to view full details)</span></div><div style=\"font-size:0.86rem;line-height:1.62;color:#1e293b;\">Led by Chairperson Shivani Joshi and Vice Chairperson Sarvesh Kushwaha alongside council directors, aligning policy, member standards, outreach, and cross-wing coordination.</div></div></div><div style=\"font-size:0.78rem;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:#0d3b4c;margin:6px 0 0;padding:6px 12px;background:#eef6f8;border:1px solid #99c2ce;border-radius:8px;display:inline-block;align-self:flex-start;\">Directorates &amp; Wings</div><div style=\"display:flex;flex-direction:column;gap:12px;\"><div data-fea-dir-target=\"video-editing\" role=\"button\" tabindex=\"0\" style=\"background:#ffffff;border:1.5px solid #e2e8f0;border-left:4px solid #c59b27;border-radius:12px;padding:14px 18px;width:100%;box-sizing:border-box;box-shadow:0 4px 14px rgba(15,23,42,0.06);cursor:pointer;transition:transform 0.16s ease,box-shadow 0.16s ease;\"><div style=\"font-size:0.9rem;font-weight:800;color:#0f172a;letter-spacing:0.3px;margin-bottom:5px;\">Editorial Directorate</div><div style=\"font-size:0.84rem;line-height:1.6;color:#334155;\">The Editorial Directorate shapes raw camera footage into narrative feature cuts, trailers, promos, and documentary films. It manages proxy workflows, multi-cam syncing, timeline versioning, and DI color grading. It also handles timeline conform, delivery QC checks, and shared editing resources. <span style=\"color:#64748b;opacity:0.72;font-size:0.78rem;font-style:italic;\">(Click to view full details)</span></div></div><div data-fea-dir-target=\"editing-craft\" role=\"button\" tabindex=\"0\" style=\"background:#ffffff;border:1.5px solid #e2e8f0;border-left:4px solid #c59b27;border-radius:12px;padding:14px 18px;width:100%;box-sizing:border-box;box-shadow:0 4px 14px rgba(15,23,42,0.06);cursor:pointer;transition:transform 0.16s ease,box-shadow 0.16s ease;\"><div style=\"font-size:0.9rem;font-weight:800;color:#0f172a;letter-spacing:0.3px;margin-bottom:5px;\">Editing Craft Directorate</div><div style=\"font-size:0.84rem;line-height:1.6;color:#334155;\">The Editing Craft Directorate focuses on narrative pacing, rhythm assembly, DI color finishing, and look development. It manages EDL/XML conform roundtrips, promo cutdowns, and audio/title sync integration. It also ensures clean master exports before final theatrical or digital release. <span style=\"color:#64748b;opacity:0.72;font-size:0.78rem;font-style:italic;\">(Click to view full details)</span></div></div><div data-fea-dir-target=\"audio-sound\" role=\"button\" tabindex=\"0\" style=\"background:#ffffff;border:1.5px solid #e2e8f0;border-left:4px solid #c59b27;border-radius:12px;padding:14px 18px;width:100%;box-sizing:border-box;box-shadow:0 4px 14px rgba(15,23,42,0.06);cursor:pointer;transition:transform 0.16s ease,box-shadow 0.16s ease;\"><div style=\"font-size:0.9rem;font-weight:800;color:#0f172a;letter-spacing:0.3px;margin-bottom:5px;\">Audio &amp; Sound Directorate</div><div style=\"font-size:0.84rem;line-height:1.6;color:#334155;\">The Audio &amp; Sound Directorate handles location sound capture, timecode sync, dialogue cleanup, and ADR recording. It creates layered soundscapes, organic foley effects, and original background scores for regional cinema. It also delivers surround mixing, spatial audio, and loudness-compliant mastering. <span style=\"color:#64748b;opacity:0.72;font-size:0.78rem;font-style:italic;\">(Click to view full details)</span></div></div><div data-fea-dir-target=\"cinematics-dir\" role=\"button\" tabindex=\"0\" style=\"background:#ffffff;border:1.5px solid #e2e8f0;border-left:4px solid #c59b27;border-radius:12px;padding:14px 18px;width:100%;box-sizing:border-box;box-shadow:0 4px 14px rgba(15,23,42,0.06);cursor:pointer;transition:transform 0.16s ease,box-shadow 0.16s ease;\"><div style=\"font-size:0.9rem;font-weight:800;color:#0f172a;letter-spacing:0.3px;margin-bottom:5px;\">Cinematics Directorate</div><div style=\"font-size:0.84rem;line-height:1.6;color:#334155;\">The Cinematics Directorate guides visual framing, shot composition, camera blocking, and scene flow. It develops storyboards, pre-visualization animatics, and 3D virtual stage layouts before principal photography. It aligns visual storytelling intent across camera and post teams. <span style=\"color:#64748b;opacity:0.72;font-size:0.78rem;font-style:italic;\">(Click to view full details)</span></div></div><div data-fea-dir-target=\"vfx-dir\" role=\"button\" tabindex=\"0\" style=\"background:#ffffff;border:1.5px solid #e2e8f0;border-left:4px solid #c59b27;border-radius:12px;padding:14px 18px;width:100%;box-sizing:border-box;box-shadow:0 4px 14px rgba(15,23,42,0.06);cursor:pointer;transition:transform 0.16s ease,box-shadow 0.16s ease;\"><div style=\"font-size:0.9rem;font-weight:800;color:#0f172a;letter-spacing:0.3px;margin-bottom:5px;\">VFX Directorate</div><div style=\"font-size:0.84rem;line-height:1.6;color:#334155;\">The VFX Directorate handles camera matchmove, planar tracking, rotoscoping, wire removal, and clean-plate prep. It integrates 3D renders, set extensions, and live-action plates through node-based compositing. It also applies AI-assisted visual and upscaling workflows. <span style=\"color:#64748b;opacity:0.72;font-size:0.78rem;font-style:italic;\">(Click to view full details)</span></div></div><div data-fea-dir-target=\"cgi-dir\" role=\"button\" tabindex=\"0\" style=\"background:#ffffff;border:1.5px solid #e2e8f0;border-left:4px solid #c59b27;border-radius:12px;padding:14px 18px;width:100%;box-sizing:border-box;box-shadow:0 4px 14px rgba(15,23,42,0.06);cursor:pointer;transition:transform 0.16s ease,box-shadow 0.16s ease;\"><div style=\"font-size:0.9rem;font-weight:800;color:#0f172a;letter-spacing:0.3px;margin-bottom:5px;\">CGI Directorate</div><div style=\"font-size:0.84rem;line-height:1.6;color:#334155;\">The CGI Directorate builds 3D models, digital environments, PBR textures, and procedural shaders. It creates smoke, fire, snow, and particle simulations alongside HDRI lighting and look-development. It delivers clean CG passes ready for compositing integration. <span style=\"color:#64748b;opacity:0.72;font-size:0.78rem;font-style:italic;\">(Click to view full details)</span></div></div><div data-fea-dir-target=\"motion-dir\" role=\"button\" tabindex=\"0\" style=\"background:#ffffff;border:1.5px solid #e2e8f0;border-left:4px solid #c59b27;border-radius:12px;padding:14px 18px;width:100%;box-sizing:border-box;box-shadow:0 4px 14px rgba(15,23,42,0.06);cursor:pointer;transition:transform 0.16s ease,box-shadow 0.16s ease;\"><div style=\"font-size:0.9rem;font-weight:800;color:#0f172a;letter-spacing:0.3px;margin-bottom:5px;\">Motion Directorate</div><div style=\"font-size:0.84rem;line-height:1.6;color:#334155;\">The Motion Directorate designs animated opening titles, kinetic typography, and rhythmic motion sequences. It crafts smooth keyframe pacing, brand motion stings, and dynamic transition accents. It supports film openings, promos, and digital campaigns. <span style=\"color:#64748b;opacity:0.72;font-size:0.78rem;font-style:italic;\">(Click to view full details)</span></div></div><div data-fea-dir-target=\"gfx-dir\" role=\"button\" tabindex=\"0\" style=\"background:#ffffff;border:1.5px solid #e2e8f0;border-left:4px solid #c59b27;border-radius:12px;padding:14px 18px;width:100%;box-sizing:border-box;box-shadow:0 4px 14px rgba(15,23,42,0.06);cursor:pointer;transition:transform 0.16s ease,box-shadow 0.16s ease;\"><div style=\"font-size:0.9rem;font-weight:800;color:#0f172a;letter-spacing:0.3px;margin-bottom:5px;\">GFX Directorate</div><div style=\"font-size:0.84rem;line-height:1.6;color:#334155;\">The GFX Directorate creates broadcast graphics packages, lower-thirds, HUDs, and on-screen screen interfaces. It prepares reusable motion graphic templates and title cards for films, promos, and digital releases. It ensures clean visual legibility across widescreen and vertical formats. <span style=\"color:#64748b;opacity:0.72;font-size:0.78rem;font-style:italic;\">(Click to view full details)</span></div></div><div data-fea-dir-target=\"graphic-design\" role=\"button\" tabindex=\"0\" style=\"background:#ffffff;border:1.5px solid #e2e8f0;border-left:4px solid #c59b27;border-radius:12px;padding:14px 18px;width:100%;box-sizing:border-box;box-shadow:0 4px 14px rgba(15,23,42,0.06);cursor:pointer;transition:transform 0.16s ease,box-shadow 0.16s ease;\"><div style=\"font-size:0.9rem;font-weight:800;color:#0f172a;letter-spacing:0.3px;margin-bottom:5px;\">Creative Directorate</div><div style=\"font-size:0.84rem;line-height:1.6;color:#334155;\">The Creative Directorate leads theatrical key art, campaign posters, concept art, and visual moodboards. It develops regional script calligraphy, matte paintings, editorial layouts, and print-ready artwork. It sets cohesive visual standards across promotional and production materials. <span style=\"color:#64748b;opacity:0.72;font-size:0.78rem;font-style:italic;\">(Click to view full details)</span></div></div><div data-fea-dir-target=\"graphic-craft\" role=\"button\" tabindex=\"0\" style=\"background:#ffffff;border:1.5px solid #e2e8f0;border-left:4px solid #c59b27;border-radius:12px;padding:14px 18px;width:100%;box-sizing:border-box;box-shadow:0 4px 14px rgba(15,23,42,0.06);cursor:pointer;transition:transform 0.16s ease,box-shadow 0.16s ease;\"><div style=\"font-size:0.9rem;font-weight:800;color:#0f172a;letter-spacing:0.3px;margin-bottom:5px;\">Graphic Craft Directorate</div><div style=\"font-size:0.84rem;line-height:1.6;color:#334155;\">The Graphic Craft Directorate specializes in poster composition, custom display typography, and brand identity systems. It produces multi-page editorial grids, digital illustrations, and composite photo-manipulated artwork. It also manages packaging layouts, CMYK pre-press specs, and title card styling. <span style=\"color:#64748b;opacity:0.72;font-size:0.78rem;font-style:italic;\">(Click to view full details)</span></div></div></div></div>"
    },
    about: {
      title: "About Us — Film Editor's Association, Uttarakhand",
      desc: "<div style=\"text-align:left;max-height:66vh;overflow-y:auto;padding-right:6px;display:flex;flex-direction:column;gap:12px;\"><div style=\"background:#fffbeb;border:1.5px solid #d4af37;border-left:5px solid #b45309;border-radius:12px;padding:16px 18px;width:100%;box-sizing:border-box;\"><div style=\"font-size:0.78rem;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:#92400e;margin-bottom:8px;\">About FEA Uttarakhand</div><p style=\"margin:0;line-height:1.72;color:#0f172a;font-size:0.88rem;\">Established in 2021 with its office on Sahastradhara Road, Dehradun, the Film Editor's Association (FEA), Uttarakhand is the state's dedicated guild for post-production and visual artists. It connects editors, colorists, graphic designers, sound engineers, and VFX/CGI specialists across all 13 districts of Garhwal and Kumaon. The association works to protect on-screen credits, encourage fair studio compensation, and establish clear milestone and delivery standards. Through verified member credentials and an offline-safe registry, studios and production houses can authenticate talent with confidence. Its structure brings together the Executive Council, Core Committee, and specialized directorates under a unified governance charter. From narrative offline cuts and DI finishing to theatrical key art, spatial audio, and 3D pipelines, FEA supports regional and independent cinema. The guild also hosts technical workshops, archival sharing, and community reviews so emerging creators can grow alongside seasoned leads. With transparent notices and role-based administration, FEA Uttarakhand keeps statewide operations accountable and future-ready.</p></div><div style=\"display:flex;flex-direction:column;gap:12px;\"><div style=\"background:#fefcf5;border:1.5px solid #d4af37;border-left:5px solid #0d3b4c;border-radius:12px;padding:15px 18px;width:100%;box-sizing:border-box;box-shadow:0 6px 18px rgba(15,23,42,0.08);\"><div style=\"font-size:0.92rem;font-weight:800;color:#0d3b4c;letter-spacing:0.4px;margin-bottom:6px;\">Mission</div><div style=\"font-size:0.86rem;line-height:1.62;color:#1e293b;\">Safeguard creator rights, enforce fair studio compensation and milestone agreements, protect on-screen credits, and expand technical mentorship across Uttarakhand.</div></div><div style=\"background:#fefcf5;border:1.5px solid #d4af37;border-left:5px solid #0d3b4c;border-radius:12px;padding:15px 18px;width:100%;box-sizing:border-box;box-shadow:0 6px 18px rgba(15,23,42,0.08);\"><div style=\"font-size:0.92rem;font-weight:800;color:#0d3b4c;letter-spacing:0.4px;margin-bottom:6px;\">Vision</div><div style=\"font-size:0.86rem;line-height:1.62;color:#1e293b;\">Build Uttarakhand into a premier hub for post-production, DI color grading, key-art design, spatial audio, and VFX/CGI craft rooted in regional storytelling.</div></div><div data-fea-page-target=\"board.html\" role=\"button\" tabindex=\"0\" style=\"background:#fefcf5;border:1.5px solid #d4af37;border-left:5px solid #0d3b4c;border-radius:12px;padding:15px 18px;width:100%;box-sizing:border-box;box-shadow:0 6px 18px rgba(15,23,42,0.08);cursor:pointer;\"><div style=\"font-size:0.92rem;font-weight:800;color:#0d3b4c;letter-spacing:0.4px;margin-bottom:6px;\">Executive Council <span style=\"color:#64748b;opacity:0.72;font-size:0.75rem;font-weight:500;font-style:italic;\">(Click to view full details)</span></div><div style=\"font-size:0.86rem;line-height:1.62;color:#1e293b;\">Led by Chairperson Shivani Joshi and Vice Chairperson Sarvesh Kushwaha alongside council directors, aligning policy, member standards, outreach, and cross-wing coordination.</div></div></div><div style=\"font-size:0.78rem;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:#0d3b4c;margin:6px 0 0;padding:6px 12px;background:#eef6f8;border:1px solid #99c2ce;border-radius:8px;display:inline-block;align-self:flex-start;\">Directorates &amp; Wings</div><div style=\"display:flex;flex-direction:column;gap:12px;\"><div data-fea-dir-target=\"video-editing\" role=\"button\" tabindex=\"0\" style=\"background:#ffffff;border:1.5px solid #e2e8f0;border-left:4px solid #c59b27;border-radius:12px;padding:14px 18px;width:100%;box-sizing:border-box;box-shadow:0 4px 14px rgba(15,23,42,0.06);cursor:pointer;transition:transform 0.16s ease,box-shadow 0.16s ease;\"><div style=\"font-size:0.9rem;font-weight:800;color:#0f172a;letter-spacing:0.3px;margin-bottom:5px;\">Editorial Directorate</div><div style=\"font-size:0.84rem;line-height:1.6;color:#334155;\">The Editorial Directorate shapes raw camera footage into narrative feature cuts, trailers, promos, and documentary films. It manages proxy workflows, multi-cam syncing, timeline versioning, and DI color grading. It also handles timeline conform, delivery QC checks, and shared editing resources. <span style=\"color:#64748b;opacity:0.72;font-size:0.78rem;font-style:italic;\">(Click to view full details)</span></div></div><div data-fea-dir-target=\"editing-craft\" role=\"button\" tabindex=\"0\" style=\"background:#ffffff;border:1.5px solid #e2e8f0;border-left:4px solid #c59b27;border-radius:12px;padding:14px 18px;width:100%;box-sizing:border-box;box-shadow:0 4px 14px rgba(15,23,42,0.06);cursor:pointer;transition:transform 0.16s ease,box-shadow 0.16s ease;\"><div style=\"font-size:0.9rem;font-weight:800;color:#0f172a;letter-spacing:0.3px;margin-bottom:5px;\">Editing Craft Directorate</div><div style=\"font-size:0.84rem;line-height:1.6;color:#334155;\">The Editing Craft Directorate focuses on narrative pacing, rhythm assembly, DI color finishing, and look development. It manages EDL/XML conform roundtrips, promo cutdowns, and audio/title sync integration. It also ensures clean master exports before final theatrical or digital release. <span style=\"color:#64748b;opacity:0.72;font-size:0.78rem;font-style:italic;\">(Click to view full details)</span></div></div><div data-fea-dir-target=\"audio-sound\" role=\"button\" tabindex=\"0\" style=\"background:#ffffff;border:1.5px solid #e2e8f0;border-left:4px solid #c59b27;border-radius:12px;padding:14px 18px;width:100%;box-sizing:border-box;box-shadow:0 4px 14px rgba(15,23,42,0.06);cursor:pointer;transition:transform 0.16s ease,box-shadow 0.16s ease;\"><div style=\"font-size:0.9rem;font-weight:800;color:#0f172a;letter-spacing:0.3px;margin-bottom:5px;\">Audio &amp; Sound Directorate</div><div style=\"font-size:0.84rem;line-height:1.6;color:#334155;\">The Audio &amp; Sound Directorate handles location sound capture, timecode sync, dialogue cleanup, and ADR recording. It creates layered soundscapes, organic foley effects, and original background scores for regional cinema. It also delivers surround mixing, spatial audio, and loudness-compliant mastering. <span style=\"color:#64748b;opacity:0.72;font-size:0.78rem;font-style:italic;\">(Click to view full details)</span></div></div><div data-fea-dir-target=\"cinematics-dir\" role=\"button\" tabindex=\"0\" style=\"background:#ffffff;border:1.5px solid #e2e8f0;border-left:4px solid #c59b27;border-radius:12px;padding:14px 18px;width:100%;box-sizing:border-box;box-shadow:0 4px 14px rgba(15,23,42,0.06);cursor:pointer;transition:transform 0.16s ease,box-shadow 0.16s ease;\"><div style=\"font-size:0.9rem;font-weight:800;color:#0f172a;letter-spacing:0.3px;margin-bottom:5px;\">Cinematics Directorate</div><div style=\"font-size:0.84rem;line-height:1.6;color:#334155;\">The Cinematics Directorate guides visual framing, shot composition, camera blocking, and scene flow. It develops storyboards, pre-visualization animatics, and 3D virtual stage layouts before principal photography. It aligns visual storytelling intent across camera and post teams. <span style=\"color:#64748b;opacity:0.72;font-size:0.78rem;font-style:italic;\">(Click to view full details)</span></div></div><div data-fea-dir-target=\"vfx-dir\" role=\"button\" tabindex=\"0\" style=\"background:#ffffff;border:1.5px solid #e2e8f0;border-left:4px solid #c59b27;border-radius:12px;padding:14px 18px;width:100%;box-sizing:border-box;box-shadow:0 4px 14px rgba(15,23,42,0.06);cursor:pointer;transition:transform 0.16s ease,box-shadow 0.16s ease;\"><div style=\"font-size:0.9rem;font-weight:800;color:#0f172a;letter-spacing:0.3px;margin-bottom:5px;\">VFX Directorate</div><div style=\"font-size:0.84rem;line-height:1.6;color:#334155;\">The VFX Directorate handles camera matchmove, planar tracking, rotoscoping, wire removal, and clean-plate prep. It integrates 3D renders, set extensions, and live-action plates through node-based compositing. It also applies AI-assisted visual and upscaling workflows. <span style=\"color:#64748b;opacity:0.72;font-size:0.78rem;font-style:italic;\">(Click to view full details)</span></div></div><div data-fea-dir-target=\"cgi-dir\" role=\"button\" tabindex=\"0\" style=\"background:#ffffff;border:1.5px solid #e2e8f0;border-left:4px solid #c59b27;border-radius:12px;padding:14px 18px;width:100%;box-sizing:border-box;box-shadow:0 4px 14px rgba(15,23,42,0.06);cursor:pointer;transition:transform 0.16s ease,box-shadow 0.16s ease;\"><div style=\"font-size:0.9rem;font-weight:800;color:#0f172a;letter-spacing:0.3px;margin-bottom:5px;\">CGI Directorate</div><div style=\"font-size:0.84rem;line-height:1.6;color:#334155;\">The CGI Directorate builds 3D models, digital environments, PBR textures, and procedural shaders. It creates smoke, fire, snow, and particle simulations alongside HDRI lighting and look-development. It delivers clean CG passes ready for compositing integration. <span style=\"color:#64748b;opacity:0.72;font-size:0.78rem;font-style:italic;\">(Click to view full details)</span></div></div><div data-fea-dir-target=\"motion-dir\" role=\"button\" tabindex=\"0\" style=\"background:#ffffff;border:1.5px solid #e2e8f0;border-left:4px solid #c59b27;border-radius:12px;padding:14px 18px;width:100%;box-sizing:border-box;box-shadow:0 4px 14px rgba(15,23,42,0.06);cursor:pointer;transition:transform 0.16s ease,box-shadow 0.16s ease;\"><div style=\"font-size:0.9rem;font-weight:800;color:#0f172a;letter-spacing:0.3px;margin-bottom:5px;\">Motion Directorate</div><div style=\"font-size:0.84rem;line-height:1.6;color:#334155;\">The Motion Directorate designs animated opening titles, kinetic typography, and rhythmic motion sequences. It crafts smooth keyframe pacing, brand motion stings, and dynamic transition accents. It supports film openings, promos, and digital campaigns. <span style=\"color:#64748b;opacity:0.72;font-size:0.78rem;font-style:italic;\">(Click to view full details)</span></div></div><div data-fea-dir-target=\"gfx-dir\" role=\"button\" tabindex=\"0\" style=\"background:#ffffff;border:1.5px solid #e2e8f0;border-left:4px solid #c59b27;border-radius:12px;padding:14px 18px;width:100%;box-sizing:border-box;box-shadow:0 4px 14px rgba(15,23,42,0.06);cursor:pointer;transition:transform 0.16s ease,box-shadow 0.16s ease;\"><div style=\"font-size:0.9rem;font-weight:800;color:#0f172a;letter-spacing:0.3px;margin-bottom:5px;\">GFX Directorate</div><div style=\"font-size:0.84rem;line-height:1.6;color:#334155;\">The GFX Directorate creates broadcast graphics packages, lower-thirds, HUDs, and on-screen screen interfaces. It prepares reusable motion graphic templates and title cards for films, promos, and digital releases. It ensures clean visual legibility across widescreen and vertical formats. <span style=\"color:#64748b;opacity:0.72;font-size:0.78rem;font-style:italic;\">(Click to view full details)</span></div></div><div data-fea-dir-target=\"graphic-design\" role=\"button\" tabindex=\"0\" style=\"background:#ffffff;border:1.5px solid #e2e8f0;border-left:4px solid #c59b27;border-radius:12px;padding:14px 18px;width:100%;box-sizing:border-box;box-shadow:0 4px 14px rgba(15,23,42,0.06);cursor:pointer;transition:transform 0.16s ease,box-shadow 0.16s ease;\"><div style=\"font-size:0.9rem;font-weight:800;color:#0f172a;letter-spacing:0.3px;margin-bottom:5px;\">Creative Directorate</div><div style=\"font-size:0.84rem;line-height:1.6;color:#334155;\">The Creative Directorate leads theatrical key art, campaign posters, concept art, and visual moodboards. It develops regional script calligraphy, matte paintings, editorial layouts, and print-ready artwork. It sets cohesive visual standards across promotional and production materials. <span style=\"color:#64748b;opacity:0.72;font-size:0.78rem;font-style:italic;\">(Click to view full details)</span></div></div><div data-fea-dir-target=\"graphic-craft\" role=\"button\" tabindex=\"0\" style=\"background:#ffffff;border:1.5px solid #e2e8f0;border-left:4px solid #c59b27;border-radius:12px;padding:14px 18px;width:100%;box-sizing:border-box;box-shadow:0 4px 14px rgba(15,23,42,0.06);cursor:pointer;transition:transform 0.16s ease,box-shadow 0.16s ease;\"><div style=\"font-size:0.9rem;font-weight:800;color:#0f172a;letter-spacing:0.3px;margin-bottom:5px;\">Graphic Craft Directorate</div><div style=\"font-size:0.84rem;line-height:1.6;color:#334155;\">The Graphic Craft Directorate specializes in poster composition, custom display typography, and brand identity systems. It produces multi-page editorial grids, digital illustrations, and composite photo-manipulated artwork. It also manages packaging layouts, CMYK pre-press specs, and title card styling. <span style=\"color:#64748b;opacity:0.72;font-size:0.78rem;font-style:italic;\">(Click to view full details)</span></div></div></div></div>"
    },
    mission: {
      title: "Our Mission",
      desc: "To empower post-production artists through collective unity, fair studio compensation, transparent freelance agreements, protected on-screen credits, verified 2027 member credentials, and practical skill-building across editing, DI grading, graphic design, sound mixing, and VFX."
    },
    vision: {
      title: "Our Vision",
      desc: "To establish Uttarakhand as a premier hub for world-class post-production, color grading, creative design, sound engineering, and CGI/VFX talent—supporting regional films, music, and digital creators with modern technical standards and strong community infrastructure."
    }
  };

  function closeAboutModal(modal) {
    if (!modal) return;
    modal.classList.remove("active");
    modal.style.display = "";
    document.body.style.overflow = "auto";
  }

  function bindAbout() {
    const modal = document.getElementById("about-modal");
    if (!modal) return;
    const titleEl = document.getElementById("about-modal-title");
    const descEl = document.getElementById("about-modal-desc");
    const closeBtn = document.getElementById("close-about-modal");

    if (!document.body.dataset.feaAboutBound) {
      document.body.dataset.feaAboutBound = "1";
      document.addEventListener("click", (e) => {
        const trig = e.target.closest(".about-trigger");
        if (!trig) return;
        e.preventDefault();
        e.stopPropagation();
        const navContainer = document.querySelector("header .nav-container");
        const toggle = document.getElementById("mobile-menu");
        if (navContainer) navContainer.classList.remove("active");
        if (toggle) toggle.classList.remove("active");

        const type = trig.getAttribute("data-type") || "intro";
        const item = ABOUT_MAP[type] || ABOUT_MAP.intro;
        if (titleEl) titleEl.innerText = item.title;
        if (descEl) descEl.innerHTML = item.desc;
        modal.style.display = "flex";
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
      });
    }

    if (closeBtn && !closeBtn.dataset.feaBound) {
      closeBtn.dataset.feaBound = "1";
      closeBtn.addEventListener("click", () => closeAboutModal(modal));
    }

    if (!modal.dataset.feaOverlayBound) {
      modal.dataset.feaOverlayBound = "1";
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeAboutModal(modal);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindAbout);
  } else {
    bindAbout();
  }
  setTimeout(bindAbout, 150);
})();


(function ensureFeaMobileInteraction() {
  function bindMobileControls() {
    var toggle = document.getElementById("mobile-menu");
    var navContainer = document.querySelector("header .nav-container");
    if (toggle && navContainer && !toggle.dataset.feaMobileBound) {
      toggle.dataset.feaMobileBound = "1";
      toggle.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        navContainer.classList.toggle("active");
        toggle.classList.toggle("active");
      });
    }

    if (navContainer && !navContainer.dataset.feaLinkCloseBound) {
      navContainer.dataset.feaLinkCloseBound = "1";
      navContainer.addEventListener("click", function (e) {
        var link = e.target.closest("a");
        if (!link) return;
        if (window.innerWidth <= 980 && navContainer.classList.contains("active") && !link.classList.contains("about-trigger") && !link.classList.contains("join-trigger")) {
          navContainer.classList.remove("active");
          if (toggle) toggle.classList.remove("active");
        }
      });
    }

    var joinModal = document.getElementById("join-modal");
    var closeJoin = document.getElementById("close-join-modal");
    if (!document.body.dataset.feaJoinMobileBound) {
      document.body.dataset.feaJoinMobileBound = "1";
      document.addEventListener("click", function (e) {
        var jTrig = e.target.closest(".join-trigger");
        if (jTrig && joinModal) {
          e.preventDefault();
          joinModal.classList.add("active");
          joinModal.style.display = "flex";
          document.body.style.overflow = "hidden";
          if (navContainer) navContainer.classList.remove("active");
        }
      });
    }
    if (closeJoin && joinModal && !closeJoin.dataset.feaBound) {
      closeJoin.dataset.feaBound = "1";
      closeJoin.addEventListener("click", function () {
        joinModal.classList.remove("active");
        joinModal.style.display = "none";
        document.body.style.overflow = "auto";
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindMobileControls);
  } else {
    bindMobileControls();
  }
  setTimeout(bindMobileControls, 200);
})();


(function hideJoinFeaOnHomeOnly() {
  var page = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (page !== "" && page !== "index.html") return;
  function stripJoinOnHome() {
    document.querySelectorAll("header .nav-links a.join-trigger, .hero .hero-secondary-btn.join-trigger").forEach(function (el) {
      var li = el.closest("li");
      if (li && li.parentElement && li.parentElement.classList.contains("nav-links")) {
        li.remove();
      } else {
        el.remove();
      }
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", stripJoinOnHome);
  } else {
    stripJoinOnHome();
  }
  setTimeout(stripJoinOnHome, 120);
})();


(function removeJoinFeaEverywhere() {
  function cleanJoinNodes() {
    document.querySelectorAll("header .nav-links a.join-trigger, .hero .hero-secondary-btn.join-trigger").forEach(function (el) {
      var li = el.closest("li");
      if (li && li.parentElement && li.parentElement.classList.contains("nav-links")) {
        li.remove();
      } else {
        el.remove();
      }
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", cleanJoinNodes);
  } else {
    cleanJoinNodes();
  }
  setTimeout(cleanJoinNodes, 120);
})();


(function enforceAdminOnlyIdGeneratorTab() {
  var ADMIN_SESSION_KEY = "fea_2026_admin_session";
  function isAdminLoggedIn() {
    try {
      var s = JSON.parse(localStorage.getItem(ADMIN_SESSION_KEY) || "null");
      return Boolean(s && s.wing);
    } catch (e) {
      return false;
    }
  }
  function updateIdGenTabAccess() {
    var loggedIn = isAdminLoggedIn();
    document.querySelectorAll('a[href="id-generator.html"]').forEach(function (a) {
      var li = a.closest("li");
      if (li) {
        li.style.display = loggedIn ? "" : "none";
      }
      a.style.display = loggedIn ? "" : "none";
    });
    var adminCard = document.getElementById("admin-idgen-tab-card");
    if (adminCard) {
      adminCard.style.display = loggedIn ? "" : "none";
    }
    var page = (window.location.pathname.split("/").pop() || "").toLowerCase();
    if (page === "id-generator.html" && !loggedIn) {
      window.location.replace("admin.html");
    }
  }
  window.feaSyncIdGenTab = updateIdGenTabAccess;
  updateIdGenTabAccess();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", updateIdGenTabAccess);
  }
  window.addEventListener("storage", updateIdGenTabAccess);
  setTimeout(updateIdGenTabAccess, 100);
})();



(function mountFeaMobileSlideTabBar() {
  var currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (!currentPage) currentPage = "index.html";

  function isAdmin() {
    try {
      var s = JSON.parse(localStorage.getItem("fea_2026_admin_session") || "null");
      return Boolean(s && s.wing);
    } catch (e) {
      return false;
    }
  }

  function buildTabsList() {
    var list = [
      ["index.html", "Home"],
      ["board.html", "Executive Council"],
      ["notices.html", "Notices"],
["voting.html", "Voting 2026"],
      ["verify.html", "Verify"],
["charter.html", "Rules & Charter"]
    ];
list.push(["admin.html", "Admin Portal"]);
    return list;
  }

  function injectBar() {
    var hdr = document.querySelector("header");
    if (!hdr) return;

    var oldStrip = hdr.querySelector(".fea-mobile-nav-strip");
    if (oldStrip) oldStrip.remove();

    var existing = document.getElementById("fea-mobile-tab-bar");
    if (existing) existing.remove();

    var bar = document.createElement("nav");
    bar.id = "fea-mobile-tab-bar";
    bar.className = "fea-mobile-tab-bar";
    bar.setAttribute("aria-label", "Mobile Tab Switcher");

    buildTabsList().forEach(function (item) {
      var a = document.createElement("a");
      a.href = item[0];
      a.textContent = item[1];
      if (currentPage === item[0]) a.className = "active";
      bar.appendChild(a);
    });

    hdr.insertAdjacentElement("afterend", bar);

    var activePill = bar.querySelector("a.active");
    if (activePill && typeof activePill.scrollIntoView === "function") {
      try {
        activePill.scrollIntoView({ behavior: "instant", inline: "center", block: "nearest" });
      } catch (e) {}
    }
  }

  injectBar();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectBar);
  }
  window.addEventListener("load", injectBar);
  window.addEventListener("storage", injectBar);
  setTimeout(injectBar, 150);
})();


(function loadFeaAiWidget() {
  if (document.getElementById("fea-ai-script-tag")) return;
  var s = document.createElement("script");
  s.id = "fea-ai-script-tag";
  s.src = "fea-ai.js?v=9";
  s.defer = true;
  document.body.appendChild(s);
})();


(function bindFeaAboutCardClicks() {
  document.addEventListener("click", function (e) {
    var dirCard = e.target.closest("[data-fea-dir-target]");
    if (dirCard) {
      var secId = dirCard.getAttribute("data-fea-dir-target");
      var modal = document.getElementById("about-modal");
      if (modal) {
        modal.classList.remove("active");
        modal.style.display = "";
        document.body.style.overflow = "auto";
      }
      var curPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
      if (curPage === "" || curPage === "index.html") {
        var el = document.getElementById(secId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }
      window.location.href = "index.html#" + secId;
      return;
    }
    var pageCard = e.target.closest("[data-fea-page-target]");
    if (pageCard) {
      var href = pageCard.getAttribute("data-fea-page-target");
      if (href) window.location.href = href;
    }
  });
})();
