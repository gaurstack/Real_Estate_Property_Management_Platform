// Authentication & Password Validation Controller for EstateHub (Stateless - No Data Storage)
(function () {
  'use strict';

  // Clear session data upon explicit logout
  function purgeStoredData() {
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.removeItem('estatehub_jwt_token');
        localStorage.removeItem('estatehub_auth_user');
        localStorage.removeItem('estatehub_users');
        localStorage.removeItem('estatehub_current_user');
      } catch (e) {
        // Storage access restricted or disabled
      }
    }
    if (typeof sessionStorage !== 'undefined') {
      try {
        sessionStorage.clear();
      } catch (e) {}
    }
  }

  // In-memory demo credentials for instant testing (not saved to disk/storage)
  const DEMO_ACCOUNTS = [
    { email: 'admin@estatehub.com', password: 'Admin@Password10!', name: 'Admin', role: 'Admin' },
    { email: 'nikhil@gmail.com', password: 'Secret#Property10', name: 'Nikhil Verma', role: 'Buyer' }
  ];

  // Password validation engine: length >= 10, capital, small, special character, number
  function testPasswordRules(password) {
    return {
      length: password.length >= 10,
      capital: /[A-Z]/.test(password),
      small: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~`§±]/.test(password)
    };
  }

  function isPasswordFullyValid(password) {
    const rules = testPasswordRules(password);
    return rules.length && rules.capital && rules.small && rules.number && rules.special;
  }

  // Calculate strength percentage
  function getStrengthScore(password) {
    const rules = testPasswordRules(password);
    let count = 0;
    if (rules.length) count++;
    if (rules.capital) count++;
    if (rules.small) count++;
    if (rules.number) count++;
    if (rules.special) count++;

    // Extra points for longer password
    if (password.length >= 14) count += 0.5;

    const percentage = Math.min(100, Math.round((count / 5.5) * 100));
    let label = 'Too Weak';
    let color = '#ef4444'; // Red

    if (percentage >= 100) {
      label = 'Very Strong 💪';
      color = '#16a34a'; // Green
    } else if (percentage >= 75) {
      label = 'Strong 🛡️';
      color = '#22c55e'; // Light green
    } else if (percentage >= 50) {
      label = 'Medium ⚠️';
      color = '#f59e0b'; // Amber
    } else if (percentage >= 25) {
      label = 'Weak ❌';
      color = '#f97316'; // Orange
    }

    return { percentage, label, color };
  }

  // Setup Register Page logic
  function setupRegisterPage() {
    const regForm = document.getElementById('estateRegisterForm');
    const pwInput = document.getElementById('regPassword');
    const confirmInput = document.getElementById('regConfirmPassword');
    const alertBox = document.getElementById('authAlertBox');

    if (!regForm || !pwInput) return;

    // Rule checklist DOM elements
    const reqLength = document.getElementById('req-length');
    const reqCapital = document.getElementById('req-capital');
    const reqSmall = document.getElementById('req-small');
    const reqNumber = document.getElementById('req-number');
    const reqSpecial = document.getElementById('req-special');

    const strengthFill = document.getElementById('strengthFill');
    const strengthLabel = document.getElementById('strengthLabel');
    const matchIndicator = document.getElementById('matchIndicator');

    // Full Name input validation: Strictly disallow any numbers
    const nameInput = document.getElementById('regName');
    const nameHint = document.getElementById('nameHint');

    if (nameInput) {
      nameInput.addEventListener('input', function () {
        if (/[0-9]/.test(this.value)) {
          this.value = this.value.replace(/[0-9]/g, '');
          if (nameHint) {
            nameHint.textContent = '✗ Numbers are not allowed in name';
            nameHint.style.color = '#dc2626';
          }
        } else if (this.value.trim().length >= 2) {
          if (nameHint) {
            nameHint.textContent = '✓ Valid name';
            nameHint.style.color = '#16a34a';
          }
        } else {
          if (nameHint) {
            nameHint.textContent = 'Only letters allowed (no numbers)';
            nameHint.style.color = '#64748b';
          }
        }
      });

      // Block number keys from even being typed
      nameInput.addEventListener('keypress', function (e) {
        if (/[0-9]/.test(e.key)) {
          e.preventDefault();
        }
      });
    }

    // Phone number input formatting & strict 10-digit restriction
    const phoneInput = document.getElementById('regPhone');
    const phoneHint = document.getElementById('phoneHint');

    if (phoneInput) {
      phoneInput.addEventListener('input', function () {
        // Strip any non-digit character and cap at 10 digits
        this.value = this.value.replace(/\D/g, '').slice(0, 10);
        if (this.value.length === 10) {
          this.classList.remove('is-invalid');
          this.classList.add('is-valid');
          if (phoneHint) {
            phoneHint.textContent = '✓ Valid 10-digit mobile number';
            phoneHint.style.color = '#16a34a';
          }
        } else {
          this.classList.remove('is-valid');
          if (this.value.length > 0) {
            this.classList.add('is-invalid');
            if (phoneHint) {
              phoneHint.textContent = `${this.value.length}/10 digits entered`;
              phoneHint.style.color = '#dc2626';
            }
          } else {
            this.classList.remove('is-invalid');
            if (phoneHint) {
              phoneHint.textContent = 'Enter 10-digit mobile number (e.g. 9876543210)';
              phoneHint.style.color = '#64748b';
            }
          }
        }
      });
    }

    // Live password inspection
    pwInput.addEventListener('input', function () {
      const val = pwInput.value;
      const rules = testPasswordRules(val);

      // Update Length rule
      updateRuleUI(reqLength, rules.length);
      // Update Capital rule
      updateRuleUI(reqCapital, rules.capital);
      // Update Small rule
      updateRuleUI(reqSmall, rules.small);
      // Update Number rule
      updateRuleUI(reqNumber, rules.number);
      // Update Special char rule
      updateRuleUI(reqSpecial, rules.special);

      // Strength bar
      const strength = getStrengthScore(val);
      if (strengthFill) {
        strengthFill.style.width = val.length ? `${strength.percentage}%` : '0%';
        strengthFill.style.backgroundColor = strength.color;
      }
      if (strengthLabel) {
        strengthLabel.textContent = val.length ? strength.label : 'None';
        strengthLabel.style.color = strength.color;
      }

      // Check confirm password matching
      checkMatch();
    });

    if (confirmInput) {
      confirmInput.addEventListener('input', checkMatch);
    }

    function checkMatch() {
      if (!confirmInput || !matchIndicator) return;
      const pw = pwInput.value;
      const confirm = confirmInput.value;

      if (!confirm.length) {
        matchIndicator.className = 'match-indicator';
        matchIndicator.style.display = 'none';
        return;
      }

      matchIndicator.style.display = 'block';
      if (pw === confirm) {
        matchIndicator.textContent = '✓ Passwords match';
        matchIndicator.className = 'match-indicator match';
        confirmInput.classList.remove('is-invalid');
        confirmInput.classList.add('is-valid');
      } else {
        matchIndicator.textContent = '✗ Passwords do not match';
        matchIndicator.className = 'match-indicator mismatch';
        confirmInput.classList.remove('is-valid');
        confirmInput.classList.add('is-invalid');
      }
    }

    function updateRuleUI(element, isValid) {
      if (!element) return;
      const icon = element.querySelector('.req-icon');
      if (isValid) {
        element.classList.remove('invalid');
        element.classList.add('valid');
        if (icon) icon.textContent = '✓';
      } else {
        element.classList.remove('valid');
        if (pwInput.value.length > 0) {
          element.classList.add('invalid');
        } else {
          element.classList.remove('invalid');
        }
        if (icon) icon.textContent = '✗';
      }
    }

    // Form submission with Backend API fetch() & Offline Fallback
    regForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const name = document.getElementById('regName')?.value.trim();
      const email = document.getElementById('regEmail')?.value.trim().toLowerCase();
      const phoneInputEl = document.getElementById('regPhone');
      const phoneDigits = phoneInputEl ? phoneInputEl.value.replace(/\D/g, '') : '';
      const role = document.getElementById('regRole')?.value || 'Buyer';
      const password = pwInput.value;
      const confirmPassword = confirmInput ? confirmInput.value : '';

      // Validate Name: must not be empty and must not contain numbers
      if (!name || name.length < 2) {
        showAlert('Please enter your full name.', 'error');
        document.getElementById('regName')?.focus();
        return;
      }
      if (/[0-9]/.test(name)) {
        showAlert('Numbers are not allowed in the Full Name field.', 'error');
        document.getElementById('regName')?.focus();
        return;
      }

      // Validate 10-digit mobile number
      if (phoneDigits.length !== 10) {
        showAlert('Please enter a valid 10-digit mobile number.', 'error');
        phoneInputEl?.focus();
        return;
      }

      // Validate all 5 password rules
      const rules = testPasswordRules(password);
      const missing = [];
      if (!rules.length) missing.push('At least 10 characters in length');
      if (!rules.capital) missing.push('At least one capital/uppercase letter (A-Z)');
      if (!rules.small) missing.push('At least one small/lowercase letter (a-z)');
      if (!rules.number) missing.push('At least one number (0-9)');
      if (!rules.special) missing.push('At least one special character (!@#$%^&* etc.)');

      if (missing.length > 0) {
        showAlert(`Password does not meet requirements:\n• ${missing.join('\n• ')}`, 'error');
        pwInput.focus();
        return;
      }

      if (password !== confirmPassword) {
        showAlert('Passwords do not match. Please re-enter identical passwords.', 'error');
        confirmInput?.focus();
        return;
      }

      // Connect with Backend API via fetch()
      if (window.EstateHubAPI && window.EstateHubAPI.auth) {
        showAlert('⏳ Connecting to backend and creating account...', 'info');
        const res = await window.EstateHubAPI.auth.register({
          name,
          email,
          phone: phoneDigits,
          role,
          password
        });

        if (res.ok && res.data && res.data.success) {
          window.EstateHubAPI.setSession(res.data.token, res.data.user);
          showAlert(`🎉 ${res.data.message || 'Account registered successfully!'} Redirecting...`, 'success');
          setTimeout(() => {
            window.location.href = 'index.html';
          }, 1000);
          return;
        } else if (!res.ok && !res.isOffline) {
          showAlert(`✗ Registration failed: ${res.error || 'Server error'}`, 'error');
          return;
        }
      }

      // Offline Demo Fallback if server is not yet running
      showAlert(`🎉 Validation successful! Account verified for ${name || 'User'}. Redirecting to dashboard...`, 'success');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1000);
    });

    function showAlert(text, type = 'error') {
      if (!alertBox) {
        alert(text);
        return;
      }
      alertBox.textContent = text;
      alertBox.className = `alert-message ${type}`;
      alertBox.style.display = 'block';
      alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  // Setup Login Page logic (Stateless - No data saved anywhere)
  function setupLoginPage() {
    const loginForm = document.getElementById('estateLoginForm');
    const emailInput = document.getElementById('loginEmail');
    const pwInput = document.getElementById('loginPassword');
    const alertBox = document.getElementById('authAlertBox');

    if (!loginForm) return;

    loginForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const email = emailInput?.value.trim().toLowerCase();
      const password = pwInput?.value;

      if (!email || !password) {
        showLoginAlert('Please enter both email address and password.', 'error');
        return;
      }

      // Connect with Backend API via fetch()
      if (window.EstateHubAPI && window.EstateHubAPI.auth) {
        showLoginAlert('⏳ Verifying credentials with backend server...', 'info');
        const res = await window.EstateHubAPI.auth.login({ email, password });

        if (res.ok && res.data && res.data.success) {
          window.EstateHubAPI.setSession(res.data.token, res.data.user);
          const userName = res.data.user?.name || 'User';
          showLoginAlert(`Welcome back, ${userName}! Directing you to dashboard...`, 'success');
          setTimeout(() => {
            window.location.href = 'index.html';
          }, 800);
          return;
        } else if (!res.ok && !res.isOffline) {
          showLoginAlert(res.error || 'Invalid email or password.', 'error');
          return;
        }
      }

      // Offline Demo Fallback
      const matchedDemo = DEMO_ACCOUNTS.find(u => u.email.toLowerCase() === email && u.password === password);
      if (matchedDemo) {
        if (window.EstateHubAPI) window.EstateHubAPI.setSession('demo_token', matchedDemo);
        showLoginAlert(`Welcome, ${matchedDemo.name}! Directing you to dashboard...`, 'success');
        setTimeout(() => {
          window.location.href = 'index.html';
        }, 800);
        return;
      }

      showLoginAlert('Invalid email or password. Use demo buttons below or register a new account.', 'error');
    });

    function showLoginAlert(text, type = 'error') {
      if (!alertBox) {
        alert(text);
        return;
      }
      alertBox.textContent = text;
      alertBox.className = `alert-message ${type}`;
      alertBox.style.display = 'block';
    }
  }

  // Setup eye toggle for passwords
  function setupPasswordToggles() {
    document.querySelectorAll('.toggle-password-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        const targetId = this.dataset.target;
        const input = document.getElementById(targetId);
        if (!input) return;

        if (input.type === 'password') {
          input.type = 'text';
          this.textContent = '🙈';
          this.setAttribute('aria-label', 'Hide password');
        } else {
          input.type = 'password';
          this.textContent = '👁️';
          this.setAttribute('aria-label', 'Show password');
        }
      });
    });
  }

  // Quick fill demo buttons helper
  function setupDemoFillButtons() {
    const adminBtn = document.getElementById('fillDemoAdminBtn');
    const userBtn = document.getElementById('fillDemoUserBtn');

    if (adminBtn) {
      adminBtn.addEventListener('click', function () {
        const emailInput = document.getElementById('loginEmail');
        const pwInput = document.getElementById('loginPassword');
        if (emailInput && pwInput) {
          emailInput.value = 'admin@estatehub.com';
          pwInput.value = 'Admin@Password10!';
        }
      });
    }

    if (userBtn) {
      userBtn.addEventListener('click', function () {
        const emailInput = document.getElementById('loginEmail');
        const pwInput = document.getElementById('loginPassword');
        if (emailInput && pwInput) {
          emailInput.value = 'nikhil@gmail.com';
          pwInput.value = 'Secret#Property10';
        }
      });
    }
  }

  // Update current user status on any page (Topbar & Landing Nav)
  function syncLoggedInUserUI() {
    // Ensure Landing Page link is completely removed from sidebar navigation
    document.querySelectorAll('.sidebar nav a').forEach(a => {
      const text = (a.textContent || '').toLowerCase();
      const href = (a.getAttribute('href') || '').toLowerCase();
      if (text.includes('landing') || href.includes('landing') || (href.endsWith('/index.html') && !href.startsWith('index.html'))) {
        a.remove();
      }
    });

    // Update Dashboard Topbar user pill with Logout trigger & Logged in username
    const topbarUserEl = document.querySelector('.topbar .user');
    if (topbarUserEl) {
      const currentUser = (window.EstateHubAPI && window.EstateHubAPI.getCurrentUser) ? window.EstateHubAPI.getCurrentUser() : null;
      const userLabel = currentUser ? `👤 ${currentUser.name} (${currentUser.role || 'User'})` : '👤 Admin';
      topbarUserEl.innerHTML = `
        <span>${userLabel}</span>
        <button type="button" id="dashboardLogoutBtn" style="margin-left:10px;background:none;border:none;color:#ef4444;font-size:12px;font-weight:bold;cursor:pointer;">Logout</button>
      `;
      document.getElementById('dashboardLogoutBtn')?.addEventListener('click', logoutUser);
    }
  }

  // Logout routine - Purges any storage and immediately returns to landing page
  function logoutUser() {
    purgeStoredData();
    if (window.EstateHubAPI && window.EstateHubAPI.clearSession) {
      window.EstateHubAPI.clearSession();
    }
    const isInsideHtml = window.location.pathname.includes('/html/') || window.location.href.includes('/html/');
    const landingUrl = isInsideHtml ? '../index.html' : 'index.html';

    if (window.EstateHubModal && window.EstateHubModal.showToast) {
      window.EstateHubModal.showToast('Logged out. Returning to landing page...');
      setTimeout(() => {
        window.location.href = landingUrl;
      }, 400);
    } else {
      window.location.href = landingUrl;
    }
  }

  // Initialize on load
  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function () {
      setupRegisterPage();
      setupLoginPage();
      setupPasswordToggles();
      setupDemoFillButtons();
      syncLoggedInUserUI();
    });
  }

  // Expose helpers globally
  if (typeof window !== 'undefined') {
    window.EstateHubAuth = {
      testPasswordRules: testPasswordRules,
      isPasswordFullyValid: isPasswordFullyValid,
      logout: logoutUser
    };
  }
})();
