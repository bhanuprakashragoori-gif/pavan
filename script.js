// ==========================================================================
// DeccanHaven — Interactive Showcase, Care Report Switcher & NRI Estimator
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Interactive Monthly Maintenance & Rental Report Switcher
  const reportData = {
    land: {
      image: 'assets/hyderabad-land.jpg',
      alt: 'Fenced agricultural land and mango orchard maintained near Hyderabad',
      geo: '17.3616° N, 78.2689° E • Shankarpally Belt, Hyd',
      title: '2.5-Acre Mango Orchard & Open Land',
      subtitle: 'Bi-weekly boundary inspection, weed control & drip-line check for US-based owner.',
      metaTitle: 'Monthly Audit #HYD-204 • Nov 2026',
      status: '100% Secure • No Encroachment',
      checks: [
        { label: 'Perimeter Fencing & Gate Lock Integrity', result: 'Verified ✓' },
        { label: 'Brush Clearing & Weed Management', result: 'Completed ✓' },
        { label: 'Drip Irrigation & Borewell Motor Run', result: 'Tested 2.5 hrs ✓' },
        { label: 'Panchayat / HMDA Dues & Power Bill', result: 'Paid on time ✓' }
      ],
      metric1Label: 'Site Visits',
      metric1Value: '2x / Month',
      metric2Label: 'Media Proof',
      metric2Value: '18 HD Photos',
      metric3Label: 'Upkeep Cost',
      metric3Value: '₹6,500 / mo'
    },
    farmhouse: {
      image: 'assets/hyderabad-farmhouse.jpg',
      alt: 'Luxury Hyderabad farmhouse with manicured lawn and pool maintained for NRI owner',
      geo: '17.3348° N, 78.2996° E • Moinabad Farmhouse Zone',
      title: '1-Acre Weekend Farmhouse & Pool Villa',
      subtitle: 'Full lawn, swimming pool, caretaker supervision + vetted weekend family rentals.',
      metaTitle: 'Care + Rental Log #HYD-118 • Nov 2026',
      status: 'Maintained & Generating Yield',
      checks: [
        { label: 'Lawn Mowing, Palm Pruning & Pest Spray', result: 'Weekly ✓' },
        { label: 'Swimming Pool pH Balance & Filter Backwash', result: '3x / Week ✓' },
        { label: 'Weekend Corporate & Family Bookings', result: '4 Stays Hosted ✓' },
        { label: 'Pre/Post-Checkout Linen & Damage Audit', result: 'Zero Damages ✓' }
      ],
      metric1Label: 'Gross Rent',
      metric1Value: '₹1,18,000',
      metric2Label: 'Upkeep + Fee',
      metric2Value: '₹26,500',
      metric3Label: 'Net Owner Payout',
      metric3Value: '₹91,500'
    },
    guesthouse: {
      image: 'assets/hyderabad-guesthouse.jpg',
      alt: 'Serviced luxury guest house in Jubilee Hills Hyderabad',
      geo: '17.4326° N, 78.4071° E • Jubilee Hills, Hyderabad',
      title: '4-BHK Corporate Serviced Guest House',
      subtitle: 'Turnkey hospitality, housekeeping, AC servicing & direct NRI bank rent remittance.',
      metaTitle: 'Hospitality & Yield #HYD-309 • Nov 2026',
      status: '92% Occupancy • Audited',
      checks: [
        { label: 'Deep Housekeeping & Sanitization Turnaround', result: '11 Turnovers ✓' },
        { label: 'AC Filters, RO Water & Backup Inverter Check', result: 'Serviced ✓' },
        { label: 'ID Verification & Digital Stay Agreements', result: '100% KYC ✓' },
        { label: 'GHMC Water, Fiber & Power Bills Settled', result: 'Receipts Attached ✓' }
      ],
      metric1Label: 'Gross Rent',
      metric1Value: '₹1,85,000',
      metric2Label: 'Care & Ops',
      metric2Value: '₹34,000',
      metric3Label: 'Net Owner Payout',
      metric3Value: '₹1,51,000'
    }
  };

  const tabBtns = document.querySelectorAll('.tab-btn');
  const reportImg = document.getElementById('reportImg');
  const reportGeo = document.getElementById('reportGeo');
  const reportTitle = document.getElementById('reportTitle');
  const reportSubtitle = document.getElementById('reportSubtitle');
  const reportMetaTitle = document.getElementById('reportMetaTitle');
  const reportStatus = document.getElementById('reportStatus');
  const reportChecklist = document.getElementById('reportChecklist');
  const m1Label = document.getElementById('m1Label');
  const m1Val = document.getElementById('m1Val');
  const m2Label = document.getElementById('m2Label');
  const m2Val = document.getElementById('m2Val');
  const m3Label = document.getElementById('m3Label');
  const m3Val = document.getElementById('m3Val');

  function renderReport(key) {
    const item = reportData[key];
    if (!item) return;

    reportImg.src = item.image;
    reportImg.alt = item.alt;
    reportGeo.textContent = item.geo;
    reportTitle.textContent = item.title;
    reportSubtitle.textContent = item.subtitle;
    reportMetaTitle.textContent = item.metaTitle;
    reportStatus.textContent = item.status;

    reportChecklist.innerHTML = item.checks
      .map(
        (c) => `
          <div class="check-row">
            <strong>${c.label}</strong>
            <span>${c.result}</span>
          </div>
        `
      )
      .join('');

    m1Label.textContent = item.metric1Label;
    m1Val.textContent = item.metric1Value;
    m2Label.textContent = item.metric2Label;
    m2Val.textContent = item.metric2Value;
    m3Label.textContent = item.metric3Label;
    m3Val.textContent = item.metric3Value;
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderReport(btn.dataset.report);
    });
  });

  renderReport('land');

  // 3. Interactive NRI Contract Estimator & Form
  const propTypeEl = document.getElementById('propType');
  const serviceScopeEl = document.getElementById('serviceScope');
  const zoneEl = document.getElementById('hydZone');
  const estimateAmountEl = document.getElementById('estimateAmount');
  const estimateDescEl = document.getElementById('estimateDesc');
  const estimateNotesEl = document.getElementById('estimateNotes');

  const baseRates = {
    land: { maintOnly: '₹4,500 – ₹8,500 / mo', maintRent: '₹5,500 / mo + 10% lease fee' },
    farmhouse: { maintOnly: '₹14,000 – ₹24,000 / mo', maintRent: '₹12,000 / mo + 15% rental share' },
    guesthouse: { maintOnly: '₹10,000 – ₹16,000 / mo', maintRent: 'Zero upfront + 15–18% rental share' }
  };

  const scopeNotes = {
    land: [
      '2x geo-tagged site audits every month with HD video & photos',
      'Boundary fencing, gate & encroachment watch',
      'Weed clearing, borewell/irrigation & tax receipt tracking'
    ],
    farmhouse: [
      'Weekly garden, lawn, tree & pool maintenance',
      'Caretaker attendance & utility bill settlement',
      'Optional vetted weekend/corporate rental monetization'
    ],
    guesthouse: [
      '5-star housekeeping, AC/appliance preventive checks',
      'KYC-verified corporate & NRI guest screening',
      'Monthly itemized rent ledger & NRI bank transfer'
    ]
  };

  function updateEstimate() {
    if (!propTypeEl || !serviceScopeEl) return;
    const type = propTypeEl.value;
    const scope = serviceScopeEl.value;
    const zoneLabel = zoneEl ? zoneEl.options[zoneEl.selectedIndex].text : 'Hyderabad';

    const priceRange = baseRates[type]?.[scope] || 'Custom Quote';
    estimateAmountEl.textContent = priceRange;
    estimateDescEl.textContent =
      scope === 'maintRent'
        ? `Includes on-ground maintenance + active rental management in ${zoneLabel}.`
        : `Includes dedicated preventive maintenance & geo-tagged reporting in ${zoneLabel}.`;

    const notes = scopeNotes[type] || [];
    estimateNotesEl.innerHTML = notes.map((n) => `<li>✓ ${n}</li>`).join('');
  }

  [propTypeEl, serviceScopeEl, zoneEl].forEach((el) => {
    if (el) el.addEventListener('change', updateEstimate);
  });
  updateEstimate();

  // Plan buttons pre-select form options smoothly
  document.querySelectorAll('[data-select-plan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const plan = btn.dataset.selectPlan;
      if (plan === 'land') {
        propTypeEl.value = 'land';
        serviceScopeEl.value = 'maintOnly';
      } else if (plan === 'farmhouse') {
        propTypeEl.value = 'farmhouse';
        serviceScopeEl.value = 'maintRent';
      } else if (plan === 'guesthouse') {
        propTypeEl.value = 'guesthouse';
        serviceScopeEl.value = 'maintRent';
      }
      updateEstimate();
    });
  });

  // 4. Form Submission Handler
  const form = document.getElementById('nriContractForm');
  const feedback = document.getElementById('formFeedback');

  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('ownerName').value.trim();
      const country = document.getElementById('ownerCountry').value;
      const zone = zoneEl.options[zoneEl.selectedIndex].text;
      const typeLabel = propTypeEl.options[propTypeEl.selectedIndex].text;

      feedback.textContent = `Thank you, ${name || 'Owner'}! Your ${typeLabel} care & rental inquiry for ${zone} (${country} timezone) has been prepared. Our Hyderabad property inspection lead will reach out on WhatsApp/Email within 12 hours to schedule your live video walkthrough.`;
      feedback.classList.add('visible');
    });
  }
});
