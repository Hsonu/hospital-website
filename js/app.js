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
});
