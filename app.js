/* ==========================================================================
   Lead Flow by The Modern Builder – Application Logic (Fixed)
   ========================================================================== */

// --- Mock Planning Application Data (Greater Manchester) ---
const planningApplications = [
  {
    id: 1, ref: 'DC/088421/FUL', type: 'extension', typeLabel: 'Extension',
    title: 'Proposed two-storey rear extension and loft conversion',
    address: '14 Bramhall Lane, Stockport, SK2 6HT',
    applicant: 'Mr & Mrs Davies', agent: 'PlanDraw Architectural',
    value: '£65,000 – £85,000', date: '25 Mar 2026', distance: 4.2,
    lat: 53.3912, lng: -2.1498, status: 'Submitted'
  },
  {
    id: 2, ref: 'PA/2026/04102', type: 'new-build', typeLabel: 'New Build',
    title: 'Erection of 4 detached dwellings with garages and access road',
    address: 'Land off Wilmslow Road, Cheadle, SK8 1DW',
    applicant: 'Greenfield Developments Ltd', agent: 'Barrett Associates',
    value: '£1,200,000 – £1,500,000', date: '24 Mar 2026', distance: 6.1,
    lat: 53.3784, lng: -2.2101, status: 'Under Review'
  },
  {
    id: 3, ref: 'HH/2026/00819', type: 'extension', typeLabel: 'Extension',
    title: 'Single storey rear extension with bi-fold doors',
    address: '28 Oak Avenue, Sale, M33 4GR',
    applicant: 'Mrs Jennifer Thomson', agent: 'Self-submitted',
    value: '£25,000 – £35,000', date: '24 Mar 2026', distance: 5.8,
    lat: 53.4244, lng: -2.3224, status: 'Submitted'
  },
  {
    id: 4, ref: 'DC/088503/COU', type: 'change-of-use', typeLabel: 'Change of Use',
    title: 'Change of use from retail (Class E) to mixed use café/workspace',
    address: '112 Deansgate, Manchester, M3 2GQ',
    applicant: 'Urban Spaces Manchester Ltd', agent: 'HLM Architects',
    value: '£150,000 – £200,000', date: '23 Mar 2026', distance: 0.8,
    lat: 53.4785, lng: -2.2502, status: 'Submitted'
  },
  {
    id: 5, ref: 'PA/2026/04088', type: 'new-build', typeLabel: 'New Build',
    title: 'Demolition of existing bungalow and erection of two semi-detached houses',
    address: '7 Heaton Moor Road, Stockport, SK4 4PB',
    applicant: 'RJG Properties', agent: 'Design Studio North',
    value: '£450,000 – £550,000', date: '23 Mar 2026', distance: 3.9,
    lat: 53.4188, lng: -2.1748, status: 'Under Review'
  },
  {
    id: 6, ref: 'HH/2026/00832', type: 'extension', typeLabel: 'Extension',
    title: 'First floor side extension and rear dormer window',
    address: '91 Greenway, Altrincham, WA14 2LF',
    applicant: 'Mr Paul Henderson', agent: 'J.B. Architectural Services',
    value: '£40,000 – £55,000', date: '22 Mar 2026', distance: 7.3,
    lat: 53.3878, lng: -2.3547, status: 'Submitted'
  },
  {
    id: 7, ref: 'DC/088467/COM', type: 'commercial', typeLabel: 'Commercial',
    title: 'Construction of new industrial unit (B2 use) with associated parking',
    address: 'Plot 14, Trafford Park, Manchester, M17 1SN',
    applicant: 'Bruntwood Works', agent: 'AEW Architects',
    value: '£2,800,000 – £3,200,000', date: '22 Mar 2026', distance: 3.4,
    lat: 53.4612, lng: -2.3089, status: 'Under Review'
  },
  {
    id: 8, ref: 'HH/2026/00841', type: 'renovation', typeLabel: 'Renovation',
    title: 'Internal and external renovation of Grade II listed property',
    address: '5 St John Street, Manchester, M3 4DN',
    applicant: 'Heritage Living Ltd', agent: 'Buttress Architects',
    value: '£320,000 – £380,000', date: '21 Mar 2026', distance: 1.2,
    lat: 53.4834, lng: -2.2468, status: 'Submitted'
  },
  {
    id: 9, ref: 'PA/2026/04056', type: 'new-build', typeLabel: 'New Build',
    title: 'Outline application for residential development of up to 12 dwellings',
    address: 'Former Garage Site, Bolton Road, Bury, BL8 2DH',
    applicant: 'Northlands Housing Group', agent: 'Emery Planning',
    value: '£2,200,000 – £2,600,000', date: '21 Mar 2026', distance: 9.1,
    lat: 53.5812, lng: -2.2834, status: 'Submitted'
  },
  {
    id: 10, ref: 'HH/2026/00856', type: 'extension', typeLabel: 'Extension',
    title: 'Proposed garage conversion and single storey side extension',
    address: '34 Mauldeth Road, Withington, M20 9RH',
    applicant: 'Dr Sarah Mitchell', agent: 'Self-submitted',
    value: '£18,000 – £28,000', date: '21 Mar 2026', distance: 3.7,
    lat: 53.4311, lng: -2.2201, status: 'Submitted'
  },
  {
    id: 11, ref: 'DC/088489/FUL', type: 'renovation', typeLabel: 'Renovation',
    title: 'Conversion of former mill building to 8 residential apartments',
    address: 'Victoria Mill, Ancoats, Manchester, M4 6AG',
    applicant: 'Capital & Centric', agent: 'ShedKM Architects',
    value: '£1,800,000 – £2,100,000', date: '20 Mar 2026', distance: 0.9,
    lat: 53.4871, lng: -2.2228, status: 'Under Review'
  },
  {
    id: 12, ref: 'HH/2026/00867', type: 'extension', typeLabel: 'Extension',
    title: 'Proposed conservatory to rear and new driveway',
    address: '19 Parrs Wood Road, Didsbury, M20 5QG',
    applicant: 'Mr & Mrs Chen', agent: 'Self-submitted',
    value: '£12,000 – £18,000', date: '20 Mar 2026', distance: 4.6,
    lat: 53.4076, lng: -2.2332, status: 'Submitted'
  },
  {
    id: 13, ref: 'PA/2026/04071', type: 'new-build', typeLabel: 'New Build',
    title: 'Erection of detached eco-home with sedum roof and EV charging',
    address: 'Plot adjacent to 42 Moss Lane, Bramhall, SK7 1BD',
    applicant: 'GreenBuild NW', agent: 'Eco Design Consultancy',
    value: '£380,000 – £450,000', date: '19 Mar 2026', distance: 7.8,
    lat: 53.3592, lng: -2.1612, status: 'Submitted'
  },
  {
    id: 14, ref: 'DC/088512/COU', type: 'change-of-use', typeLabel: 'Change of Use',
    title: 'Change of use from offices to 6 self-contained flats (Prior Approval)',
    address: '88 King Street, Manchester, M2 4WQ',
    applicant: 'Cityscape Investments', agent: 'Deloitte Real Estate',
    value: '£500,000 – £650,000', date: '19 Mar 2026', distance: 0.5,
    lat: 53.4816, lng: -2.2438, status: 'Submitted'
  },
  {
    id: 15, ref: 'HH/2026/00878', type: 'renovation', typeLabel: 'Renovation',
    title: 'Full refurbishment including new roof, windows and render',
    address: '6 Palatine Road, Northenden, M22 4FH',
    applicant: 'Mr James Walker', agent: 'Walker & Co Architecture',
    value: '£75,000 – £95,000', date: '18 Mar 2026', distance: 5.2,
    lat: 53.4026, lng: -2.2567, status: 'Under Review'
  },
  {
    id: 16, ref: 'DC/088498/COM', type: 'commercial', typeLabel: 'Commercial',
    title: 'New drive-through restaurant with associated car parking',
    address: 'Site at Junction 21, M60, Manchester, M24 2RB',
    applicant: 'QSR Developments UK', agent: 'Planware Ltd',
    value: '£800,000 – £1,000,000', date: '18 Mar 2026', distance: 5.6,
    lat: 53.5234, lng: -2.1945, status: 'Submitted'
  },
  {
    id: 17, ref: 'HH/2026/00884', type: 'extension', typeLabel: 'Extension',
    title: 'Proposed wrap-around extension and new patio area',
    address: '52 Lime Grove, Urmston, M41 5DA',
    applicant: 'Mrs Angela Morris', agent: 'Create Architecture',
    value: '£48,000 – £62,000', date: '17 Mar 2026', distance: 6.8,
    lat: 53.4489, lng: -2.3634, status: 'Submitted'
  },
  {
    id: 18, ref: 'PA/2026/04032', type: 'new-build', typeLabel: 'New Build',
    title: 'Reserved matters for 3 townhouses with integral garages',
    address: 'Rear of 14 Church Lane, Prestwich, M25 1AJ',
    applicant: 'MCR Homes Ltd', agent: 'Seddon Associates',
    value: '£680,000 – £780,000', date: '17 Mar 2026', distance: 4.3,
    lat: 53.5312, lng: -2.2856, status: 'Under Review'
  },
  {
    id: 19, ref: 'HH/2026/00891', type: 'extension', typeLabel: 'Extension',
    title: 'Two storey front extension and new porch',
    address: '8 Maple Avenue, Marple, SK6 7NP',
    applicant: 'Mr David Taylor', agent: 'Self-submitted',
    value: '£35,000 – £45,000', date: '16 Mar 2026', distance: 8.4,
    lat: 53.3945, lng: -2.0612, status: 'Submitted'
  },
  {
    id: 20, ref: 'DC/088534/FUL', type: 'renovation', typeLabel: 'Renovation',
    title: 'Refurbishment of existing public house including new kitchen extraction',
    address: 'The Railway Inn, 42 Station Road, Swinton, M27 6BU',
    applicant: 'Northern Pubs Group', agent: 'Frank Shaw Associates',
    value: '£120,000 – £160,000', date: '15 Mar 2026', distance: 5.1,
    lat: 53.5112, lng: -2.3389, status: 'Permitted'
  },
  {
    id: 21, ref: 'PA/2026/04019', type: 'new-build', typeLabel: 'New Build',
    title: 'Full planning for self-build 5-bedroom contemporary dwelling',
    address: 'Land at Ringway Road, Hale, WA15 8SS',
    applicant: 'Mr & Mrs Patel', agent: 'Harrison Sutton Architects',
    value: '£850,000 – £1,100,000', date: '14 Mar 2026', distance: 9.2,
    lat: 53.3678, lng: -2.3234, status: 'Submitted'
  },
  {
    id: 22, ref: 'HH/2026/00903', type: 'extension', typeLabel: 'Extension',
    title: 'Side return infill extension and internal reconfiguration',
    address: '77 Barlow Moor Road, Chorlton, M21 7QE',
    applicant: 'Ms Rachel Green', agent: 'Space Architecture',
    value: '£22,000 – £30,000', date: '14 Mar 2026', distance: 3.5,
    lat: 53.4387, lng: -2.2745, status: 'Submitted'
  },
  {
    id: 23, ref: 'DC/088547/COM', type: 'commercial', typeLabel: 'Commercial',
    title: 'Erection of 2-storey office building with ground floor retail unit',
    address: '201 Ashton Old Road, Openshaw, M11 1JG',
    applicant: 'East Manchester Investments', agent: 'OMI Architects',
    value: '£1,400,000 – £1,700,000', date: '13 Mar 2026', distance: 2.8,
    lat: 53.4723, lng: -2.1834, status: 'Under Review'
  },
  {
    id: 24, ref: 'HH/2026/00912', type: 'renovation', typeLabel: 'Renovation',
    title: 'Replacement windows and external wall insulation to semi-detached house',
    address: '15 Kenworthy Lane, Northenden, M22 4EJ',
    applicant: 'Mr Robert Hughes', agent: 'Self-submitted',
    value: '£15,000 – £22,000', date: '12 Mar 2026', distance: 5.4,
    lat: 53.4089, lng: -2.2612, status: 'Permitted'
  },
  {
    id: 25, ref: 'DC/088559/FUL', type: 'change-of-use', typeLabel: 'Change of Use',
    title: 'Conversion of former church to community hub with residential above',
    address: 'St Marks Church, Gorton, Manchester, M18 8QG',
    applicant: 'Gorton Community Trust', agent: 'Levitt Bernstein',
    value: '£900,000 – £1,200,000', date: '11 Mar 2026', distance: 3.1,
    lat: 53.4589, lng: -2.1656, status: 'Submitted'
  }
];

// --- Global map reference ---
let leafletMap = null;

// --- Map Initialization ---
function initMap() {
  const mapEl = document.getElementById('map');
  if (!mapEl) return;

  leafletMap = L.map('map', {
    center: [53.4808, -2.2426],
    zoom: 11,
    zoomControl: true,
    attributionControl: false
  });

  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: '© OpenStreetMap contributors © CARTO',
    maxZoom: 19
  }).addTo(leafletMap);

  // Add radius circle
  L.circle([53.4808, -2.2426], {
    radius: 24140,
    color: '#FF6B2C',
    fillColor: '#FF6B2C',
    fillOpacity: 0.04,
    weight: 1.5,
    dashArray: '8, 6',
    opacity: 0.5
  }).addTo(leafletMap);

  // Center marker
  const centerIcon = L.divIcon({
    html: '<div style="width:14px;height:14px;background:#FF6B2C;border:3px solid #fff;border-radius:50%;box-shadow:0 0 12px rgba(255,107,44,0.6);"></div>',
    iconSize: [14, 14],
    iconAnchor: [7, 7],
    className: ''
  });
  L.marker([53.4808, -2.2426], { icon: centerIcon }).addTo(leafletMap)
    .bindPopup('<strong>📍 Your Base</strong><br>M4 5BD, Manchester');

  // Type colors
  const typeColors = {
    'extension': '#22C55E',
    'new-build': '#3B82F6',
    'renovation': '#F59E0B',
    'change-of-use': '#A855F7',
    'commercial': '#EF4444'
  };

  // Add markers
  planningApplications.forEach(app => {
    const color = typeColors[app.type] || '#FF6B2C';
    const icon = L.divIcon({
      html: `<div style="width:14px;height:14px;background:${color};border:2px solid #fff;border-radius:50%;box-shadow:0 2px 6px rgba(0,0,0,0.3);"></div>`,
      iconSize: [14, 14],
      iconAnchor: [6, 6],
      className: ''
    });

    const marker = L.marker([app.lat, app.lng], { icon });
    marker.bindPopup(`
      <div style="min-width:240px;font-family:Inter,sans-serif;">
        <div style="font-size:0.65rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:${color};margin-bottom:6px;">${app.typeLabel}</div>
        <div style="font-weight:700;font-size:0.9rem;margin-bottom:6px;line-height:1.3;color:#1a1a2e;">${app.title}</div>
        <div style="font-size:0.8rem;color:#64748b;margin-bottom:8px;">📍 ${app.address}</div>
        <div style="display:flex;justify-content:space-between;font-size:0.75rem;border-top:1px solid #e2e8f0;padding-top:8px;">
          <span style="color:#FF6B2C;font-weight:600;">📐 ${app.distance} miles</span>
          <span style="color:#16a34a;font-weight:700;">${app.value}</span>
        </div>
      </div>
    `);
    marker.addTo(leafletMap);
  });

  // Force correct zoom on Greater Manchester
  function resetMapView() {
    if (!leafletMap) return;
    leafletMap.invalidateSize();
    leafletMap.setView([53.4808, -2.2426], 11, { animate: false });
  }

  // Multiple attempts to fix hidden container rendering
  resetMapView();
  setTimeout(resetMapView, 100);
  setTimeout(resetMapView, 300);
  setTimeout(resetMapView, 600);
  setTimeout(resetMapView, 1000);
  setTimeout(resetMapView, 2000);
  setTimeout(resetMapView, 3000);

  // Also reset when window resizes
  window.addEventListener('resize', function() {
    if (leafletMap) leafletMap.invalidateSize();
  });
}

// --- Sidebar Cards ---
function renderCards(filter) {
  filter = filter || 'all';
  const container = document.getElementById('sidebar-cards');
  const countEl = document.getElementById('sidebar-count');
  if (!container || !countEl) return;

  const filtered = filter === 'all'
    ? planningApplications
    : planningApplications.filter(function(a) { return a.type === filter; });

  countEl.textContent = filtered.length + ' found';
  container.innerHTML = '';

  function buildFullDetails(a) {
    return '<div class="card-details">' +
      '<span class="card-type ' + a.type + '">' + a.typeLabel + '</span>' +
      '<div class="card-title">' + a.title + '</div>' +
      '<div class="card-address">📍 ' + a.address + '</div>' +
      '<div class="card-detail-grid">' +
        '<div class="card-detail-item"><span class="card-detail-label">Reference</span><span class="card-detail-value">' + a.ref + '</span></div>' +
        '<div class="card-detail-item"><span class="card-detail-label">Applicant</span><span class="card-detail-value">' + a.applicant + '</span></div>' +
        '<div class="card-detail-item"><span class="card-detail-label">Agent</span><span class="card-detail-value">' + a.agent + '</span></div>' +
        '<div class="card-detail-item"><span class="card-detail-label">Est. Value</span><span class="card-detail-value card-value-highlight">' + a.value + '</span></div>' +
        '<div class="card-detail-item"><span class="card-detail-label">Status</span><span class="card-detail-value card-status">' + a.status + '</span></div>' +
        '<div class="card-detail-item"><span class="card-detail-label">Distance</span><span class="card-detail-value" style="color:var(--color-orange);font-weight:600;">' + a.distance + ' miles</span></div>' +
      '</div>' +
      '<div class="card-meta">' +
        '<span>Submitted: ' + a.date + '</span>' +
      '</div>' +
    '</div>';
  }

  filtered.forEach(function(app, index) {
    const isDemo = index === 0;
    const isBlurred = !isDemo;

    const card = document.createElement('div');
    card.className = 'app-card ' + (isBlurred ? 'blurred' : 'revealed');
    card.setAttribute('data-id', app.id);

    if (isDemo) {
      card.innerHTML = buildFullDetails(app);
    } else {
      card.innerHTML =
        '<div class="card-details">' +
          '<span class="card-type ' + app.type + '">' + app.typeLabel + '</span>' +
          '<div class="card-title">' + app.title + '</div>' +
          '<div class="card-address">📍 ' + app.address + '</div>' +
          '<div class="card-meta">' +
            '<span class="card-distance">📐 ' + app.distance + ' mi</span>' +
            '<span>' + app.date + '</span>' +
            '<span class="card-value">🔒</span>' +
          '</div>' +
        '</div>';
    }

    if (isBlurred) {
      card.addEventListener('click', function() {
        card.classList.remove('blurred');
        card.classList.add('revealed');
        card.innerHTML = buildFullDetails(app);
      });
    }

    container.appendChild(card);
  });
}

// --- Filter Chips ---
function initFilters() {
  var chips = document.querySelectorAll('.filter-chip');
  chips.forEach(function(chip) {
    chip.addEventListener('click', function() {
      chips.forEach(function(c) { c.classList.remove('active'); });
      chip.classList.add('active');
      renderCards(chip.getAttribute('data-filter'));
    });
  });
}

// --- Animated Counters ---
function animateCounter(el) {
  if (el.getAttribute('data-animated') === 'true') return;
  el.setAttribute('data-animated', 'true');

  var target = parseFloat(el.getAttribute('data-target'));
  var decimals = parseInt(el.getAttribute('data-decimals')) || 0;
  var suffix = el.getAttribute('data-suffix') || '';
  var duration = 2000;
  var start = performance.now();

  function tick(now) {
    var elapsed = now - start;
    var progress = Math.min(elapsed / duration, 1);
    var eased = 1 - Math.pow(1 - progress, 3);
    var current = target * eased;

    if (decimals > 0) {
      el.textContent = current.toFixed(decimals) + suffix;
    } else {
      el.textContent = Math.floor(current).toLocaleString() + suffix;
    }

    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

// --- Fire ALL counters immediately ---
function fireAllCounters() {
  document.querySelectorAll('[data-target]').forEach(function(el) {
    animateCounter(el);
  });
}

// --- Make ALL animated elements visible ---
function showAllAnimatedElements() {
  document.querySelectorAll('.fade-up, .fade-in, .pipeline-step').forEach(function(el) {
    el.classList.add('visible');
  });
}

// --- Scroll Animations with immediate check ---
function initScrollAnimations() {
  // Immediately show everything already in viewport
  function checkVisible() {
    document.querySelectorAll('.fade-up:not(.visible), .fade-in:not(.visible), .pipeline-step:not(.visible)').forEach(function(el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 100) {
        el.classList.add('visible');
        if (el.classList.contains('pipeline-step')) {
          var delay = parseInt(el.getAttribute('data-delay')) || 0;
          el.style.transitionDelay = delay + 'ms';
        }
        // Trigger any counters inside
        el.querySelectorAll('[data-target]').forEach(function(c) {
          animateCounter(c);
        });
      }
    });
  }

  // Check immediately
  checkVisible();

  // Also use IntersectionObserver as backup for scroll
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          entry.target.querySelectorAll('[data-target]').forEach(function(c) {
            animateCounter(c);
          });
          if (entry.target.classList.contains('pipeline-step')) {
            var delay = parseInt(entry.target.getAttribute('data-delay')) || 0;
            entry.target.style.transitionDelay = delay + 'ms';
          }
          // Invalidate map when dashboard scrolls into view
          if (entry.target.closest('.dashboard-section') && leafletMap) {
            leafletMap.invalidateSize();
          }
        }
      });
    }, { threshold: 0.05 });

    document.querySelectorAll('.fade-up, .fade-in, .pipeline-step').forEach(function(el) {
      observer.observe(el);
    });
    document.querySelectorAll('.hero-stats-row, .stats-grid').forEach(function(el) {
      observer.observe(el);
    });
  }

  // Check on scroll too
  window.addEventListener('scroll', checkVisible, { passive: true });

  // Fire hero + stats counters immediately (they're above fold or near it)
  fireAllCounters();

  // Safety: show everything after 1.5s no matter what
  setTimeout(function() {
    showAllAnimatedElements();
    fireAllCounters();
    if (leafletMap) leafletMap.invalidateSize();
  }, 1500);
}

// --- Navbar scroll effect ---
function initNavScroll() {
  var nav = document.getElementById('nav');
  window.addEventListener('scroll', function() {
    if (window.scrollY > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });
}

// --- Smooth scroll ---
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      var href = link.getAttribute('href');
      var target = document.querySelector(href);
      if (target) {
        var top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: top, behavior: 'smooth' });
        // Invalidate map if scrolling to dashboard
        if (href === '#dashboard' && leafletMap) {
          setTimeout(function() { leafletMap.invalidateSize(); }, 600);
        }
      }
    });
  });
}

// --- Wizard ---
function initWizard() {
  var options = document.querySelectorAll('.radius-option');
  options.forEach(function(opt) {
    opt.addEventListener('click', function() {
      options.forEach(function(o) { o.classList.remove('selected'); });
      opt.classList.add('selected');
    });
  });
}

// --- Initialize ---
document.addEventListener('DOMContentLoaded', function() {
  initMap();
  renderCards('all');
  initFilters();
  initScrollAnimations();
  initNavScroll();
  initSmoothScroll();
  initWizard();
});
