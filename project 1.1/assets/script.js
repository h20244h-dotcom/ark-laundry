// ===================================
// LONDON PREMIUM LAUNDRY - MAIN JAVASCRIPT
// Navigation, Mega Menus, and Interactions
// ===================================

// 👇 COVERAGE MAP PAGE DETECTION
function isCoverageMapPage() {
    const path = window.location.pathname;
    const currentPage = path.split('/').pop().toLowerCase();
    
    // Only return true for actual coverage map pages
    const coverageMapPages = [
        'coverage-map.html',
        'coverage-map',
        'coverage-map.html#',
        'coverage-map#'
    ];
    
    return coverageMapPages.some(page => currentPage.includes(page));
}

// ===== HEADER AUTO-HIDE ON SCROLL =====
let lastScrollTop = 0;
let isScrolling;

window.addEventListener('scroll', function() {
    // 👇 HEADER SCROLL: Works on ALL pages including coverage map
    const nav = document.querySelector('.nav-container');
    const revealZone = document.querySelector('.header-reveal-zone');
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
    
    // Clear timeout for scroll end detection
    window.clearTimeout(isScrolling);
    
    // Hide/Show header based on scroll direction
    if (currentScroll > lastScrollTop && currentScroll > 100) {
        // Scrolling down - hide header and move content up
        nav.classList.add('hidden');
        if (revealZone) revealZone.classList.add('active');
        document.querySelector('main').style.marginTop = '0px';
    } else {
        // Scrolling up - show header and move content down
        nav.classList.remove('hidden');
        if (revealZone) revealZone.classList.remove('active');
        document.querySelector('main').style.marginTop = '97px';
    }
    
    // Add scrolled class for styling
    if (currentScroll > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
    
    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
    
    // Detect scroll end
    isScrolling = setTimeout(function() {
        // Close any open mega menus when scroll stops
        document.querySelectorAll('.mega-menu.active').forEach(menu => {
            if (!menu.matches(':hover')) {
                menu.classList.remove('active');
                const navItem = document.querySelector('.nav-item-with-mega.menu-active');
                if (navItem) navItem.classList.remove('menu-active');
            }
        });
    }, 150);
});

// ===== MEGA MENU FUNCTIONALITY - FOR ALL PAGES INCLUDING COVERAGE MAP =====
function initMegaMenus() {
    console.log('🔍 MAIN JS: Initializing mega menus for this page');
    
    const megaTriggers = document.querySelectorAll('.mega-menu-trigger');
    console.log('Found mega menu triggers:', megaTriggers.length);
    
    megaTriggers.forEach(trigger => {
        const megaId = trigger.getAttribute('data-mega');
        const megaMenu = document.getElementById(`${megaId}-mega`);
        const navItem = trigger.closest('.nav-item-with-mega');
        
        console.log('Processing mega menu:', megaId, 'Found menu:', !!megaMenu);
        
        if (megaMenu && navItem) {
            
            // Check if offcanvas is open
            function isOffcanvasOpen() {
                const offcanvas = document.getElementById('phoneOffcanvas');
                return offcanvas && offcanvas.classList.contains('show');
            }
            
            // Show mega menu on hover (only if offcanvas is closed)
            navItem.addEventListener('mouseenter', function() {
                if (isOffcanvasOpen()) return;
                
                console.log('Mouse enter on nav item:', megaId);
                
                // Close all other mega menus
                document.querySelectorAll('.mega-menu').forEach(menu => {
                    menu.classList.remove('active');
                });
                document.querySelectorAll('.nav-item-with-mega').forEach(item => {
                    item.classList.remove('menu-active');
                });
                
                // Open this mega menu
                megaMenu.classList.add('active');
                navItem.classList.add('menu-active');
                
                console.log('Mega menu activated:', megaId);
            });
            
            // Click handler for when offcanvas is open
            trigger.addEventListener('click', function(e) {
                if (isOffcanvasOpen()) {
                    e.preventDefault();
                    
                    const isCurrentlyActive = megaMenu.classList.contains('active');
                    
                    // Close all mega menus
                    document.querySelectorAll('.mega-menu').forEach(menu => {
                        menu.classList.remove('active');
                    });
                    document.querySelectorAll('.nav-item-with-mega').forEach(item => {
                        item.classList.remove('menu-active');
                    });
                    
                    // Toggle this menu
                    if (!isCurrentlyActive) {
                        megaMenu.classList.add('active');
                        navItem.classList.add('menu-active');
                    }
                }
            });
            
            // Keep mega menu open when hovering over it
            megaMenu.addEventListener('mouseenter', function() {
                if (isOffcanvasOpen()) return;
                
                megaMenu.classList.add('active');
                navItem.classList.add('menu-active');
            });
            
            // Close when leaving both nav item and mega menu
            navItem.addEventListener('mouseleave', function(e) {
                if (isOffcanvasOpen()) return;
                
                const relatedTarget = e.relatedTarget;
                if (!megaMenu.contains(relatedTarget)) {
                    setTimeout(() => {
                        if (!megaMenu.matches(':hover') && !navItem.matches(':hover')) {
                            megaMenu.classList.remove('active');
                            navItem.classList.remove('menu-active');
                        }
                    }, 100);
                }
            });
            
            megaMenu.addEventListener('mouseleave', function(e) {
                if (isOffcanvasOpen()) return;
                
                const relatedTarget = e.relatedTarget;
                if (!navItem.contains(relatedTarget)) {
                    setTimeout(() => {
                        if (!megaMenu.matches(':hover') && !navItem.matches(':hover')) {
                            megaMenu.classList.remove('active');
                            navItem.classList.remove('menu-active');
                        }
                    }, 100);
                }
            });
        }
    });
    
    // Close mega menus when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.nav-item-with-mega') && !e.target.closest('.mega-menu')) {
            document.querySelectorAll('.mega-menu').forEach(menu => {
                menu.classList.remove('active');
            });
            document.querySelectorAll('.nav-item-with-mega').forEach(item => {
                item.classList.remove('menu-active');
            });
        }
    });
    
    // Close all mega menus when offcanvas opens
    const phoneOffcanvas = document.getElementById('phoneOffcanvas');
    if (phoneOffcanvas) {
        phoneOffcanvas.addEventListener('show.bs.offcanvas', function() {
            document.querySelectorAll('.mega-menu').forEach(menu => {
                menu.classList.remove('active');
            });
            document.querySelectorAll('.nav-item-with-mega').forEach(item => {
                item.classList.remove('menu-active');
            });
        });
    }
}

// ===== COVERAGE MAP TABS - FOR ALL PAGES INCLUDING COVERAGE MAP =====
function initCoverageTabs() {
    const coverageTabs = document.querySelectorAll('.coverage-tab');
    const coverageTabContents = document.querySelectorAll('.coverage-tab-content');
    
    coverageTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            coverageTabs.forEach(t => t.classList.remove('active'));
            coverageTabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            this.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

// ===== MOBILE MENU TOGGLE - FOR ALL PAGES INCLUDING COVERAGE MAP =====
function initMobileMenu() {
    const mobileMenuButton = document.getElementById('mobileMenuButton');
    const mobileNav = document.getElementById('mobileNav');

    if (mobileMenuButton && mobileNav) {
        mobileMenuButton.addEventListener('click', function() {
            mobileNav.classList.toggle('active');
            
            // Toggle icon between menu and X
            const menuIcon = document.getElementById('menuIcon');
            if (menuIcon) {
                const isActive = mobileNav.classList.contains('active');
                menuIcon.setAttribute('data-lucide', isActive ? 'x' : 'menu');
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }
            }
        });
    }
}

// ===== SERVICES SECTION DATA =====
const services = [
    {
        title: "Hotel Linen Services",
        description: "Luxury linen processing with white glove service. ISO 9001:2015 certified quality for 5-star hotels. Complete linen management with RFID tracking.",
        features: ["5-Star Hotel Standards", "24/7 Service", "RFID Inventory Tracking", "Volume Discounts"],
        icon: "hotel",
        link: "/pages/Services/hotel-linen.html"
    },
    {
        title: "Restaurant Laundry",
        description: "FSA compliant laundry for restaurants and fine dining. Expert stain removal for wine, oil, and food. Flexible same-day scheduling available.",
        features: ["FSA Compliant", "Expert Stain Removal", "Same-Day Service", "Flexible Scheduling"],
        icon: "utensils",
        link: "/pages/Services/restaurant-laundry.html"
    },
    {
        title: "Kitchen Linen Services",
        description: "FSA compliant with HACCP color-coding systems. Daily service options for commercial kitchens. Complete documentation for health inspections.",
        features: ["HACCP Color-Coding", "FSA Compliant", "Daily Service", "Health Inspection Ready"],
        icon: "chef-hat",
        link: "/pages/Services/kitchen-linen.html"
    },
    {
        title: "Gym & Spa Towels",
        description: "High-volume capacity processing 1,000+ towels daily. Odor-free guarantee with ozone technology. Flexible rental programs available.",
        features: ["1000+ Towels/Day", "Odor-Free Guarantee", "Rental Programs", "Premium Quality"],
        icon: "dumbbell",
        link: "/pages/Services/gym-spa-towels.html"
    },
    {
        title: "Café Wash & Fold",
        description: "Small business friendly with no minimums. Affordable pricing with 24-48 hour turnaround. Perfect for independent cafés and coffee shops.",
        features: ["No Minimums", "Affordable Pricing", "24-48hr Turnaround", "Small Business Friendly"],
        icon: "coffee",
        link: "/pages/Services/cafes-wash-fold.html"
    }
];

// ===== WHY CHOOSE US FEATURES =====
const features = [
    {
        title: "ISO 9001:2015 Certified",
        description: "Quality management certification ensures consistent, exceptional results. Multi-point quality control on every order.",
        icon: "award"
    },
    {
        title: "24/7 Collection & Delivery",
        description: "Round-the-clock service with flexible scheduling. Never run out of clean linens during peak periods.",
        icon: "clock"
    },
    {
        title: "FSA & HACCP Compliant",
        description: "Food safety compliant processes for restaurants and commercial kitchens. Complete documentation for inspections.",
        icon: "shield-check"
    },
    {
        title: "Advanced Technology",
        description: "RFID tracking provides real-time inventory visibility. Customer portal for order management and reporting.",
        icon: "smartphone"
    },
    {
        title: "Eco-Friendly Process",
        description: "40-50% water savings with ozone technology. Biodegradable detergents and renewable energy powered facilities.",
        icon: "leaf"
    },
    {
        title: "15+ Years Experience",
        description: "Serving London's hospitality industry since 2009. Trusted by 200+ hotels, restaurants, gyms, and spas.",
        icon: "users"
    },
    {
        title: "Volume Discounts",
        description: "Competitive pricing that scales with your needs. Special rates for multi-location businesses.",
        icon: "trending-down"
    },
    {
        title: "Quality Guarantee",
        description: "100% satisfaction guaranteed. If we don't meet our standards, we'll re-clean for free.",
        icon: "check-circle"
    }
];

// ===== TESTIMONIALS DATA =====
const testimonials = [
    {
        text: "London Premium Laundry has been our trusted partner for 5 years. Their attention to detail and reliability is unmatched in the industry. Since switching to them, our guest satisfaction scores for room cleanliness have increased by 12%. The white glove service they provide aligns perfectly with our luxury standards.",
        author: "Sarah Johnson",
        position: "General Manager, The Ritz London",
        rating: 5
    },
    {
        text: "The 24/7 service is a lifesaver for our busy restaurant. We never worry about running out of clean linens, even during our busiest periods. Their stain removal expertise is remarkable - they've saved countless tablecloths that other laundries couldn't clean. Essential for maintaining our Michelin star standards.",
        author: "Michael Chen",
        position: "Owner, Chen's Fine Dining (Michelin ⭐)",
        rating: 5
    },
    {
        text: "Their eco-friendly approach aligns perfectly with our sustainability goals. Quality service with a conscience. The odor-free guarantee is genuine - our towels always come back fresh and fluffy. We've eliminated all previous issues with lingering spa product smells.",
        author: "Emma Williams",
        position: "Operations Director, Equinox Spas",
        rating: 5
    },
    {
        text: "Switching to London Premium Laundry was one of the best operational decisions we've made. Their RFID tracking system gives us real-time visibility of our linen inventory, helping us optimize stock levels. We've reduced our linen investment by 30% while improving service quality.",
        author: "James Thompson",
        position: "Owner, The Kensington Boutique Hotel",
        rating: 5
    },
    {
        text: "High-volume capacity that actually delivers. We process over 1,200 towels daily during peak season and they never miss a beat. The daily collection service keeps our operations running smoothly. Member complaints about towel availability have dropped to zero.",
        author: "David Palmer",
        position: "Facility Manager, Virgin Active Canary Wharf",
        rating: 5
    }
];

let currentTestimonial = 0;

// ===== POPULATE SERVICES =====
function populateServices() {
    const servicesGrid = document.querySelector('.services-grid');
    if (servicesGrid) {
        servicesGrid.innerHTML = services.map(service => `
            <div class="service-card">
                <div class="service-card-image">
                    <div class="service-image-placeholder aspect-ratio-16-9">
                        <i data-lucide="${service.icon}"></i>
                    </div>
                </div>
                <div class="service-content">
                    <h3 class="service-title">${service.title}</h3>
                    <p class="service-description">${service.description}</p>
                    <ul class="service-features">
                        ${service.features.map(feature => `
                            <li><i data-lucide="check-circle"></i> ${feature}</li>
                        `).join('')}
                    </ul>
                    <a href="${service.link}" class="service-learn-more">Learn More →</a>
                </div>
            </div>
        `).join('');
        
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }
}

// ===== POPULATE FEATURES =====
function populateFeatures() {
    const featuresGrid = document.querySelector('.features-grid');
    if (featuresGrid) {
        featuresGrid.innerHTML = features.map(feature => `
            <div class="feature-item">
                <div class="feature-icon-wrapper">
                    <i data-lucide="${feature.icon}"></i>
                </div>
                <h3 class="feature-title">${feature.title}</h3>
                <p class="feature-description">${feature.description}</p>
            </div>
        `).join('');
        
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }
}

// ===== POPULATE TESTIMONIALS =====
function populateTestimonials() {
    updateTestimonial();
    const dotsContainer = document.getElementById('testimonialDots');
    if (dotsContainer) {
        dotsContainer.innerHTML = testimonials.map((_, index) => `
            <button class="testimonial-dot ${index === 0 ? 'active' : ''}" onclick="goToTestimonial(${index})"></button>
        `).join('');
    }
}

function updateTestimonial() {
    const card = document.getElementById('testimonialCard');
    if (card) {
        const testimonial = testimonials[currentTestimonial];
        card.innerHTML = `
            <i data-lucide="quote" class="testimonial-quote-icon"></i>
            <div class="testimonial-rating">
                ${'★'.repeat(testimonial.rating)}
            </div>
            <p class="testimonial-text">"${testimonial.text}"</p>
            <div class="testimonial-author">
                <div class="testimonial-author-avatar">${testimonial.author.charAt(0)}</div>
                <div>
                    <div class="testimonial-author-name">${testimonial.author}</div>
                    <div class="testimonial-author-position">${testimonial.position}</div>
                </div>
            </div>
        `;
        
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }
    
    // Update dots
    document.querySelectorAll('.testimonial-dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === currentTestimonial);
    });
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    updateTestimonial();
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    updateTestimonial();
}

function goToTestimonial(index) {
    currentTestimonial = index;
    updateTestimonial();
}

// ===== WHATSAPP HANDLER =====
function handleWhatsAppClick() {
    const phoneNumber = '442071234567';
    const message = encodeURIComponent('Hello! I would like to inquire about your laundry services.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}

// ===== FORM HANDLER =====
function handleFormSubmit(event) {
    event.preventDefault();
    alert('Thank you for your message! We will get back to you within 24 hours.');
    event.target.reset();
}

// ===== NEWSLETTER HANDLER =====
function handleNewsletterSubmit(event) {
    event.preventDefault();
    alert('Thank you for subscribing! You will receive our latest updates and offers.');
    event.target.reset();
}

// ===== QUOTE HANDLER =====
function handleGetQuote() {
    window.location.href = '/pages/Contact/Contact.html';
}

// ===== LOAD HEADER AND FOOTER =====
function loadComponents() {
    // Determine the base path based on current location
    const path = window.location.pathname;
    console.log('🔍 MAIN JS: Current path:', path);
    
    let basePath = '';
    
    // Check if we're in a deeply nested directory
    if (path.includes('/pages/')) {
        // Count how many directories deep we are after /pages/
        const afterPages = path.split('/pages/')[1];
        const depth = (afterPages.match(/\//g) || []).length;
        
        console.log('🔍 MAIN JS: Depth after /pages/:', depth);
        
        if (depth === 0) {
            // /pages/some-page.html
            basePath = '../';
        } else if (depth === 1) {
            // /pages/folder/some-page.html
            basePath = '../../';
        } else {
            // /pages/folder/subfolder/some-page.html
            basePath = '../../../';
        }
    } else {
        // Root directory
        basePath = '';
    }
    
    console.log('🔍 MAIN JS: Calculated basePath:', basePath);
    console.log('🔍 MAIN JS: Will load header from:', basePath + 'components/header.html');
    console.log('🔍 MAIN JS: Will load footer from:', basePath + 'components/footer.html');
    
    // Load header
    fetch(basePath + 'components/header.html')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.text();
        })
        .then(data => {
            const headerContainer = document.getElementById('header');
            if (headerContainer) {
                headerContainer.innerHTML = data;
                
                // Fix all navigation links to use relative paths
                fixNavigationPaths(basePath);
                
                // 👇 INITIALIZE MEGA MENUS ON ALL PAGES INCLUDING COVERAGE
                setTimeout(() => {
                    initMegaMenus();
                    initMobileMenu();
                    initCoverageTabs();
                    
                    console.log('🔍 MAIN JS: All navigation features initialized ✅');
                    
                    if (typeof lucide !== 'undefined') {
                        lucide.createIcons();
                    }
                }, 100);
                
                console.log('✅ MAIN JS: Header loaded successfully');
            }
        })
        .catch(error => {
            console.error('❌ MAIN JS: Error loading header:', error);
            console.error('❌ MAIN JS: Attempted path:', basePath + 'components/header.html');
        });
    
    // Load footer
    fetch(basePath + 'components/footer.html')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.text();
        })
        .then(data => {
            const footerContainer = document.getElementById('footer');
            if (footerContainer) {
                footerContainer.innerHTML = data;
                
                // Fix footer links to use relative paths
                fixFooterPaths(basePath);
                
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }
                
                console.log('✅ MAIN JS: Footer loaded successfully');
            }
        })
        .catch(error => {
            console.error('❌ MAIN JS: Error loading footer:', error);
            console.error('❌ MAIN JS: Attempted path:', basePath + 'components/footer.html');
        });
}

// ===== FIX NAVIGATION PATHS =====
function fixNavigationPaths(basePath) {
    document.querySelectorAll('.nav-container a[href^="/"]').forEach(link => {
        const href = link.getAttribute('href');
        link.setAttribute('href', basePath + href.substring(1));
    });
}

// ===== FIX FOOTER PATHS =====
function fixFooterPaths(basePath) {
    document.querySelectorAll('.footer a[href^="/"]').forEach(link => {
        const href = link.getAttribute('href');
        link.setAttribute('href', basePath + href.substring(1));
    });
}

// ===== RE-INITIALIZE LUCIDE ICONS ON OFFCANVAS =====
function initOffcanvasListeners() {
    const phoneOffcanvas = document.getElementById('phoneOffcanvas');
    if (phoneOffcanvas) {
        phoneOffcanvas.addEventListener('shown.bs.offcanvas', function () {
            document.body.style.overflow = 'auto';
            document.body.style.paddingRight = '0';
            
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        });
        
        phoneOffcanvas.addEventListener('show.bs.offcanvas', function () {
            document.body.classList.add('offcanvas-open');
        });
        
        phoneOffcanvas.addEventListener('hidden.bs.offcanvas', function () {
            document.body.classList.remove('offcanvas-open');
            document.body.style.overflow = '';
            document.body.style.paddingRight = '';
        });
    }
}

// ===== INITIALIZE EVERYTHING ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🔍 MAIN JS: DOM Content Loaded - Page:', window.location.pathname);
    console.log('🔍 MAIN JS: Is Coverage Map Page?', isCoverageMapPage());
    
    // Load components first
    loadComponents();
    
    // Populate page content (works on all pages)
    populateServices();
    populateFeatures();
    populateTestimonials();
    
    // Initialize offcanvas listeners (works on all pages)
    setTimeout(() => {
        initOffcanvasListeners();
    }, 500);
    
    // Initialize Lucide icons (works on all pages)
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
});

// ===== WINDOW LOAD BACKUP =====
window.addEventListener('load', function() {
    console.log('🔍 MAIN JS: Window Loaded');
    
    // 👇 INIT MEGA MENUS ON ALL PAGES
    setTimeout(() => {
        const megaTriggers = document.querySelectorAll('.mega-menu-trigger');
        if (megaTriggers.length > 0) {
            console.log('🔍 MAIN JS: Backup mega menu initialization');
            initMegaMenus();
        }
        
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }, 200);
});

// ===== NAVIGATE TO COVERAGE LOCATION =====
function navigateToCoverageLocation(locationId) {
    console.log('🔍 Navigating to coverage location:', locationId);
    
    const path = window.location.pathname;
    
    // Check if we're already on the coverage map page
    if (path.toLowerCase().includes('coverage-map')) {
        console.log('🔍 Already on coverage page, opening modal directly');
        
        // Close the mega menu first
        document.querySelectorAll('.mega-menu').forEach(menu => {
            menu.classList.remove('active');
        });
        document.querySelectorAll('.nav-item-with-mega').forEach(item => {
            item.classList.remove('menu-active');
        });
        
        // Wait a bit for mega menu to close, then open location
        setTimeout(() => {
            if (window.coverageMapSPA && window.coverageMapSPA.isInitialized) {
                window.coverageMapSPA.openLocation(locationId);
            } else {
                console.log('🔍 Coverage SPA not ready, trying URL hash');
                window.location.hash = locationId;
            }
        }, 300);
    } else {
        console.log('🔍 Not on coverage page, navigating to:', locationId);
        
        // Determine the base path
        let basePath = '';
        if (path.includes('/pages/')) {
            const afterPages = path.split('/pages/')[1];
            const depth = (afterPages.match(/\//g) || []).length;
            
            if (depth === 0) {
                basePath = '';
            } else if (depth === 1) {
                basePath = '../';
            } else {
                basePath = '../../';
            }
        }
        
        // Navigate to coverage map with hash
        window.location.href = basePath + 'pages/Coverage-Map/coverage-map.html#' + locationId;
    }
}
