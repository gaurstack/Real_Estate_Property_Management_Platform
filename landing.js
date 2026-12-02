// Landing Page Interactivity Controller for EstateHub
(function () {
  'use strict';

  function initLandingFeatures() {
    setupCategoryFilters();
    setupHeroSearch();
    setupHeroTypeTabs();
    setupMobileMenu();
    setupSmoothScroll();
  }

  // 1. Category Filter Buttons (All, Villa, Apartment, Penthouse, etc.)
  function setupCategoryFilters() {
    const filterContainer = document.getElementById('propertyFilterTabs');
    const cards = document.querySelectorAll('.landing-prop-card');

    if (!filterContainer || !cards.length) return;

    filterContainer.addEventListener('click', function (e) {
      const btn = e.target.closest('.prop-filter-btn');
      if (!btn) return;

      // Update active button state
      filterContainer.querySelectorAll('.prop-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.dataset.filter || 'all';

      cards.forEach(card => {
        const category = card.dataset.category || '';
        if (filterVal === 'all' || category.toLowerCase() === filterVal.toLowerCase()) {
          card.style.display = 'flex';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }

  // 2. Hero Search Bar (Location, Type, Budget)
  function setupHeroSearch() {
    const searchForm = document.getElementById('landingSearchForm');
    const locationSelect = document.getElementById('searchLocation');
    const typeSelect = document.getElementById('searchType');
    const budgetSelect = document.getElementById('searchBudget');
    const cards = document.querySelectorAll('.landing-prop-card');

    if (!searchForm || !cards.length) return;

    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const selectedLoc = (locationSelect?.value || '').toLowerCase();
      const selectedType = (typeSelect?.value || '').toLowerCase();

      let matchedCount = 0;

      cards.forEach(card => {
        const cardLoc = (card.querySelector('.card-prop-loc')?.textContent || '').toLowerCase();
        const cardCategory = (card.dataset.category || '').toLowerCase();

        let matchesLoc = !selectedLoc || cardLoc.includes(selectedLoc);
        let matchesType = !selectedType || cardCategory.includes(selectedType);

        if (matchesLoc && matchesType) {
          card.style.display = 'flex';
          matchedCount++;
        } else {
          card.style.display = 'none';
        }
      });

      // Smooth scroll down to properties section
      const propSection = document.getElementById('properties');
      if (propSection) {
        propSection.scrollIntoView({ behavior: 'smooth' });
      }

      // Show toast if results found
      if (window.EstateHubModal && window.EstateHubModal.showToast) {
        if (matchedCount > 0) {
          window.EstateHubModal.showToast(`Found ${matchedCount} properties matching your search!`);
        } else {
          window.EstateHubModal.showToast('No exact matches found. Showing all listings.');
          cards.forEach(c => c.style.display = 'flex');
        }
      }
    });
  }

  // 3. Hero Type Tabs (All Properties, Buy Property, Rent, Commercial)
  function setupHeroTypeTabs() {
    const tabs = document.querySelectorAll('.search-type-tabs .search-tab-btn');
    const typeSelect = document.getElementById('searchType');

    tabs.forEach(tab => {
      tab.addEventListener('click', function () {
        tabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');

        const tabText = this.textContent.trim().toLowerCase();
        if (typeSelect) {
          if (tabText.includes('commercial')) {
            typeSelect.value = 'Commercial';
          } else if (tabText.includes('rent')) {
            typeSelect.value = 'Commercial'; // or rental office
          } else if (tabText.includes('buy')) {
            typeSelect.value = 'Villa';
          } else {
            typeSelect.value = '';
          }
        }
      });
    });
  }

  // 4. Mobile Menu Navigation
  function setupMobileMenu() {
    const toggleBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (toggleBtn && navLinks) {
      toggleBtn.addEventListener('click', function () {
        const isVisible = navLinks.style.display === 'flex';
        navLinks.style.display = isVisible ? 'none' : 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = '#ffffff';
        navLinks.style.padding = '20px';
        navLinks.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
      });
    }
  }

  // 5. Smooth Scrolling for Internal Links
  function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#' || !targetId) return;

        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  // Initialize on DOM ready
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initLandingFeatures);
    } else {
      initLandingFeatures();
    }
  }
})();
