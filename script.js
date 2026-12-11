/* ==========================================================================
   GeoMap — Geospatial Studio Client Script
   Handles portfolio metadata rendering, filtering, methodology modal,
   navigation state, and enquiry mailto/clipboard preparation.
   ========================================================================== */

(function () {
  'use strict';

  const STUDIO_EMAIL = 'geomap.studio@example.com';

  const PROJECTS = [
    {
      id: '01',
      title: 'India Physical Geography Atlas',
      category: 'cartography',
      status: 'Project 01 // Foundation',
      crs: 'EPSG:7755 (WGS 84 / India NSF LCC)',
      skills: ['Vector & Raster', 'Symbology', 'Print Layout'],
      datasets: 'Natural Earth (1:10m boundaries & rivers), USGS SRTM 90m DEM, ISRO Bhuvan physiographic reference',
      methodology:
        'Reprojected administrative boundary vectors and hydrography layers to EPSG:7755 for minimal areal distortion across the Indian subcontinent. Styled SRTM elevation bands with hypsometric tinting, hillshade blending, and hierarchical river labelling in QGIS Print Layout.',
      findings:
        'Illustrates the sharp physiographic transition between the Himalayan orogenic belt, the Indo-Gangetic alluvial plains, and the Peninsular Deccan plateau. Major east-flowing and west-flowing drainage divides align closely with elevation gradients along the Western Ghats.',
      limitations:
        'Intended for small-scale thematic reference (1:15M); generalised coastlines and river centrelines are unsuitable for local engineering or boundary measurement.',
      deliverables: 'High-res A3 PDF + QGIS (.qgz) project file',
      svg: `
        <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="India Physical Geography Atlas preview">
          <rect width="320" height="180" fill="#F4F2EC"/>
          <path d="M128,22 L152,18 L168,36 L195,48 L228,54 L236,70 L212,86 L196,112 L176,144 L160,164 L144,142 L130,104 L106,86 L112,62 L126,48 Z" fill="#D5A65D" fill-opacity="0.28" stroke="#142D38" stroke-width="1.4"/>
          <path d="M124,35 Q162,48 214,62" fill="none" stroke="#142D38" stroke-width="2" stroke-linecap="round"/>
          <path d="M140,56 C165,64 188,68 210,82" fill="none" stroke="#2D6A7E" stroke-width="1.4"/>
          <path d="M144,102 C164,106 180,104 198,108" fill="none" stroke="#2D6A7E" stroke-width="1.2"/>
          <text x="14" y="24" font-family="JetBrains Mono, monospace" font-size="8" fill="#142D38">HYPSOMETRIC RELIEF</text>
          <text x="14" y="166" font-family="JetBrains Mono, monospace" font-size="7" fill="#142D38" opacity="0.7">EPSG:7755 // 1:15,000,000</text>
        </svg>`
    },
    {
      id: '02',
      title: 'Delhi Land Use & Land Cover Map',
      category: 'hydrology',
      status: 'Project 02 // Thematic',
      crs: 'EPSG:32643 (WGS 84 / UTM Zone 43N)',
      skills: ['LULC Digitisation', 'Vector Topology', 'Thematic Map'],
      datasets: 'OpenStreetMap (urban fabric, roads, Yamuna channel), USGS Landsat / Sentinel-2 visual reference',
      methodology:
        'Compiled vector footprints across NCT Delhi under UTM Zone 43N for metric area calculations. Classified and digitised four primary classes—built-up urban, Delhi Ridge & green cover, Yamuna surface water, and peri-urban agriculture—followed by geometry validation.',
      findings:
        'Highlights dense urban continuity across central and eastern districts contrasted with linear green corridors along the Aravalli Ridge and agricultural patches along the northern and western fringes. The Yamuna floodplain remains a distinct north–south hydrological corridor.',
      limitations:
        'Visual digitisation reflects reference imagery capture dates; small mixed urban plots under minimum mapping unit thresholds are aggregated into dominant surrounding classes.',
      deliverables: 'Thematic PDF + GeoPackage (.gpkg) + QGIS (.qgz)',
      svg: `
        <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Delhi Land Use Map preview">
          <rect width="320" height="180" fill="#F4F2EC"/>
          <rect x="35" y="24" width="250" height="132" fill="#E8E4D8" stroke="#142D38" stroke-width="1"/>
          <polygon points="48,38 158,38 175,92 142,135 55,128" fill="#D5A65D" fill-opacity="0.48"/>
          <polygon points="105,65 142,58 148,118 112,126" fill="#3B6E5C" fill-opacity="0.45"/>
          <path d="M188,24 C194,65 180,108 202,156" fill="none" stroke="#2D6A7E" stroke-width="5" opacity="0.7"/>
          <rect x="210" y="42" width="60" height="82" fill="#9BB38E" fill-opacity="0.45"/>
          <text x="14" y="16" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#142D38">NCT DELHI // 4-CLASS LULC</text>
          <text x="206" y="168" font-family="JetBrains Mono, monospace" font-size="7" fill="#142D38" opacity="0.7">UTM ZONE 43N</text>
        </svg>`
    },
    {
      id: '03',
      title: 'Rajasthan Geological Map',
      category: 'geology',
      status: 'Project 03 // Geological',
      crs: 'EPSG:32643 (WGS 84 / UTM Zone 43N)',
      skills: ['Geological Cartography', 'Georeferencing', 'Legend Design'],
      datasets: 'Geological Survey of India (GSI) published regional maps & stratigraphic summaries, Natural Earth base layers',
      methodology:
        'Georeferenced published regional geological plates using ground control points (GCPs) with thin-plate spline transformation. Digitised major lithostratigraphic boundaries (Aravalli, Delhi Supergroup, Vindhyan, Marwar, and Quaternary Thar cover) and constructed a chronological geological legend.',
      findings:
        'Maps the NE–SW structural grain of the Proterozoic Aravalli–Delhi Fold Belt dividing the western Thar desert sedimentary basins from eastern Vindhyan and basement gneissic terrain. Spatial patterning clarifies how lithology controls regional relief.',
      limitations:
        'Formation boundaries inherit the cartographic generalisation of source GSI regional plates and are presented strictly for educational geological reference rather than mineral exploration or site-specific engineering.',
      deliverables: 'Stratigraphic Map PDF + Digitised Lithology Layers (.gpkg)',
      svg: `
        <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rajasthan Geological Map preview">
          <rect width="320" height="180" fill="#F4F2EC"/>
          <path d="M40,140 Q100,45 180,35 L275,45 L250,145 Z" fill="#D5A65D" fill-opacity="0.22" stroke="#142D38" stroke-width="1.2"/>
          <path d="M95,142 L175,36 L205,40 L132,144 Z" fill="#142D38" fill-opacity="0.25" stroke="#142D38" stroke-width="1"/>
          <path d="M180,144 L235,58 L268,62 L222,145 Z" fill="#7D5A3C" fill-opacity="0.28"/>
          <line x1="115" y1="138" x2="188" y2="42" stroke="#142D38" stroke-width="1.5" stroke-dasharray="4 2"/>
          <text x="14" y="20" font-family="JetBrains Mono, monospace" font-size="8" fill="#142D38">ARAVALLI-DELHI TREND</text>
          <text x="14" y="168" font-family="JetBrains Mono, monospace" font-size="7" fill="#142D38" opacity="0.7">LITHOSTRATIGRAPHIC UNITS</text>
        </svg>`
    },
    {
      id: '04',
      title: 'River Basin & Drainage Analysis',
      category: 'hydrology',
      status: 'Project 04 // Hydrology',
      crs: 'EPSG:32644 (WGS 84 / UTM Zone 44N)',
      skills: ['Watershed Delineation', 'Stream Order', 'Spatial Geometry'],
      datasets: 'USGS SRTM 30m DEM, OpenStreetMap hydrography reference',
      methodology:
        'Filled sinks in the SRTM digital elevation model using hydrological preprocessing tools in QGIS. Computed flow direction and flow accumulation rasters, extracted channel networks at a calibrated threshold, assigned Strahler stream orders, and delineated basin polygon area and perimeter.',
      findings:
        'Quantifies hierarchical dendritic drainage patterns and sub-basin geometry across the selected catchment. Higher-order trunk channels correspond with low-gradient valley floors, while 1st- and 2nd-order tributaries concentrate along steeper perimeter ridges.',
      limitations:
        '30m DEM resolution smooths narrow braided channels and artificial canals; drainage paths represent topographic flow accumulation rather than gauge-verified discharge.',
      deliverables: 'Hydrological Atlas PDF + Basin & Stream Vector Layers (.gpkg)',
      svg: `
        <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="River Basin Analysis preview">
          <rect width="320" height="180" fill="#F4F2EC"/>
          <path d="M60,85 C65,35 145,22 225,40 C275,52 285,115 245,148 C185,165 85,152 60,85 Z" fill="#142D38" fill-opacity="0.06" stroke="#142D38" stroke-width="1.4" stroke-dasharray="6 3"/>
          <path d="M90,90 C135,92 175,95 250,108" fill="none" stroke="#142D38" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M125,45 L145,92 M175,42 L182,96 M140,136 L160,94 M210,138 L215,102" fill="none" stroke="#2D6A7E" stroke-width="1.2" stroke-linecap="round"/>
          <text x="14" y="20" font-family="JetBrains Mono, monospace" font-size="8" fill="#142D38">STRAHLER STREAM ORDER</text>
          <text x="196" y="168" font-family="JetBrains Mono, monospace" font-size="7" fill="#142D38" opacity="0.7">WATERSHED BOUNDARY</text>
        </svg>`
    },
    {
      id: '05',
      title: 'Terrain & Morphometric Analysis',
      category: 'geology',
      status: 'Project 05 // Terrain',
      crs: 'EPSG:32643 (WGS 84 / UTM Zone 43N)',
      skills: ['DEM Processing', 'Slope & Aspect', 'Hillshade'],
      datasets: 'USGS EarthExplorer SRTM 1-Arc Second (30m) Digital Elevation Model',
      methodology:
        'Projected raw SRTM GeoTIFF tiles to metric UTM coordinates to avoid vertical/horizontal unit mismatch. Generated multi-directional hillshade, classified degree-slope intervals, and computed 8-azimuth aspect classes presented in a four-panel comparative layout.',
      findings:
        'Separates steep escarpment zones (>25°) from gentle pediment surfaces (<5°) and reveals dominant slope-aspect orientation across ridge flanks. Multi-panel terrain synthesis supports preliminary geomorphological and field-reconnaissance planning.',
      limitations:
        'SRTM captures radar surface elevation including canopy/building tops rather than bare-earth LiDAR; steep narrow gullies below 30m width are smoothed.',
      deliverables: '4-Panel Terrain Sheet PDF + Derived GeoTIFFs + QGIS (.qgz)',
      svg: `
        <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Terrain Analysis preview">
          <rect width="320" height="180" fill="#F4F2EC"/>
          <rect x="20" y="24" width="132" height="60" fill="#142D38" fill-opacity="0.12" stroke="#142D38" stroke-width="1"/>
          <rect x="168" y="24" width="132" height="60" fill="#D5A65D" fill-opacity="0.28" stroke="#142D38" stroke-width="1"/>
          <rect x="20" y="96" width="132" height="60" fill="#3B6E5C" fill-opacity="0.2" stroke="#142D38" stroke-width="1"/>
          <rect x="168" y="96" width="132" height="60" fill="#142D38" fill-opacity="0.2" stroke="#142D38" stroke-width="1"/>
          <text x="28" y="40" font-family="JetBrains Mono, monospace" font-size="7" fill="#142D38">01. DEM ELEVATION</text>
          <text x="176" y="40" font-family="JetBrains Mono, monospace" font-size="7" fill="#142D38">02. SLOPE (°)</text>
          <text x="28" y="112" font-family="JetBrains Mono, monospace" font-size="7" fill="#142D38">03. ASPECT (AZIMUTH)</text>
          <text x="176" y="112" font-family="JetBrains Mono, monospace" font-size="7" fill="#142D38">04. HILLSHADE</text>
        </svg>`
    }
  ];

  const portfolioGrid = document.getElementById('portfolio-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const modalBackdrop = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  function renderProjects(filter) {
    if (!portfolioGrid) return;
    const list =
      filter === 'all'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter);

    portfolioGrid.innerHTML = list
      .map(
        (p) => `
      <article class="project-card" data-category="${p.category}">
        <div class="project-thumb">
          ${p.svg}
          <span class="project-status">${p.status}</span>
        </div>
        <div class="project-body">
          <div class="project-meta mono">
            <span>PROJECT ${p.id}</span>
            <span>${p.crs.split(' ')[0]}</span>
          </div>
          <h3>${p.title}</h3>
          <div class="project-tags">
            ${p.skills.map((s) => `<span>${s}</span>`).join('')}
          </div>
          <p class="project-summary">${p.findings}</p>
          <div class="project-specs-mini">
            <div><strong>Sources:</strong> ${p.datasets.split(',')[0]}</div>
            <div><strong>Deliverable:</strong> ${p.deliverables}</div>
          </div>
          <button type="button" class="btn btn-secondary project-btn" data-project-id="${p.id}">
            Inspect Methodology &amp; Specs
          </button>
        </div>
      </article>`
      )
      .join('');
  }

  function openProjectModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project || !modalBackdrop || !modalBody) return;

    modalBody.innerHTML = `
      <span class="section-kicker mono">PROJECT ${project.id} // ${project.status.toUpperCase()}</span>
      <h2 id="modal-title">${project.title}</h2>
      <div class="project-thumb" style="margin: 1rem 0;">
        ${project.svg}
      </div>
      <div class="modal-spec-grid">
        <div class="modal-spec-box">
          <h4>COORDINATE REFERENCE SYSTEM</h4>
          <p class="mono">${project.crs}</p>
        </div>
        <div class="modal-spec-box">
          <h4>SOURCE DATASETS &amp; ATTRIBUTION</h4>
          <p>${project.datasets}</p>
        </div>
      </div>
      <div class="modal-section">
        <h4>Processing Methodology</h4>
        <p>${project.methodology}</p>
      </div>
      <div class="modal-section">
        <h4>Spatial Findings</h4>
        <p>${project.findings}</p>
      </div>
      <div class="modal-section">
        <h4>Limitations &amp; Accuracy Considerations</h4>
        <p>${project.limitations}</p>
      </div>
      <div class="modal-deliverable-bar mono">
        <span>REPRODUCIBILITY: ${project.deliverables}</span>
        <span>STATUS: READY FOR PDF / QGZ ATTACHMENT</span>
      </div>
    `;

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  if (portfolioGrid) {
    renderProjects('all');
    portfolioGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-project-id]');
      if (btn) {
        openProjectModal(btn.getAttribute('data-project-id'));
      }
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.getAttribute('data-filter'));
    });
  });

  if (modalClose && modalBackdrop) {
    modalClose.addEventListener('click', closeProjectModal);
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeProjectModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modalBackdrop.hidden) {
        closeProjectModal();
      }
    });
  }

  // Mobile Menu Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active Navigation Highlight on Scroll
  const sections = document.querySelectorAll('main section[id]');
  window.addEventListener(
    'scroll',
    () => {
      const scrollY = window.scrollY + 120;
      sections.forEach((sec) => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');
        if (scrollY >= top && scrollY < top + height) {
          navLinks.forEach((link) => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === '#' + id
            );
          });
        }
      });
    },
    { passive: true }
  );

  // Contact Enquiry Handler (Zero-backend mailto + clipboard)
  const enquiryForm = document.getElementById('enquiry-form');
  const copyBriefBtn = document.getElementById('copy-brief-btn');
  const formStatus = document.getElementById('form-status');

  function buildEnquiryPayload() {
    const name = document.getElementById('client-name').value.trim();
    const email = document.getElementById('client-email').value.trim();
    const service = document.getElementById('service-type').value;
    const format = document.getElementById('output-format').value;
    const brief = document.getElementById('project-brief').value.trim();

    const subject = `[GeoMap Studio Enquiry] ${service} — ${name || 'New Request'}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Service: ${service}`,
      `Preferred Output: ${format}`,
      '',
      'Project Brief:',
      brief
    ].join('\n');

    return { subject, body, name, email, brief };
  }

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const { subject, body } = buildEnquiryPayload();
      const mailtoUrl = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      formStatus.textContent =
        'Opening your default email client with the prepared enquiry...';
      window.location.href = mailtoUrl;
    });
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', async () => {
      const { subject, body } = buildEnquiryPayload();
      const fullText = `To: ${STUDIO_EMAIL}\nSubject: ${subject}\n\n${body}`;
      try {
        await navigator.clipboard.writeText(fullText);
        formStatus.textContent =
          'Enquiry brief copied to clipboard. Paste it into Gmail or any email app.';
      } catch (_err) {
        formStatus.textContent =
          'Clipboard unavailable. Please use "Prepare Email Enquiry" instead.';
      }
    });
  }
})();
