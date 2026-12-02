/**
 * EstateHub Frontend JSON Database & REST API Service
 * Pure client-side API system running directly in the frontend.
 * Uses JSON database stored in localStorage and initialized from data/db.json.
 * No backend server required!
 */
(function () {
  'use strict';

  const DB_STORAGE_KEY = 'estatehub_json_db';
  const TOKEN_KEY = 'estatehub_jwt_token';
  const USER_KEY = 'estatehub_auth_user';

  // Default seed database matching data/db.json
  const DEFAULT_SEED_DB = {
    users: [
      { id: 1, name: "Admin", email: "admin@estatehub.com", phone: "9876543210", role: "Admin", password: "Admin@Password10!" },
      { id: 2, name: "Nikhil Verma", email: "nikhil@gmail.com", phone: "9812345678", role: "Buyer", password: "Secret#Property10" }
    ],
    properties: [
      {
        id: 1,
        property_code: "prop-1",
        title: "Luxury Villa",
        type: "Villa",
        category: "Residential",
        status: "Available",
        price: "₹4.5 Cr",
        city: "Gurugram",
        location: "Sector 48, Golf Course Ext Road, Gurugram, Haryana",
        image_url: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
        beds: "5 Bedrooms",
        baths: "4 Bathrooms",
        area_sqft: "4,200 sq ft",
        agent_name: "Rohan Mehta"
      },
      {
        id: 2,
        property_code: "prop-2",
        title: "Modern Apartment",
        type: "Apartment",
        category: "Residential",
        status: "Under Negotiation",
        price: "₹85 Lakh",
        city: "Noida",
        location: "Sector 137, Expressway Corridor, Noida, Uttar Pradesh",
        image_url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
        beds: "3 Bedrooms",
        baths: "2 Bathrooms",
        area_sqft: "1,450 sq ft",
        agent_name: "Priya Sharma"
      },
      {
        id: 3,
        property_code: "prop-3",
        title: "Premium Penthouse",
        type: "Penthouse",
        category: "Residential",
        status: "Pending",
        price: "₹3.8 Cr",
        city: "Pune",
        location: "Koregaon Park North, Pune, Maharashtra",
        image_url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
        beds: "4 Bedrooms",
        baths: "4 Bathrooms",
        area_sqft: "3,600 sq ft",
        agent_name: "Rohan Mehta"
      },
      {
        id: 4,
        property_code: "prop-4",
        title: "Family House",
        type: "House",
        category: "Residential",
        status: "Sold",
        price: "₹1.6 Cr",
        city: "Jaipur",
        location: "Vaishali Nagar, Jaipur, Rajasthan",
        image_url: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80",
        beds: "4 Bedrooms",
        baths: "3 Bathrooms",
        area_sqft: "2,400 sq ft",
        agent_name: "Amit Verma"
      },
      {
        id: 5,
        property_code: "prop-5",
        title: "Commercial Office",
        type: "Commercial",
        category: "Commercial",
        status: "Rented",
        price: "₹1.2 Lakh/mo",
        city: "Mumbai",
        location: "Bandra-Kurla Complex (BKC), Mumbai, Maharashtra",
        image_url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
        beds: "—",
        baths: "4 Bathrooms",
        area_sqft: "3,800 sq ft",
        agent_name: "Neha Kapoor"
      },
      {
        id: 6,
        property_code: "prop-6",
        title: "Residential Plot",
        type: "Plot",
        category: "Residential",
        status: "Available",
        price: "₹45 Lakh",
        city: "Agra",
        location: "Fatehabad Road, Agra, Uttar Pradesh",
        image_url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
        beds: "—",
        baths: "—",
        area_sqft: "2,000 sq ft",
        agent_name: "Amit Verma"
      }
    ],
    agents: [
      { id: 1, name: "Rohan Mehta", email: "rohan.mehta@estatehub.com", phone: "+91 98100 11001", location: "Gurugram", experience_years: 8, properties_count: 24, avatar_text: "RM" },
      { id: 2, name: "Priya Sharma", email: "priya.sharma@estatehub.com", phone: "+91 98100 11002", location: "Noida", experience_years: 6, properties_count: 18, avatar_text: "PS" },
      { id: 3, name: "Amit Verma", email: "amit.verma@estatehub.com", phone: "+91 98100 11003", location: "Jaipur", experience_years: 10, properties_count: 31, avatar_text: "AV" },
      { id: 4, name: "Neha Kapoor", email: "neha.kapoor@estatehub.com", phone: "+91 98100 11004", location: "Mumbai", experience_years: 5, properties_count: 15, avatar_text: "NK" }
    ],
    customers: [
      { id: 1, customer_code: "C001", name: "Ananya Gupta", email: "ananya.g@mail.com", phone: "+91 98765 43210", interested_property: "Luxury Villa", location: "Gurugram", status: "Interested" },
      { id: 2, customer_code: "C002", name: "Vikram Singh", email: "vikram.s@mail.com", phone: "+91 98111 22334", interested_property: "Modern Apartment", location: "Noida", status: "Negotiating" },
      { id: 3, customer_code: "C003", name: "Sneha Iyer", email: "sneha.i@mail.com", phone: "+91 97000 11223", interested_property: "Premium Penthouse", location: "Pune", status: "Interested" },
      { id: 4, customer_code: "C004", name: "Rahul Nair", email: "rahul.n@mail.com", phone: "+91 99887 76655", interested_property: "Commercial Office", location: "Mumbai", status: "Converted" },
      { id: 5, customer_code: "C005", name: "Pooja Desai", email: "pooja.d@mail.com", phone: "+91 90909 12345", interested_property: "Residential Plot", location: "Agra", status: "Interested" },
      { id: 6, customer_code: "C006", name: "Meera Joshi", email: "meera.j@mail.com", phone: "+91 98230 45678", interested_property: "Family House", location: "Jaipur", status: "Converted" }
    ],
    inquiries: [
      { id: 1, inquiry_code: "INQ-101", customer_name: "Ananya Gupta", property_title: "Luxury Villa", agent_name: "Rohan Mehta", inquiry_date: "12 Sep 2026", message: "Is the price negotiable?", status: "New" },
      { id: 2, inquiry_code: "INQ-102", customer_name: "Vikram Singh", property_title: "Modern Apartment", agent_name: "Priya Sharma", inquiry_date: "10 Sep 2026", message: "Need home-loan details", status: "In Progress" },
      { id: 3, inquiry_code: "INQ-103", customer_name: "Sneha Iyer", property_title: "Premium Penthouse", agent_name: "Rohan Mehta", inquiry_date: "08 Sep 2026", message: "Can I visit this weekend?", status: "Contacted" },
      { id: 4, inquiry_code: "INQ-104", customer_name: "Rahul Nair", property_title: "Commercial Office", agent_name: "Neha Kapoor", inquiry_date: "05 Sep 2026", message: "Is parking available?", status: "Closed" },
      { id: 5, inquiry_code: "INQ-105", customer_name: "Pooja Desai", property_title: "Residential Plot", agent_name: "Amit Verma", inquiry_date: "02 Sep 2026", message: "Is the plot RERA approved?", status: "New" }
    ],
    visits: [
      { id: 1, visit_code: "V-201", customer_name: "Ananya Gupta", property_title: "Luxury Villa", agent_name: "Rohan Mehta", visit_date: "25 Sep 2026", visit_time: "11:00 AM", location: "Gurugram", status: "Scheduled" },
      { id: 2, visit_code: "V-202", customer_name: "Vikram Singh", property_title: "Modern Apartment", agent_name: "Priya Sharma", visit_date: "26 Sep 2026", visit_time: "04:00 PM", location: "Noida", status: "Pending" },
      { id: 3, visit_code: "V-203", customer_name: "Sneha Iyer", property_title: "Premium Penthouse", agent_name: "Rohan Mehta", visit_date: "28 Sep 2026", visit_time: "10:30 AM", location: "Pune", status: "Scheduled" },
      { id: 4, visit_code: "V-204", customer_name: "Rahul Nair", property_title: "Commercial Office", agent_name: "Neha Kapoor", visit_date: "15 Sep 2026", visit_time: "02:00 PM", location: "Mumbai", status: "Completed" },
      { id: 5, visit_code: "V-205", customer_name: "Pooja Desai", property_title: "Residential Plot", agent_name: "Amit Verma", visit_date: "18 Sep 2026", visit_time: "09:00 AM", location: "Agra", status: "Cancelled" }
    ],
    listings: [
      { id: 1, listing_code: "L-001", property_title: "Luxury Villa", state: "Available", type: "Villa", location: "Gurugram", price: "₹4.5 Cr", agent_name: "Rohan Mehta", customer_name: "Ananya Gupta" },
      { id: 2, listing_code: "L-002", property_title: "Modern Apartment", state: "Under Negotiation", type: "Apartment", location: "Noida", price: "₹85 Lakh", agent_name: "Priya Sharma", customer_name: "Vikram Singh" },
      { id: 3, listing_code: "L-003", property_title: "Family House", state: "Sold", type: "House", location: "Jaipur", price: "₹1.6 Cr", agent_name: "Amit Verma", customer_name: "Meera Joshi" },
      { id: 4, listing_code: "L-004", property_title: "Commercial Office", state: "Rented", type: "Commercial", location: "Mumbai", price: "₹1.2 Lakh/mo", agent_name: "Neha Kapoor", customer_name: "Rahul Nair" },
      { id: 5, listing_code: "L-005", property_title: "Premium Penthouse", state: "Pending", type: "Penthouse", location: "Pune", price: "₹3.8 Cr", agent_name: "Rohan Mehta", customer_name: "Sneha Iyer" },
      { id: 6, listing_code: "L-006", property_title: "Residential Plot", state: "Available", type: "Plot", location: "Agra", price: "₹45 Lakh", agent_name: "Amit Verma", customer_name: "Pooja Desai" }
    ]
  };

  // Helper to load or initialize database
  function getDb() {
    try {
      const stored = localStorage.getItem(DB_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {}

    // First time setup: Save default seed database
    saveDb(DEFAULT_SEED_DB);
    return JSON.parse(JSON.stringify(DEFAULT_SEED_DB));
  }

  function saveDb(data) {
    try {
      localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('Could not save to localStorage:', e);
    }
  }

  // Session & Token Helpers
  function getToken() {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch (e) {
      return null;
    }
  }

  function setSession(token, user) {
    try {
      if (token) localStorage.setItem(TOKEN_KEY, token);
      if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch (e) {}
  }

  function clearSession() {
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    } catch (e) {}
  }

  function getCurrentUser() {
    try {
      const stored = localStorage.getItem(USER_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  }

  // Artificial short delay to simulate real network API call
  function simulateDelay(ms = 120) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // ==========================================
  // REST API MODULES
  // ==========================================

  const EstateHubAPI = {
    getToken,
    setSession,
    clearSession,
    getCurrentUser,

    // 1. AUTHENTICATION APIS (POST /login, POST /register, GET /profile)
    auth: {
      async register(userData) {
        await simulateDelay();
        const { name, email, phone, role = 'Buyer', password } = userData;
        const db = getDb();

        const cleanEmail = (email || '').trim().toLowerCase();
        if (db.users.some(u => u.email.toLowerCase() === cleanEmail)) {
          return { ok: false, error: 'An account with this email address already exists.' };
        }

        const newUser = {
          id: Date.now(),
          name: name.trim(),
          email: cleanEmail,
          phone: phone || '',
          role,
          password
        };

        db.users.push(newUser);
        saveDb(db);

        const token = `jwt_simulated_${Date.now()}_${Math.random().toString(36).substring(2)}`;
        const userObj = { id: newUser.id, name: newUser.name, email: newUser.email, phone: newUser.phone, role: newUser.role };

        return {
          ok: true,
          data: {
            success: true,
            message: `Account registered successfully for ${newUser.name}!`,
            token,
            user: userObj
          }
        };
      },

      async login(credentials) {
        await simulateDelay();
        const { email, password } = credentials;
        const db = getDb();
        const cleanEmail = (email || '').trim().toLowerCase();

        const user = db.users.find(u => u.email.toLowerCase() === cleanEmail && u.password === password);
        if (!user) {
          return { ok: false, error: 'Invalid email address or password.' };
        }

        const token = `jwt_simulated_${Date.now()}_${Math.random().toString(36).substring(2)}`;
        const userObj = { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role };

        return {
          ok: true,
          data: {
            success: true,
            message: `Welcome back, ${user.name}!`,
            token,
            user: userObj
          }
        };
      },

      async getProfile() {
        await simulateDelay(50);
        const currentUser = getCurrentUser();
        if (!currentUser) {
          return { ok: false, error: 'Not authenticated' };
        }
        return { ok: true, data: { success: true, user: currentUser } };
      }
    },

    // 2. PROPERTIES CRUD APIS
    properties: {
      async getAll(params = {}) {
        await simulateDelay();
        const db = getDb();
        let items = db.properties || [];

        if (params.type && params.type !== 'All Types' && params.type !== 'All') {
          items = items.filter(p => (p.type || '').toLowerCase() === params.type.toLowerCase());
        }
        if (params.status && params.status !== 'All Status' && params.status !== 'All') {
          items = items.filter(p => (p.status || '').toLowerCase() === params.status.toLowerCase());
        }
        if (params.search) {
          const s = params.search.toLowerCase();
          items = items.filter(p => (p.title || '').toLowerCase().includes(s) || (p.city || '').toLowerCase().includes(s) || (p.location || '').toLowerCase().includes(s));
        }

        return {
          ok: true,
          data: { success: true, count: items.length, data: items }
        };
      },

      async getById(id) {
        await simulateDelay();
        const db = getDb();
        const item = db.properties.find(p => String(p.id) === String(id) || p.property_code === String(id));
        if (!item) return { ok: false, error: 'Property not found' };
        return { ok: true, data: { success: true, data: item } };
      },

      async create(propData) {
        await simulateDelay();
        const db = getDb();
        const newId = Date.now();
        const newProp = {
          id: newId,
          property_code: propData.property_code || `prop-${newId}`,
          title: propData.title,
          type: propData.type || 'Apartment',
          category: propData.category || 'Residential',
          status: propData.status || 'Available',
          price: propData.price || '₹1 Cr',
          city: propData.city || 'Gurugram',
          location: propData.location || `${propData.city || 'Gurugram'}, India`,
          image_url: propData.image_url || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
          beds: propData.beds || '3 Beds',
          baths: propData.baths || '2 Baths',
          area_sqft: propData.area_sqft || '1800 sq ft',
          agent_name: propData.agent_name || 'Rohan Mehta'
        };

        db.properties.unshift(newProp);
        saveDb(db);
        return { ok: true, data: { success: true, message: 'Property created!', propertyId: newId } };
      },

      async update(id, propData) {
        await simulateDelay();
        const db = getDb();
        const index = db.properties.findIndex(p => String(p.id) === String(id) || p.property_code === String(id));
        if (index === -1) return { ok: false, error: 'Property not found' };
        db.properties[index] = { ...db.properties[index], ...propData };
        saveDb(db);
        return { ok: true, data: { success: true, message: 'Property updated!' } };
      },

      async delete(id) {
        await simulateDelay();
        const db = getDb();
        db.properties = db.properties.filter(p => String(p.id) !== String(id) && p.property_code !== String(id));
        saveDb(db);
        return { ok: true, data: { success: true, message: 'Property deleted!' } };
      }
    },

    // 3. AGENTS CRUD APIS
    agents: {
      async getAll() {
        await simulateDelay();
        const db = getDb();
        return { ok: true, data: { success: true, count: db.agents.length, data: db.agents } };
      },
      async getById(id) {
        await simulateDelay();
        const db = getDb();
        const agent = db.agents.find(a => String(a.id) === String(id));
        if (!agent) return { ok: false, error: 'Agent not found' };
        return { ok: true, data: { success: true, data: agent } };
      },
      async create(agentData) {
        await simulateDelay();
        const db = getDb();
        const newAgent = { id: Date.now(), ...agentData };
        db.agents.push(newAgent);
        saveDb(db);
        return { ok: true, data: { success: true, message: 'Agent added!' } };
      },
      async update(id, agentData) {
        await simulateDelay();
        const db = getDb();
        const idx = db.agents.findIndex(a => String(a.id) === String(id));
        if (idx === -1) return { ok: false, error: 'Agent not found' };
        db.agents[idx] = { ...db.agents[idx], ...agentData };
        saveDb(db);
        return { ok: true, data: { success: true, message: 'Agent updated!' } };
      },
      async delete(id) {
        await simulateDelay();
        const db = getDb();
        db.agents = db.agents.filter(a => String(a.id) !== String(id));
        saveDb(db);
        return { ok: true, data: { success: true, message: 'Agent deleted!' } };
      }
    },

    // 4. CUSTOMERS CRUD APIS
    customers: {
      async getAll(search = '') {
        await simulateDelay();
        const db = getDb();
        let items = db.customers || [];
        if (search) {
          const s = search.toLowerCase();
          items = items.filter(c => (c.name || '').toLowerCase().includes(s) || (c.email || '').toLowerCase().includes(s) || (c.phone || '').includes(s) || (c.location || '').toLowerCase().includes(s));
        }
        return { ok: true, data: { success: true, count: items.length, data: items } };
      },
      async getById(id) {
        await simulateDelay();
        const db = getDb();
        const cust = db.customers.find(c => String(c.id) === String(id) || c.customer_code === String(id));
        if (!cust) return { ok: false, error: 'Customer not found' };
        return { ok: true, data: { success: true, data: cust } };
      },
      async create(customerData) {
        await simulateDelay();
        const db = getDb();
        const count = (db.customers || []).length + 1;
        const code = customerData.customer_code || `C${String(count).padStart(3, '0')}`;
        const newCust = { id: Date.now(), customer_code: code, status: 'Interested', ...customerData };
        db.customers.unshift(newCust);
        saveDb(db);
        return { ok: true, data: { success: true, message: 'Customer created!', customerCode: code } };
      },
      async update(id, customerData) {
        await simulateDelay();
        const db = getDb();
        const idx = db.customers.findIndex(c => String(c.id) === String(id) || c.customer_code === String(id));
        if (idx === -1) return { ok: false, error: 'Customer not found' };
        db.customers[idx] = { ...db.customers[idx], ...customerData };
        saveDb(db);
        return { ok: true, data: { success: true, message: 'Customer updated!' } };
      },
      async delete(id) {
        await simulateDelay();
        const db = getDb();
        db.customers = db.customers.filter(c => String(c.id) !== String(id) && c.customer_code !== String(id));
        saveDb(db);
        return { ok: true, data: { success: true, message: 'Customer deleted!' } };
      }
    },

    // 5. INQUIRIES CRUD APIS
    inquiries: {
      async getAll(params = {}) {
        await simulateDelay();
        const db = getDb();
        let items = db.inquiries || [];

        if (params.status && params.status !== 'All') {
          items = items.filter(i => (i.status || '').toLowerCase() === params.status.toLowerCase());
        }

        const stats = {
          total: items.length,
          new: items.filter(i => (i.status || '').toLowerCase() === 'new').length,
          contacted: items.filter(i => (i.status || '').toLowerCase() === 'contacted').length,
          inProgress: items.filter(i => (i.status || '').toLowerCase().includes('progress')).length,
          closed: items.filter(i => (i.status || '').toLowerCase() === 'closed').length
        };

        return { ok: true, data: { success: true, stats, count: items.length, data: items } };
      },
      async create(inquiryData) {
        await simulateDelay();
        const db = getDb();
        const count = (db.inquiries || []).length + 101;
        const code = `INQ-${count}`;
        const newInq = {
          id: Date.now(),
          inquiry_code: code,
          customer_name: inquiryData.customer_name || 'Client',
          property_title: inquiryData.property_title || 'Property',
          agent_name: inquiryData.agent_name || 'Rohan Mehta',
          inquiry_date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
          message: inquiryData.message || 'Interested in property',
          status: 'New'
        };
        db.inquiries.unshift(newInq);
        saveDb(db);
        return { ok: true, data: { success: true, message: 'Inquiry submitted!', inquiryCode: code } };
      },
      async update(id, updateData) {
        await simulateDelay();
        const db = getDb();
        const idx = db.inquiries.findIndex(i => String(i.id) === String(id) || i.inquiry_code === String(id));
        if (idx === -1) return { ok: false, error: 'Inquiry not found' };
        db.inquiries[idx] = { ...db.inquiries[idx], ...updateData };
        saveDb(db);
        return { ok: true, data: { success: true, message: 'Inquiry updated!' } };
      },
      async delete(id) {
        await simulateDelay();
        const db = getDb();
        db.inquiries = db.inquiries.filter(i => String(i.id) !== String(id) && i.inquiry_code !== String(id));
        saveDb(db);
        return { ok: true, data: { success: true, message: 'Inquiry deleted!' } };
      }
    },

    // 6. VISITS CRUD APIS
    visits: {
      async getAll(params = {}) {
        await simulateDelay();
        const db = getDb();
        let items = db.visits || [];

        if (params.search) {
          const s = params.search.toLowerCase();
          items = items.filter(v => (v.customer_name || '').toLowerCase().includes(s) || (v.property_title || '').toLowerCase().includes(s));
        }

        const upcoming = items.filter(v => (v.status || '').toLowerCase() === 'scheduled');
        return { ok: true, data: { success: true, upcoming, count: items.length, data: items } };
      },
      async create(visitData) {
        await simulateDelay();
        const db = getDb();
        const count = (db.visits || []).length + 201;
        const code = `V-${count}`;
        const newVisit = {
          id: Date.now(),
          visit_code: code,
          customer_name: visitData.customer_name || 'Client',
          property_title: visitData.property_title || 'Property',
          agent_name: visitData.agent_name || 'Rohan Mehta',
          visit_date: visitData.visit_date || 'Tomorrow',
          visit_time: visitData.visit_time || '11:00 AM',
          location: visitData.location || 'Gurugram',
          status: 'Scheduled'
        };
        db.visits.unshift(newVisit);
        saveDb(db);
        return { ok: true, data: { success: true, message: 'Visit scheduled!', visitCode: code } };
      },
      async update(id, updateData) {
        await simulateDelay();
        const db = getDb();
        const idx = db.visits.findIndex(v => String(v.id) === String(id) || v.visit_code === String(id));
        if (idx === -1) return { ok: false, error: 'Visit not found' };
        db.visits[idx] = { ...db.visits[idx], ...updateData };
        saveDb(db);
        return { ok: true, data: { success: true, message: 'Visit updated!' } };
      },
      async delete(id) {
        await simulateDelay();
        const db = getDb();
        db.visits = db.visits.filter(v => String(v.id) !== String(id) && v.visit_code !== String(id));
        saveDb(db);
        return { ok: true, data: { success: true, message: 'Visit deleted!' } };
      }
    },

    // 7. LISTINGS CRUD APIS
    listings: {
      async getAll(params = {}) {
        await simulateDelay();
        const db = getDb();
        let items = db.listings || [];

        if (params.state && params.state !== 'All States' && params.state !== 'All') {
          items = items.filter(l => (l.state || '').toLowerCase() === params.state.toLowerCase());
        }

        const stats = {
          total: items.length,
          available: items.filter(l => (l.state || '').toLowerCase() === 'available').length,
          sold: items.filter(l => (l.state || '').toLowerCase() === 'sold').length,
          rented: items.filter(l => (l.state || '').toLowerCase() === 'rented').length,
          underNegotiation: items.filter(l => (l.state || '').toLowerCase().includes('negotiation')).length,
          pending: items.filter(l => (l.state || '').toLowerCase() === 'pending').length
        };

        return { ok: true, data: { success: true, stats, count: items.length, data: items } };
      },
      async create(listingData) {
        await simulateDelay();
        const db = getDb();
        const count = (db.listings || []).length + 1;
        const code = `L-${String(count).padStart(3, '0')}`;
        const newListing = {
          id: Date.now(),
          listing_code: code,
          property_title: listingData.property_title,
          state: listingData.state || 'Available',
          type: listingData.type || 'Apartment',
          location: listingData.location || 'Gurugram',
          price: listingData.price || '₹1 Cr',
          agent_name: listingData.agent_name || 'Rohan Mehta',
          customer_name: listingData.customer_name || '—'
        };
        db.listings.unshift(newListing);
        saveDb(db);
        return { ok: true, data: { success: true, message: 'Listing created!', listingCode: code } };
      },
      async update(id, updateData) {
        await simulateDelay();
        const db = getDb();
        const idx = db.listings.findIndex(l => String(l.id) === String(id) || l.listing_code === String(id));
        if (idx === -1) return { ok: false, error: 'Listing not found' };
        db.listings[idx] = { ...db.listings[idx], ...updateData };
        saveDb(db);
        return { ok: true, data: { success: true, message: 'Listing updated!' } };
      },
      async delete(id) {
        await simulateDelay();
        const db = getDb();
        db.listings = db.listings.filter(l => String(l.id) !== String(id) && l.listing_code !== String(id));
        saveDb(db);
        return { ok: true, data: { success: true, message: 'Listing deleted!' } };
      }
    }
  };

  // Expose EstateHubAPI globally
  if (typeof window !== 'undefined') {
    window.EstateHubAPI = EstateHubAPI;
  }
})();
