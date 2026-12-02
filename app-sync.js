/**
 * EstateHub Data Synchronization Script
 * Dynamically connects HTML pages with REST API endpoints using fetch()
 * Falls back gracefully to original static elements if the backend is offline.
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const api = window.EstateHubAPI;
    if (!api) return;

    const path = window.location.pathname.toLowerCase();

    if (path.includes('properties.html')) {
      initPropertiesPage(api);
    } else if (path.includes('agents.html')) {
      initAgentsPage(api);
    } else if (path.includes('customers.html')) {
      initCustomersPage(api);
    } else if (path.includes('inquiries.html')) {
      initInquiriesPage(api);
    } else if (path.includes('visits.html')) {
      initVisitsPage(api);
    } else if (path.includes('listings.html')) {
      initListingsPage(api);
    } else if (path.endsWith('index.html') && path.includes('/html/')) {
      initDashboardPage(api);
    }
  });

  // ==========================================
  // 1. PROPERTIES PAGE
  // ==========================================
  async function initPropertiesPage(api) {
    const grid = document.querySelector('.property-grid');
    const searchInput = document.querySelector('.toolbar input[type="search"]');
    const typeSelect = document.querySelectorAll('.toolbar select')[0];
    const statusSelect = document.querySelectorAll('.toolbar select')[1];
    const addBtn = document.querySelector('.toolbar button.btn');

    async function loadProperties() {
      const type = typeSelect ? typeSelect.value : '';
      const status = statusSelect ? statusSelect.value : '';
      const search = searchInput ? searchInput.value.trim() : '';

      const res = await api.properties.getAll({ type, status, search });
      if (!res.ok || !res.data || !res.data.data || res.data.data.length === 0) {
        return; // Retain fallback static HTML if offline or empty
      }

      if (grid) {
        grid.innerHTML = '';
        res.data.data.forEach(prop => {
          const badgeClass = (prop.status || 'available').toLowerCase().replace(/\s+/g, '-');
          const card = document.createElement('article');
          card.className = 'property-card';
          card.innerHTML = `
            <img src="${prop.image_url}" alt="${prop.title}">
            <div class="card-body">
              <span class="badge ${badgeClass}">${prop.status || 'Available'}</span>
              <h3>${prop.title}</h3>
              <p class="muted">📍 ${prop.city || 'India'} • ${prop.type}</p>
              <ul class="specs">
                <li>${prop.beds || '—'}</li>
                <li>${prop.baths || '—'}</li>
                <li>${prop.area_sqft || '—'}</li>
              </ul>
              <p class="price">${prop.price}</p>
              <p class="muted">Agent: ${prop.agent_name || 'Admin'}</p>
              <button type="button" class="btn btn-view-property" data-property-id="${prop.property_code || prop.id}">View Details</button>
            </div>
          `;
          grid.appendChild(card);
        });

        // Re-attach modal opener events
        if (window.EstateHubModal && window.EstateHubModal.attachModalOpeners) {
          window.EstateHubModal.attachModalOpeners();
        }
      }
    }

    if (searchInput) searchInput.addEventListener('input', debounce(loadProperties, 350));
    if (typeSelect) typeSelect.addEventListener('change', loadProperties);
    if (statusSelect) statusSelect.addEventListener('change', loadProperties);

    if (addBtn) {
      addBtn.addEventListener('click', async () => {
        const title = prompt('Enter Property Title (e.g. Royal Palm Residency):');
        if (!title) return;
        const type = prompt('Enter Property Type (Villa / Apartment / Penthouse / Commercial / Plot):', 'Apartment');
        const price = prompt('Enter Price (e.g. ₹95 Lakh):', '₹95 Lakh');
        const city = prompt('Enter City (e.g. Gurugram):', 'Gurugram');

        const res = await api.properties.create({
          title,
          type: type || 'Apartment',
          price: price || '₹1 Cr',
          city: city || 'Gurugram'
        });

        if (res.ok) {
          alert('✅ Property added successfully!');
          loadProperties();
        } else {
          alert('❌ ' + (res.error || 'Failed to add property.'));
        }
      });
    }

    loadProperties();
  }

  // ==========================================
  // 2. AGENTS PAGE
  // ==========================================
  async function initAgentsPage(api) {
    const grid = document.querySelector('.agent-grid');
    if (!grid) return;

    const res = await api.agents.getAll();
    if (!res.ok || !res.data || !res.data.data || res.data.data.length === 0) return;

    grid.innerHTML = '';
    res.data.data.forEach(agent => {
      const card = document.createElement('article');
      card.className = 'agent-card';
      card.innerHTML = `
        <div class="avatar">${agent.avatar_text || 'AG'}</div>
        <h3>${agent.name}</h3>
        <p>✉ ${agent.email}</p>
        <p>📞 ${agent.phone}</p>
        <p>📍 ${agent.location}</p>
        <p class="highlight">${agent.experience_years} Years • ${agent.properties_count} Properties</p>
        <a href="mailto:${agent.email}" class="btn">Contact Agent</a>
      `;
      grid.appendChild(card);
    });
  }

  // ==========================================
  // 3. CUSTOMERS PAGE
  // ==========================================
  async function initCustomersPage(api) {
    const tbody = document.querySelector('table tbody');
    const searchInput = document.querySelector('.toolbar input[type="search"]');
    const addBtn = document.querySelector('.toolbar button.btn');

    async function loadCustomers() {
      const search = searchInput ? searchInput.value.trim() : '';
      const res = await api.customers.getAll(search);
      if (!res.ok || !res.data || !res.data.data || res.data.data.length === 0) return;

      if (tbody) {
        tbody.innerHTML = '';
        res.data.data.forEach(cust => {
          const badgeClass = (cust.status || '').toLowerCase() === 'converted' ? 'completed' : ((cust.status || '').toLowerCase() === 'negotiating' ? 'pending' : 'contacted');
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td class="customer-id">${cust.customer_code || cust.id}</td>
            <td>${cust.name}</td>
            <td>${cust.email}</td>
            <td>${cust.phone}</td>
            <td>${cust.interested_property || '—'}</td>
            <td>${cust.location || '—'}</td>
            <td><span class="badge ${badgeClass}">${cust.status || 'Interested'}</span></td>
            <td>
              <a href="#" class="btn sm btn-edit-cust" data-id="${cust.id}">Edit</a>
              <a href="#" class="btn sm danger btn-delete-cust" data-id="${cust.id}">Delete</a>
            </td>
          `;
          tbody.appendChild(tr);
        });

        // Edit handlers
        tbody.querySelectorAll('.btn-edit-cust').forEach(btn => {
          btn.addEventListener('click', async (e) => {
            e.preventDefault();
            const id = btn.dataset.id;
            const newStatus = prompt('Update Status (Interested / Negotiating / Converted):', 'Negotiating');
            if (!newStatus) return;
            const updateRes = await api.customers.update(id, { status: newStatus });
            if (updateRes.ok) {
              alert('Customer status updated!');
              loadCustomers();
            }
          });
        });

        // Delete handlers
        tbody.querySelectorAll('.btn-delete-cust').forEach(btn => {
          btn.addEventListener('click', async (e) => {
            e.preventDefault();
            const id = btn.dataset.id;
            if (confirm('Are you sure you want to delete this customer record?')) {
              const delRes = await api.customers.delete(id);
              if (delRes.ok) {
                alert('Customer deleted.');
                loadCustomers();
              }
            }
          });
        });
      }
    }

    if (searchInput) searchInput.addEventListener('input', debounce(loadCustomers, 350));

    if (addBtn) {
      addBtn.addEventListener('click', async () => {
        const name = prompt('Customer Full Name:');
        if (!name) return;
        const email = prompt('Customer Email:');
        const phone = prompt('Customer Phone (10 digits):');
        const property = prompt('Interested Property Title (e.g. Luxury Villa):', 'Luxury Villa');
        const location = prompt('Customer City / Location:', 'Gurugram');

        const res = await api.customers.create({
          name,
          email: email || `${name.toLowerCase().replace(/\s+/g, '')}@mail.com`,
          phone: phone || '+91 98765 00000',
          interested_property: property,
          location: location || 'Gurugram',
          status: 'Interested'
        });

        if (res.ok) {
          alert('✅ Customer added successfully!');
          loadCustomers();
        } else {
          alert('❌ ' + (res.error || 'Failed to add customer.'));
        }
      });
    }

    loadCustomers();
  }

  // ==========================================
  // 4. INQUIRIES PAGE
  // ==========================================
  async function initInquiriesPage(api) {
    const tbody = document.querySelector('table tbody');
    const summaryCards = document.querySelectorAll('.summary-cards .summary-card strong');

    async function loadInquiries() {
      const res = await api.inquiries.getAll();
      if (!res.ok || !res.data) return;

      // Update summary cards
      if (res.data.stats && summaryCards.length >= 4) {
        summaryCards[0].textContent = res.data.stats.new || 0;
        summaryCards[1].textContent = res.data.stats.contacted || 0;
        summaryCards[2].textContent = res.data.stats.inProgress || 0;
        summaryCards[3].textContent = res.data.stats.closed || 0;
      }

      if (tbody && res.data.data && res.data.data.length > 0) {
        tbody.innerHTML = '';
        res.data.data.forEach(inq => {
          let badgeClass = 'new';
          const st = (inq.status || '').toLowerCase();
          if (st.includes('progress')) badgeClass = 'progress';
          else if (st.includes('contact')) badgeClass = 'contacted';
          else if (st.includes('closed')) badgeClass = 'closed';

          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td>${inq.inquiry_code || inq.id}</td>
            <td>${inq.customer_name}</td>
            <td>${inq.property_title}</td>
            <td>${inq.agent_name || 'Admin'}</td>
            <td>${inq.inquiry_date || 'Recent'}</td>
            <td>${inq.message || '—'}</td>
            <td><span class="badge ${badgeClass}">${inq.status || 'New'}</span></td>
            <td><a href="#" class="btn sm btn-view-inq" data-id="${inq.id}">View</a></td>
          `;
          tbody.appendChild(tr);
        });

        tbody.querySelectorAll('.btn-view-inq').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            const inq = res.data.data.find(item => String(item.id) === String(btn.dataset.id));
            if (inq) {
              alert(`Inquiry Details:\n\nCustomer: ${inq.customer_name}\nProperty: ${inq.property_title}\nAgent: ${inq.agent_name}\nStatus: ${inq.status}\nMessage: ${inq.message}`);
            }
          });
        });
      }
    }

    loadInquiries();
  }

  // ==========================================
  // 5. VISITS PAGE
  // ==========================================
  async function initVisitsPage(api) {
    const tbody = document.querySelector('table tbody');
    const upcomingList = document.querySelector('.upcoming-list');
    const scheduleBtn = document.querySelector('.toolbar button.btn');
    const searchInput = document.querySelector('.toolbar input[type="search"]');

    async function loadVisits() {
      const search = searchInput ? searchInput.value.trim() : '';
      const res = await api.visits.getAll({ search });
      if (!res.ok || !res.data) return;

      // Update upcoming list cards
      if (upcomingList && res.data.upcoming && res.data.upcoming.length > 0) {
        upcomingList.innerHTML = '';
        res.data.upcoming.slice(0, 3).forEach(v => {
          const card = document.createElement('article');
          card.className = 'visit-card';
          card.innerHTML = `
            <p class="visit-date">${v.visit_date} • ${v.visit_time}</p>
            <h3>${v.property_title}</h3>
            <p class="muted">${v.customer_name} with ${v.agent_name}</p>
          `;
          upcomingList.appendChild(card);
        });
      }

      // Update table
      if (tbody && res.data.data && res.data.data.length > 0) {
        tbody.innerHTML = '';
        res.data.data.forEach(v => {
          const badgeClass = (v.status || '').toLowerCase();
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td>${v.visit_code || v.id}</td>
            <td>${v.customer_name}</td>
            <td>${v.property_title}</td>
            <td>${v.agent_name}</td>
            <td>${v.visit_date}</td>
            <td>${v.visit_time}</td>
            <td>${v.location || '—'}</td>
            <td><span class="badge ${badgeClass}">${v.status || 'Scheduled'}</span></td>
          `;
          tbody.appendChild(tr);
        });
      }
    }

    if (searchInput) searchInput.addEventListener('input', debounce(loadVisits, 350));

    if (scheduleBtn) {
      scheduleBtn.onclick = async () => {
        const customer = prompt('Customer Name:');
        if (!customer) return;
        const property = prompt('Property Title (e.g. Luxury Villa):', 'Luxury Villa');
        const date = prompt('Visit Date (e.g. 28 Sep 2026):', 'Tomorrow');
        const time = prompt('Visit Time (e.g. 11:00 AM):', '11:00 AM');
        const agent = prompt('Assigned Agent (e.g. Rohan Mehta):', 'Rohan Mehta');

        const res = await api.visits.create({
          customer_name: customer,
          property_title: property,
          visit_date: date,
          visit_time: time,
          agent_name: agent
        });

        if (res.ok) {
          alert('✅ Visit Scheduled Successfully!');
          loadVisits();
        }
      };
    }

    loadVisits();
  }

  // ==========================================
  // 6. LISTINGS PAGE
  // ==========================================
  async function initListingsPage(api) {
    const tbody = document.querySelector('table tbody');
    const stateSummary = document.querySelector('.state-summary');
    const stateSelect = document.querySelector('.toolbar select');
    const searchInput = document.querySelector('.toolbar input[type="search"]');
    const addBtn = document.querySelector('.toolbar button.btn');

    async function loadListings() {
      const state = stateSelect ? stateSelect.value : '';
      const search = searchInput ? searchInput.value.trim() : '';

      const res = await api.listings.getAll({ state, search });
      if (!res.ok || !res.data) return;

      // Update state summary chips
      if (stateSummary && res.data.stats) {
        stateSummary.innerHTML = `
          <span class="badge available">Available: ${res.data.stats.available || 0}</span>
          <span class="badge sold">Sold: ${res.data.stats.sold || 0}</span>
          <span class="badge rented">Rented: ${res.data.stats.rented || 0}</span>
          <span class="badge negotiation">Under Negotiation: ${res.data.stats.underNegotiation || 0}</span>
          <span class="badge pending">Pending: ${res.data.stats.pending || 0}</span>
        `;
      }

      if (tbody && res.data.data && res.data.data.length > 0) {
        tbody.innerHTML = '';
        res.data.data.forEach(item => {
          let badgeClass = (item.state || '').toLowerCase().replace(/\s+/g, '-');
          if (badgeClass.includes('negotiation')) badgeClass = 'negotiation';

          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td>${item.listing_code || item.id}</td>
            <td><strong>${item.property_title}</strong></td>
            <td><span class="badge ${badgeClass}">${item.state || 'Available'}</span></td>
            <td>${item.type}</td>
            <td>${item.location}</td>
            <td class="listing-price">${item.price}</td>
            <td>${item.agent_name}</td>
            <td>${item.customer_name || '—'}</td>
            <td><button type="button" class="btn sm btn-view-property" data-property-id="${item.property_title}">View Property</button></td>
          `;
          tbody.appendChild(tr);
        });

        if (window.EstateHubModal && window.EstateHubModal.attachModalOpeners) {
          window.EstateHubModal.attachModalOpeners();
        }
      }
    }

    if (stateSelect) stateSelect.addEventListener('change', loadListings);
    if (searchInput) searchInput.addEventListener('input', debounce(loadListings, 350));

    if (addBtn) {
      addBtn.addEventListener('click', async () => {
        const title = prompt('Property Title:');
        if (!title) return;
        const type = prompt('Property Type (Villa/Apartment/Commercial/Plot):', 'Apartment');
        const price = prompt('Listing Price (e.g. ₹95 Lakh):', '₹95 Lakh');
        const agent = prompt('Agent Name:', 'Rohan Mehta');
        const location = prompt('Location:', 'Gurugram');

        const res = await api.listings.create({
          property_title: title,
          type,
          price,
          agent_name: agent,
          location,
          state: 'Available'
        });

        if (res.ok) {
          alert('✅ Listing created successfully!');
          loadListings();
        }
      });
    }

    loadListings();
  }

  // ==========================================
  // 7. DASHBOARD PAGE
  // ==========================================
  async function initDashboardPage(api) {
    const statCards = document.querySelectorAll('.dashboard-stats .stat-card p');

    // Fetch dynamic counts in parallel
    try {
      const [propsRes, agentsRes, custsRes, inqRes, visitsRes] = await Promise.all([
        api.properties.getAll(),
        api.agents.getAll(),
        api.customers.getAll(),
        api.inquiries.getAll(),
        api.visits.getAll()
      ]);

      if (statCards.length >= 6) {
        if (propsRes.ok && propsRes.data?.count !== undefined) {
          statCards[0].textContent = propsRes.data.count;
          const availableCount = (propsRes.data.data || []).filter(p => (p.status || '').toLowerCase() === 'available').length;
          statCards[1].textContent = availableCount;
        }
        if (agentsRes.ok && agentsRes.data?.count !== undefined) {
          statCards[2].textContent = agentsRes.data.count;
        }
        if (custsRes.ok && custsRes.data?.count !== undefined) {
          statCards[3].textContent = custsRes.data.count;
        }
        if (inqRes.ok && inqRes.data?.stats?.new !== undefined) {
          statCards[4].textContent = inqRes.data.stats.new;
        }
        if (visitsRes.ok && visitsRes.data?.upcoming !== undefined) {
          statCards[5].textContent = visitsRes.data.upcoming.length;
        }
      }
    } catch (e) {
      console.warn('Dashboard sync skipped (using default values):', e);
    }
  }

  // Utility: debounce for search inputs
  function debounce(func, delay = 300) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  }
})();
