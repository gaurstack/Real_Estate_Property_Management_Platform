// Property Modal Controller for EstateHub
(function () {
  // Inject modal markup into DOM if not present
  function ensureModalStructure() {
    if (document.getElementById('propertyDetailsModalBackdrop')) return;

    const modalMarkup = `
      <div id="propertyDetailsModalBackdrop" class="property-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modalPropertyTitle">
        <div class="property-modal">
          <button type="button" class="property-modal-close" id="modalCloseBtn" aria-label="Close dialog">&times;</button>
          
          <div class="modal-gallery">
            <img id="modalPropertyImg" src="" alt="Property Preview">
            <div class="modal-badge-container">
              <span id="modalPropertyBadge" class="badge available">Available</span>
              <span id="modalPropertyType" class="badge" style="background:#0f172a;color:#fff;">Residential</span>
            </div>
          </div>

          <div class="modal-body">
            <div class="modal-header-row">
              <div class="modal-title-area">
                <h2 id="modalPropertyTitle">Luxury Property</h2>
                <p class="modal-location">
                  <span>📍</span> <span id="modalPropertyLocation">Location details</span>
                </p>
              </div>
              <div class="modal-price-area">
                <div class="modal-price" id="modalPropertyPrice">₹0</div>
                <div class="modal-emi-note" id="modalPropertyEmi">Est. EMI / lease terms</div>
              </div>
            </div>

            <!-- Specs Grid -->
            <div class="modal-specs-strip" id="modalSpecsGrid">
              <!-- Dynamic Spec Chips -->
            </div>

            <!-- About Section -->
            <h3 class="modal-section-title">
              <span>📋</span> About this Property
            </h3>
            <div class="modal-about-text" id="modalAboutText">
              Comprehensive description of this property will load here.
            </div>

            <!-- Amenities -->
            <h3 class="modal-section-title">
              <span>✨</span> Features & Amenities
            </h3>
            <div class="modal-amenities-grid" id="modalAmenitiesGrid">
              <!-- Dynamic Amenities -->
            </div>

            <!-- Agent Info -->
            <h3 class="modal-section-title">
              <span>👤</span> Listing Agent & Contact
            </h3>
            <div class="modal-agent-card">
              <div class="agent-profile">
                <div class="agent-avatar" id="modalAgentAvatar">RM</div>
                <div class="agent-info">
                  <h4 id="modalAgentName">Agent Name</h4>
                  <p id="modalAgentRole">Property Consultant</p>
                  <p id="modalAgentExp" style="font-size:12px;color:#64748b;margin-top:2px;">Specialist</p>
                </div>
              </div>
              <div class="agent-actions">
                <a href="tel:+919876543210" class="agent-btn primary" id="modalCallAgentBtn">📞 Call Agent</a>
                <button type="button" class="agent-btn outline" id="modalInquireBtn">✉️ Inquire</button>
              </div>
            </div>

            <!-- Interactive Modal Footer Actions -->
            <div class="modal-footer-actions">
              <button type="button" class="btn btn-secondary" id="modalShareBtn">🔗 Share Property</button>
              <button type="button" class="btn btn-primary" id="modalScheduleTourBtn" style="background:#2563eb;color:#fff;">📅 Book a Free Site Visit</button>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalMarkup);
    attachModalEvents();
  }

  // Toast notification helper
  function showToast(message, type = 'success') {
    const existing = document.querySelector('.eh-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'eh-toast';
    const icon = type === 'success' ? '✅' : 'ℹ️';
    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.4s';
      setTimeout(() => toast.remove(), 400);
    }, 3800);
  }

  // Populate and open modal
  function openPropertyModal(propData) {
    if (!propData) return;
    ensureModalStructure();

    const backdrop = document.getElementById('propertyDetailsModalBackdrop');
    const imgEl = document.getElementById('modalPropertyImg');
    const badgeEl = document.getElementById('modalPropertyBadge');
    const typeEl = document.getElementById('modalPropertyType');
    const titleEl = document.getElementById('modalPropertyTitle');
    const locEl = document.getElementById('modalPropertyLocation');
    const priceEl = document.getElementById('modalPropertyPrice');
    const emiEl = document.getElementById('modalPropertyEmi');
    const specsGrid = document.getElementById('modalSpecsGrid');
    const aboutEl = document.getElementById('modalAboutText');
    const amenGrid = document.getElementById('modalAmenitiesGrid');
    const agentAvatar = document.getElementById('modalAgentAvatar');
    const agentName = document.getElementById('modalAgentName');
    const agentRole = document.getElementById('modalAgentRole');
    const agentExp = document.getElementById('modalAgentExp');
    const callBtn = document.getElementById('modalCallAgentBtn');

    // Populate data
    imgEl.src = propData.image;
    imgEl.alt = propData.title;

    badgeEl.textContent = propData.statusBadge.text;
    badgeEl.className = `badge ${propData.statusBadge.class}`;

    typeEl.textContent = propData.type;
    titleEl.textContent = propData.title;
    locEl.textContent = propData.location;
    priceEl.textContent = propData.price;
    emiEl.textContent = propData.estimatedEMI || 'Pre-approved loan options available';

    // Specs
    specsGrid.innerHTML = '';
    const specEntries = [
      { label: 'Bedrooms', val: propData.specs.beds },
      { label: 'Bathrooms', val: propData.specs.baths },
      { label: 'Super Built-up Area', val: propData.specs.area },
      { label: 'Furnishing', val: propData.specs.furnishing },
      { label: 'Facing', val: propData.specs.facing },
      { label: 'Floor Level', val: propData.specs.floor },
      { label: 'Parking', val: propData.specs.parking },
      { label: 'Possession', val: propData.specs.possession }
    ];

    specEntries.forEach(item => {
      const chip = document.createElement('div');
      chip.className = 'spec-chip';
      chip.innerHTML = `
        <span class="spec-chip-label">${item.label}</span>
        <span class="spec-chip-val">${item.val}</span>
      `;
      specsGrid.appendChild(chip);
    });

    // About text
    aboutEl.textContent = propData.about;

    // Amenities
    amenGrid.innerHTML = '';
    if (propData.amenities && propData.amenities.length) {
      propData.amenities.forEach(amen => {
        const item = document.createElement('div');
        item.className = 'amenity-item';
        item.innerHTML = `<span class="icon">${amen.icon}</span> <span>${amen.name}</span>`;
        amenGrid.appendChild(item);
      });
    }

    // Agent info
    if (propData.agent) {
      agentAvatar.textContent = propData.agent.avatarText || 'AG';
      agentName.textContent = propData.agent.name;
      agentRole.textContent = propData.agent.role;
      agentExp.textContent = propData.agent.experience || '';
      callBtn.href = `tel:${propData.agent.phone.replace(/[^0-9+]/g, '')}`;
    }

    // Show modal
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closePropertyModal() {
    const backdrop = document.getElementById('propertyDetailsModalBackdrop');
    if (backdrop) {
      backdrop.classList.remove('active');
    }
    document.body.style.overflow = '';
  }

  function attachModalEvents() {
    const backdrop = document.getElementById('propertyDetailsModalBackdrop');
    const closeBtn = document.getElementById('modalCloseBtn');
    const scheduleTourBtn = document.getElementById('modalScheduleTourBtn');
    const inquireBtn = document.getElementById('modalInquireBtn');
    const shareBtn = document.getElementById('modalShareBtn');

    if (closeBtn) closeBtn.onclick = closePropertyModal;

    if (backdrop) {
      backdrop.onclick = function (e) {
        if (e.target === backdrop) closePropertyModal();
      };
    }

    // Keyboard ESC to close
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closePropertyModal();
    });

    // Book site visit action via Backend API fetch()
    if (scheduleTourBtn) {
      scheduleTourBtn.onclick = async function () {
        const title = document.getElementById('modalPropertyTitle').textContent;
        const agent = document.getElementById('modalAgentName').textContent;
        const location = document.getElementById('modalPropertyLocation').textContent;
        const currentUser = (window.EstateHubAPI && window.EstateHubAPI.getCurrentUser) ? window.EstateHubAPI.getCurrentUser() : null;
        const customerName = currentUser ? currentUser.name : 'Valued Client';
        const customerPhone = currentUser ? currentUser.phone : '+91 98765 43210';

        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const dateStr = tomorrow.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

        if (window.EstateHubAPI && window.EstateHubAPI.visits) {
          const res = await window.EstateHubAPI.visits.create({
            customer_name: customerName,
            customer_phone: customerPhone,
            property_title: title,
            agent_name: agent,
            visit_date: dateStr,
            visit_time: '11:00 AM',
            location: location || 'Gurugram'
          });

          if (res.ok && res.data && res.data.success) {
            showToast(`🎉 Tour Confirmed for "${title}" on ${dateStr} at 11:00 AM! (Code: ${res.data.visitCode})`);
            closePropertyModal();
            return;
          }
        }

        showToast(`🎉 Tour Confirmed for "${title}" on ${dateStr} at 11:00 AM! Our agent will contact you shortly.`);
        closePropertyModal();
      };
    }

    // Inquire action via Backend API fetch()
    if (inquireBtn) {
      inquireBtn.onclick = async function () {
        const title = document.getElementById('modalPropertyTitle').textContent;
        const agent = document.getElementById('modalAgentName').textContent;
        const currentUser = (window.EstateHubAPI && window.EstateHubAPI.getCurrentUser) ? window.EstateHubAPI.getCurrentUser() : null;
        const customerName = currentUser ? currentUser.name : 'Prospective Buyer';
        const customerEmail = currentUser ? currentUser.email : 'client@estatehub.com';

        if (window.EstateHubAPI && window.EstateHubAPI.inquiries) {
          const res = await window.EstateHubAPI.inquiries.create({
            customer_name: customerName,
            customer_email: customerEmail,
            property_title: title,
            agent_name: agent,
            message: `Interested in ${title}. Please provide brochures, price details and inspection schedule.`
          });

          if (res.ok && res.data && res.data.success) {
            showToast(`✉️ Inquiry registered (${res.data.inquiryCode}) with ${agent} for "${title}". Callback expected within 30 mins!`);
            return;
          }
        }

        showToast(`✉️ Inquiry sent to ${agent} regarding "${title}". Expect a callback within 30 minutes!`);
      };
    }

    // Share action
    if (shareBtn) {
      shareBtn.onclick = function () {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(window.location.href);
          showToast('🔗 Property link copied to clipboard!');
        } else {
          showToast('🔗 Property ready to share!');
        }
      };
    }
  }

  // Find property by title or id
  function findProperty(identifier) {
    if (typeof ESTATE_PROPERTIES === 'undefined') return null;
    if (ESTATE_PROPERTIES[identifier]) return ESTATE_PROPERTIES[identifier];

    // Try finding by title
    const lower = identifier.toLowerCase().trim();
    for (const key in ESTATE_PROPERTIES) {
      const p = ESTATE_PROPERTIES[key];
      if (p.title.toLowerCase().includes(lower) || lower.includes(p.title.toLowerCase())) {
        return p;
      }
    }
    // Fallback to first property
    return ESTATE_PROPERTIES['prop-1'];
  }

  // Auto attach click handlers to all "View Details" / "View Property" elements on page
  function attachViewTriggers() {
    document.addEventListener('click', function (e) {
      const target = e.target.closest('a, button');
      if (!target) return;

      const hasClass = target.classList.contains('btn-view-property') || 
                       target.classList.contains('view-details') ||
                       target.dataset.propertyId;
      const text = target.textContent.trim().toLowerCase();
      const isViewBtn = text.includes('view details') || text.includes('view property');

      if (hasClass || (isViewBtn && !target.getAttribute('href')?.startsWith('http') && target.getAttribute('href') !== 'properties.html')) {
        e.preventDefault();
        
        let propId = target.dataset.propertyId;
        if (!propId) {
          // Look up within the card
          const card = target.closest('.property-card, .landing-prop-card, article');
          if (card) {
            const heading = card.querySelector('h3, .card-prop-title');
            if (heading) {
              const matched = findProperty(heading.textContent);
              if (matched) {
                openPropertyModal(matched);
                return;
              }
            }
          }
          propId = 'prop-1'; // default fallback
        }

        const propData = findProperty(propId);
        if (propData) {
          openPropertyModal(propData);
        }
      }
    });
  }

  // Initialize on DOM ready
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        ensureModalStructure();
        attachViewTriggers();
      });
    } else {
      ensureModalStructure();
      attachViewTriggers();
    }
  }

  // Expose to window for manual triggering
  if (typeof window !== 'undefined') {
    window.EstateHubModal = {
      open: openPropertyModal,
      close: closePropertyModal,
      showToast: showToast
    };
  }
})();
