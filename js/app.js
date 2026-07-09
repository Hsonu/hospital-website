/* 
   PREMIUM HOSPITAL & DIAGNOSTIC CENTER CORE APPLICATION JS
   Author: Antigravity AI
   Version: 1.0.0
*/

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Loader
    const loader = document.getElementById('loader');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.style.opacity = '0';
                loader.style.visibility = 'hidden';
            }, 300);
        });
    }

    // 2. Initialize Lucide Icons if available, else wait
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 3. Scroll Events: Sticky Header, Scroll Progress & Back to Top
    const header = document.querySelector('header');
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // Sticky Header
        if (scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }

        // Scroll Progress
        if (scrollProgress && docHeight > 0) {
            const progress = (scrollY / docHeight) * 100;
            scrollProgress.style.width = `${progress}%`;
        }

        // Back to Top Button
        if (backToTopBtn) {
            if (scrollY > 300) {
                backToTopBtn.classList.add('active');
            } else {
                backToTopBtn.classList.remove('active');
            }
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 4. Mobile Menu Drawer
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Toggle icons (using Lucide)
            const icon = mobileToggle.querySelector('i') || mobileToggle.querySelector('svg') || mobileToggle;
            if (navMenu.classList.contains('active')) {
                icon.setAttribute('data-lucide', 'x');
            } else {
                icon.setAttribute('data-lucide', 'menu');
            }
            if (typeof lucide !== 'undefined') lucide.createIcons();
        });

        // Close menu when links are clicked
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileToggle.querySelector('i') || mobileToggle.querySelector('svg') || mobileToggle;
                icon.setAttribute('data-lucide', 'menu');
                if (typeof lucide !== 'undefined') lucide.createIcons();
            });
        });
    }

    // 5. Header Search Dropdown Toggle
    const searchBtn = document.getElementById('search-btn');
    const searchDropdown = document.getElementById('search-dropdown');

    if (searchBtn && searchDropdown) {
        searchBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            searchDropdown.classList.toggle('active');
        });

        // Close search when clicking outside
        document.addEventListener('click', (e) => {
            if (!searchDropdown.contains(e.target) && e.target !== searchBtn) {
                searchDropdown.classList.remove('active');
            }
        });
    }

    // 6. Accordion (FAQs)
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const body = item.querySelector('.accordion-body');
            const icon = header.querySelector('.accordion-icon i');

            // Close other open accordion items
            const siblings = item.parentElement.querySelectorAll('.accordion-item');
            siblings.forEach(sib => {
                if (sib !== item && sib.classList.contains('active')) {
                    sib.classList.remove('active');
                    sib.querySelector('.accordion-body').style.maxHeight = null;
                    const sibIcon = sib.querySelector('.accordion-icon i');
                    if (sibIcon) sibIcon.style.transform = 'rotate(0deg)';
                }
            });

            // Toggle current
            item.classList.toggle('active');
            if (item.classList.contains('active')) {
                body.style.maxHeight = body.scrollHeight + 'px';
                if (icon) icon.style.transform = 'rotate(180deg)';
            } else {
                body.style.maxHeight = null;
                if (icon) icon.style.transform = 'rotate(0deg)';
            }
        });
    });

    // 7. Counter Animation (USP Section)
    const counterElements = document.querySelectorAll('.counter-val');
    const countSpeed = 200; // The lower, the faster

    const startCounting = (el) => {
        const target = +el.getAttribute('data-target');
        const count = +el.innerText;
        const increment = target / countSpeed;

        if (count < target) {
            el.innerText = Math.ceil(count + increment);
            setTimeout(() => startCounting(el), 15);
        } else {
            el.innerText = target;
        }
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                el.innerText = '0';
                startCounting(el);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.8 });

    counterElements.forEach(el => counterObserver.observe(el));

    // 8. Simple Cart State Management
    let cart = JSON.parse(sessionStorage.getItem('cart')) || [];
    const cartBadges = document.querySelectorAll('.cart-badge');

    const updateCartUI = () => {
        const totalItems = cart.length;
        cartBadges.forEach(badge => {
            badge.innerText = totalItems;
            if (totalItems > 0) {
                badge.style.display = 'flex';
            } else {
                badge.style.display = 'none';
            }
        });
    };

    window.addToCart = (item) => {
        cart.push(item);
        sessionStorage.setItem('cart', JSON.stringify(cart));
        updateCartUI();
        showNotification(`${item.name} added to cart! Redirecting to booking...`);
        setTimeout(() => {
            window.location.href = 'appointment.html';
        }, 800);
    };

    const showNotification = (msg) => {
        const toast = document.createElement('div');
        toast.className = 'toast-alert animate-up';
        toast.innerHTML = `
            <div style="display: flex; align-items: center; gap: 8px;">
                <span style="color: var(--accent);">&#10004;</span>
                <span>${msg}</span>
            </div>
        `;
        document.body.appendChild(toast);

        // Toast styling in js
        toast.setAttribute('style', `
            position: fixed;
            bottom: 40px;
            left: 40px;
            background-color: var(--text-primary);
            color: var(--bg-primary);
            padding: 16px 24px;
            border-radius: var(--radius-md);
            box-shadow: var(--shadow-lg);
            z-index: 1002;
            font-weight: 600;
            font-size: 0.95rem;
            border-left: 4px solid var(--accent);
        `);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    };

    updateCartUI();

    // 9. Scroll Animation Revealer (Fade In Up on scroll)
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    // 10. Premium Help & Support Widget & Callback request system
    (function() {
        if (window.location.pathname.includes('doctor-dashboard.html')) {
            return;
        }

        // Inject widget CSS
        const style = document.createElement('style');
        style.innerHTML = `
            .help-support-widget {
                position: fixed;
                bottom: 24px;
                right: 24px;
                width: 56px;
                height: 56px;
                border-radius: 50%;
                background: linear-gradient(135deg, #3b82f6, #10b981);
                color: #ffffff;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 8px 30px rgba(59, 130, 246, 0.4), 0 0 0 4px #ffffff;
                cursor: pointer;
                z-index: 9999;
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                animation: widget-float 3s infinite ease-in-out;
            }
            .help-support-widget:hover {
                transform: scale(1.1) translateY(-3px);
                box-shadow: 0 12px 35px rgba(59, 130, 246, 0.5), 0 0 0 4px #ffffff;
            }
            .help-support-widget:active {
                transform: scale(0.95);
            }
            @keyframes widget-float {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-6px); }
            }

            .support-panel {
                position: fixed;
                bottom: 96px;
                right: 24px;
                width: 380px;
                height: 650px;
                background: #ffffff;
                border-radius: 16px;
                box-shadow: 0 12px 40px rgba(15, 23, 42, 0.15);
                z-index: 9998;
                overflow: hidden;
                display: flex;
                flex-direction: column;
                opacity: 0;
                transform: translateY(20px) scale(0.95);
                pointer-events: none;
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            }
            .support-panel.open {
                opacity: 1;
                transform: translateY(0) scale(1);
                pointer-events: auto;
            }

            .support-header {
                background: #0F172A;
                padding: 24px;
                color: #ffffff;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            .support-header-title {
                font-size: 1.35rem;
                font-weight: 800;
                margin: 0;
                color: #ffffff !important;
            }
            .support-header-subtitle {
                font-size: 0.85rem;
                color: rgba(255, 255, 255, 0.7);
                margin: 4px 0 0 0;
            }
            .support-close-btn {
                background: none;
                border: none;
                color: #ffffff;
                cursor: pointer;
                padding: 4px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.2s ease;
            }
            .support-close-btn:hover {
                background: rgba(255, 255, 255, 0.1);
            }

            .support-body {
                flex: 1;
                overflow-y: auto;
                padding: 20px;
                background: #f8fafc;
                display: flex;
                flex-direction: column;
                gap: 20px;
            }

            .support-search-wrapper {
                position: relative;
            }
            .support-search-input {
                width: 100%;
                height: 44px;
                padding: 0 16px 0 44px;
                border: 1px solid #cbd5e1;
                border-radius: 12px;
                background: #ffffff;
                color: #0f172a;
                font-size: 0.9rem;
                outline: none;
                transition: all 0.2s ease;
            }
            .support-search-input:focus {
                border-color: #3b82f6;
                box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
            }
            .support-search-icon {
                position: absolute;
                left: 14px;
                top: 14px;
                color: #94a3b8;
                width: 16px;
                height: 16px;
            }

            .support-section-title {
                font-size: 0.75rem;
                font-weight: 800;
                color: #94a3b8;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                margin-bottom: 12px;
            }
            .services-list {
                display: flex;
                flex-direction: column;
                gap: 10px;
            }
            .service-card {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 14px 16px;
                background: #ffffff;
                border: 1px solid #e2e8f0;
                border-radius: 12px;
                cursor: pointer;
                transition: all 0.2s ease;
            }
            .service-card:hover {
                transform: translateY(-2px);
                border-color: #3b82f6;
                box-shadow: 0 6px 15px rgba(59, 130, 246, 0.06);
            }
            .service-card-left {
                display: flex;
                align-items: center;
                gap: 12px;
            }
            .service-card-icon {
                font-size: 1.25rem;
            }
            .service-card-title {
                font-size: 0.88rem;
                font-weight: 700;
                color: #0f172a;
            }
            .service-card-arrow {
                color: #94a3b8;
                transition: transform 0.2s ease;
            }
            .service-card:hover .service-card-arrow {
                transform: translateX(3px);
                color: #3b82f6;
            }

            .support-footer {
                background: #ffffff;
                padding: 16px 20px;
                border-top: 1px solid #e2e8f0;
                display: flex;
                flex-direction: column;
                gap: 10px;
                align-items: center;
            }
            .support-footer-title {
                font-size: 0.85rem;
                font-weight: 700;
                color: #64748b;
            }

            .callback-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
            }
            .callback-modal.open {
                opacity: 1;
                visibility: visible;
            }
            .callback-modal-backdrop {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(15, 23, 42, 0.6);
                backdrop-filter: blur(4px);
            }
            .callback-modal-content {
                position: relative;
                background: #ffffff;
                width: 90%;
                max-width: 440px;
                border-radius: 16px;
                box-shadow: 0 20px 50px rgba(15, 23, 42, 0.3);
                overflow: hidden;
                transform: scale(0.9) translateY(20px);
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            }
            .callback-modal.open .callback-modal-content {
                transform: scale(1) translateY(0);
            }
            .callback-modal-header {
                background: #0f172a;
                padding: 20px 24px;
                color: #ffffff;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            .callback-modal-body {
                padding: 24px;
                display: flex;
                flex-direction: column;
                gap: 16px;
                max-height: 400px;
                overflow-y: auto;
            }
            .callback-form-group {
                display: flex;
                flex-direction: column;
                gap: 6px;
            }
            .callback-form-group label {
                font-size: 0.75rem;
                font-weight: 700;
                color: #475569;
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }
            .callback-form-group input,
            .callback-form-group select,
            .callback-form-group textarea {
                width: 100%;
                padding: 10px 12px;
                border: 1px solid #cbd5e1;
                border-radius: 8px;
                background: #ffffff;
                color: #0f172a;
                font-size: 0.85rem;
                outline: none;
                transition: all 0.2s ease;
            }
            .callback-form-group input:focus,
            .callback-form-group select:focus,
            .callback-form-group textarea:focus {
                border-color: #3b82f6;
                box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
            }
            .callback-form-group textarea {
                resize: none;
                height: 80px;
            }

            .help-toast {
                position: fixed;
                bottom: 40px;
                left: 50%;
                transform: translateX(-50%) translateY(20px);
                z-index: 10001;
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 14px 24px;
                border-radius: 12px;
                color: #ffffff;
                font-weight: 700;
                font-size: 0.9rem;
                box-shadow: 0 10px 30px rgba(0,0,0,0.15);
                opacity: 0;
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                pointer-events: none;
            }
            .help-toast.show {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
            .help-toast-success {
                background: #10b981;
            }
            .help-toast-error {
                background: #ef4444;
            }

            @media (max-width: 576px) {
                .support-panel {
                    width: 100%;
                    height: 80%;
                    bottom: 0;
                    right: 0;
                    border-radius: 16px 16px 0 0;
                    transform: translateY(100%);
                }
                .support-panel.open {
                    transform: translateY(0);
                }
                .help-support-widget {
                    bottom: 16px;
                    right: 16px;
                }
            }
        `;
        document.head.appendChild(style);

        // Inject Help Center Widget & Support Panel into DOM
        const widgetContainer = document.createElement('div');
        widgetContainer.innerHTML = `
            <!-- Floating Widget Button -->
            <div id="help-widget-btn" class="help-support-widget" title="Help & Support">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                    <rect x="21" y="13" width="2" height="6" rx="1" />
                    <rect x="1" y="13" width="2" height="6" rx="1" />
                    <path d="M21 19a2 2 0 0 1-2 2h-1" />
                    <path d="M9 11h6M12 8v6" stroke="#ffffff" stroke-width="3" />
                </svg>
            </div>

            <!-- Support Panel Drawer -->
            <div id="support-panel" class="support-panel">
                <div class="support-header">
                    <div>
                        <h3 class="support-header-title">Help Center</h3>
                        <p class="support-header-subtitle">How can we help you today?</p>
                    </div>
                    <button id="support-panel-close" class="support-close-btn" aria-label="Close">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
                
                <div class="support-body">
                    <!-- Search Box -->
                    <div class="support-search-wrapper">
                        <input type="text" id="support-search-input" class="support-search-input" placeholder="Search for services...">
                        <svg class="support-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        </svg>
                    </div>

                    <!-- Popular Services -->
                    <div>
                        <div class="support-section-title">Popular Services</div>
                        <div id="support-services-list" class="services-list">
                            <div class="service-card" data-url="appointment.html?category=blood">
                                <div class="service-card-left">
                                    <span class="service-card-icon">🩸</span>
                                    <span class="service-card-title">Blood Test</span>
                                </div>
                                <svg class="service-card-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                    <polyline points="9 18 15 12 9 6"></polyline>
                                </svg>
                            </div>
                            <div class="service-card" data-url="appointment.html">
                                <div class="service-card-left">
                                    <span class="service-card-icon">🏠</span>
                                    <span class="service-card-title">Home Sample Collection</span>
                                </div>
                                <svg class="service-card-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                    <polyline points="9 18 15 12 9 6"></polyline>
                                </svg>
                            </div>
                            <div class="service-card" data-url="tests.html">
                                <div class="service-card-left">
                                    <span class="service-card-icon">🧪</span>
                                    <span class="service-card-title">Pathology Test</span>
                                </div>
                                <svg class="service-card-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                    <polyline points="9 18 15 12 9 6"></polyline>
                                </svg>
                            </div>
                            <div class="service-card" data-url="doctors.html">
                                <div class="service-card-left">
                                    <span class="service-card-icon">👨‍⚕️</span>
                                    <span class="service-card-title">Doctor Consultation</span>
                                </div>
                                <svg class="service-card-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                    <polyline points="9 18 15 12 9 6"></polyline>
                                </svg>
                            </div>
                            <div class="service-card" data-url="packages.html">
                                <div class="service-card-left">
                                    <span class="service-card-icon">💊</span>
                                    <span class="service-card-title">Health Packages</span>
                                </div>
                                <svg class="service-card-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                    <polyline points="9 18 15 12 9 6"></polyline>
                                </svg>
                            </div>
                            <div class="service-card" data-url="login.html">
                                <div class="service-card-left">
                                    <span class="service-card-icon">📄</span>
                                    <span class="service-card-title">Download Report</span>
                                </div>
                                <svg class="service-card-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                    <polyline points="9 18 15 12 9 6"></polyline>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Sticky Footer -->
                <div class="support-footer">
                    <span class="support-footer-title">Need more help?</span>
                    <button id="get-call-btn" class="btn btn-primary" style="width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px;">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                        </svg>
                        Get Call From Us
                    </button>
                </div>
            </div>

            <!-- Callback Form Modal Popup -->
            <div id="callback-modal" class="callback-modal">
                <div class="callback-modal-backdrop" id="callback-modal-backdrop"></div>
                <div class="callback-modal-content">
                    <div class="callback-modal-header">
                        <h3 style="font-size: 1.15rem; font-weight: 800; margin: 0; color: #ffffff !important;">Request Callback</h3>
                        <button id="callback-modal-close" class="support-close-btn" style="color: #ffffff;">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>
                    <form id="callback-request-form" onsubmit="submitCallbackForm(event)">
                        <div class="callback-modal-body">
                            <div class="callback-form-group">
                                <label>Full Name *</label>
                                <input type="text" id="cb-name" placeholder="John Doe" required>
                            </div>
                            <div class="callback-form-group">
                                <label>Mobile Number *</label>
                                <input type="tel" id="cb-mobile" placeholder="9876543210" required>
                            </div>
                            <div class="callback-form-group">
                                <label>Email (Optional)</label>
                                <input type="email" id="cb-email" placeholder="john@example.com">
                            </div>
                            <div class="callback-form-group">
                                <label>City</label>
                                <input type="text" id="cb-city" placeholder="City name">
                            </div>
                            <div class="callback-form-group">
                                <label>Select Service</label>
                                <select id="cb-service">
                                    <option value="Blood Test">Blood Test</option>
                                    <option value="Home Sample Collection">Home Sample Collection</option>
                                    <option value="Pathology Test">Pathology Test</option>
                                    <option value="Doctor Consultation">Doctor Consultation</option>
                                    <option value="Health Packages">Health Packages</option>
                                    <option value="Download Report">Download Report</option>
                                </select>
                            </div>
                            <div class="callback-form-group">
                                <label>Message</label>
                                <textarea id="cb-message" placeholder="Describe how we can assist you..."></textarea>
                            </div>
                        </div>
                        <div class="support-footer" style="padding: 16px 24px;">
                            <button type="submit" class="btn btn-primary" style="width: 100%;">Request Callback</button>
                        </div>
                    </form>
                </div>
            </div>
        `;
        document.body.appendChild(widgetContainer);

        // UI Variables
        const widgetBtn = document.getElementById('help-widget-btn');
        const supportPanel = document.getElementById('support-panel');
        const supportClose = document.getElementById('support-panel-close');
        const searchInput = document.getElementById('support-search-input');
        const serviceCards = document.querySelectorAll('.service-card');
        const getCallBtn = document.getElementById('get-call-btn');
        const callbackModal = document.getElementById('callback-modal');
        const callbackClose = document.getElementById('callback-modal-close');
        const callbackBackdrop = document.getElementById('callback-modal-backdrop');

        // Toggle Support Panel
        widgetBtn.addEventListener('click', () => {
            supportPanel.classList.toggle('open');
        });

        supportClose.addEventListener('click', () => {
            supportPanel.classList.remove('open');
        });

        // Search Input Filter
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            serviceCards.forEach(card => {
                const title = card.querySelector('.service-card-title').textContent.toLowerCase();
                if (title.includes(query)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });

        // Click Service Card
        serviceCards.forEach(card => {
            card.addEventListener('click', () => {
                const url = card.getAttribute('data-url');
                supportPanel.classList.remove('open');
                window.location.href = url;
            });
        });

        // Open Callback Modal
        getCallBtn.addEventListener('click', () => {
            supportPanel.classList.remove('open');
            callbackModal.classList.add('open');
        });

        // Close Callback Modal
        const closeCallback = () => {
            callbackModal.classList.remove('open');
        };
        callbackClose.addEventListener('click', closeCallback);
        callbackBackdrop.addEventListener('click', closeCallback);

        // Toast Notification System
        window.showHelpToast = function(msg, isSuccess) {
            const toast = document.createElement('div');
            toast.className = `help-toast ${isSuccess ? 'help-toast-success' : 'help-toast-error'}`;
            toast.innerHTML = `
                <span>${isSuccess ? '✔' : '✖'}</span>
                <span>${msg}</span>
            `;
            document.body.appendChild(toast);
            
            setTimeout(() => toast.classList.add('show'), 50);

            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 350);
            }, 3500);
        };

        // Form Submit Dispatcher
        window.submitCallbackForm = function(event) {
            event.preventDefault();
            const name = document.getElementById('cb-name').value.trim();
            const mobile = document.getElementById('cb-mobile').value.trim();
            const email = document.getElementById('cb-email').value.trim();
            const city = document.getElementById('cb-city').value.trim();
            const selectedService = document.getElementById('cb-service').value;
            const message = document.getElementById('cb-message').value.trim();

            if (!name || !mobile) {
                showHelpToast('Please fill in required fields.', false);
                return;
            }

            // Mobile validation (simple digits format)
            const mobileRegex = /^[0-9+\s-]{8,15}$/;
            if (!mobileRegex.test(mobile)) {
                showHelpToast('Please enter a valid mobile number.', false);
                return;
            }

            const data = { name, mobile, email, city, selectedService, message };
            const API_BASE = window.location.protocol === 'file:' ? 'http://localhost:8000' : '';

            fetch(`${API_BASE}/api/callback`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            })
            .then(res => {
                if (!res.ok) throw new Error();
                return res.json();
            })
            .then(() => {
                showHelpToast('Callback requested successfully!', true);
                document.getElementById('callback-request-form').reset();
                closeCallback();
            })
            .catch(() => {
                showHelpToast('Failed to request callback. Please try again.', false);
            });
        };
    })();
});
