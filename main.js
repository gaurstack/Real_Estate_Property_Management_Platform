/**
 * EstateHub - Real Estate Property Management Platform
 * Main JavaScript Application Entry & Global Utilities
 * 
 * Directory Structure:
 *  - js/properties-data.js : Centralized property listings, specifications & amenities data
 *  - js/property-modal.js  : "View Property" details modal popup, tour booking & inquiry handler
 *  - js/auth.js            : User login, register, role management & strict 10-char password validation
 *  - js/landing.js         : Landing page hero search, category filters & interactive widgets
 *  - js/main.js            : Global orchestrator, toast alerts & application setup
 */

(function () {
  'use strict';

  const APP_CONFIG = {
    name: 'EstateHub',
    version: '2.0.0',
    currency: '₹',
    supportPhone: '+91 98765 43210',
    supportEmail: 'support@estatehub.com'
  };

  // Log platform readiness
  console.log(`[${APP_CONFIG.name}] Platform initialized. Version: ${APP_CONFIG.version}`);

  // Global helper for toast messages
  function showNotification(message, type = 'info') {
    if (window.EstateHubModal && window.EstateHubModal.showToast) {
      window.EstateHubModal.showToast(message, type);
    } else {
      alert(message);
    }
  }

  // Quick helper to format Indian currency
  function formatCurrency(amount) {
    if (typeof amount !== 'number') return amount;
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  }

  // Expose global EstateHub namespace
  if (typeof window !== 'undefined') {
    window.EstateHub = {
      config: APP_CONFIG,
      notify: showNotification,
      formatCurrency: formatCurrency
    };
  }
})();
