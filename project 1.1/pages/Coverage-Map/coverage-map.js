// ===================================
// COVERAGE MAP - MINIMAL & FOCUSED
// Only handles coverage-specific functionality
// Works alongside main.js without conflicts
// ===================================

console.log('📍 COVERAGE MAP JS: Loading - Coverage page only');

class CoverageMapSPA {
    constructor() {
        console.log('📍 COVERAGE MAP JS: Constructor called');
        this.locationsData = {};
        this.currentLocation = null;
        this.filteredLocations = [];
        this.isInitialized = false;
    }

    async init() {
        console.log('📍 COVERAGE MAP JS: Initialization started');
        
        // Wait for header/footer to load from main.js
        await this.waitForComponents();
        
        // Load locations and setup coverage features
        await this.loadLocationsData();
        this.setupCoverageSpecificFeatures();
        this.renderLocationGrid();
        this.handleDeepLinking();
        
        this.isInitialized = true;
        console.log('📍 COVERAGE MAP JS: Coverage functionality ready ✅');
    }

    // Wait for main.js to load header/footer
    async waitForComponents() {
        console.log('📍 COVERAGE MAP JS: Waiting for main.js to load components...');
        return new Promise((resolve) => {
            let attempts = 0;
            const maxAttempts = 50; // 5 seconds max wait
            
            const checkComponents = () => {
                attempts++;
                const header = document.querySelector('.nav-container');
                const footer = document.querySelector('.footer');
                
                if (header || footer) {
                    console.log('📍 COVERAGE MAP JS: Components detected ✅');
                    console.log('📍 COVERAGE MAP JS: Header found:', !!header);
                    console.log('📍 COVERAGE MAP JS: Footer found:', !!footer);
                    setTimeout(resolve, 200); // Small delay to ensure everything is ready
                } else if (attempts < maxAttempts) {
                    setTimeout(checkComponents, 100);
                } else {
                    console.warn('📍 COVERAGE MAP JS: Components not found after 5 seconds, continuing anyway');
                    resolve();
                }
            };
            
            checkComponents();
        });
    }

    async loadLocationsData() {
        try {
            console.log('📍 COVERAGE MAP JS: Loading locations data from ./locations.json');
            const response = await fetch('./locations.json');
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            this.locationsData = await response.json();
            this.filteredLocations = Object.values(this.locationsData);
            console.log('📍 COVERAGE MAP JS: Successfully loaded', Object.keys(this.locationsData).length, 'locations ✅');
        } catch (error) {
            console.error('📍 COVERAGE MAP JS: Failed to load locations data:', error);
            this.showError('Failed to load locations. Please refresh the page.');
        }
    }

    // Setup only coverage-specific features
    setupCoverageSpecificFeatures() {
        console.log('📍 COVERAGE MAP JS: Setting up coverage-specific features');
        
        this.setupCoverageSearch();
        this.setupLocationModal();
        
        console.log('📍 COVERAGE MAP JS: Coverage features setup complete ✅');
    }

    setupCoverageSearch() {
        const searchInput = document.getElementById('locationSearch');
        if (searchInput) {
            searchInput.addEventListener('input', this.debounce((e) => {
                this.handleSearch(e.target.value);
            }, 300));
            console.log('📍 COVERAGE MAP JS: Search input bound ✅');
        } else {
            console.warn('📍 COVERAGE MAP JS: Search input not found');
        }

        const areaFilter = document.getElementById('areaFilter');
        if (areaFilter) {
            areaFilter.addEventListener('change', (e) => {
                this.handleAreaFilter(e.target.value);
            });
            console.log('📍 COVERAGE MAP JS: Area filter bound ✅');
        } else {
            console.warn('📍 COVERAGE MAP JS: Area filter not found');
        }
    }

    setupLocationModal() {
        const closeModal = document.querySelector('.close-modal');
        if (closeModal) {
            closeModal.addEventListener('click', () => {
                this.closeModal();
            });
            console.log('📍 COVERAGE MAP JS: Close modal button bound ✅');
        }

        const modal = document.getElementById('locationModal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target.classList.contains('modal-backdrop')) {
                    this.closeModal();
                }
            });
            console.log('📍 COVERAGE MAP JS: Modal backdrop click bound ✅');
        }

        // Keyboard events for modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
        console.log('📍 COVERAGE MAP JS: Escape key handler bound ✅');
    }

    handleSearch(query) {
        const searchTerm = query.toLowerCase().trim();
        console.log('📍 COVERAGE MAP JS: Searching for:', searchTerm);
        
        if (!searchTerm) {
            this.filteredLocations = Object.values(this.locationsData);
        } else {
            this.filteredLocations = Object.values(this.locationsData).filter(location => 
                location.name.toLowerCase().includes(searchTerm) ||
                location.area.toLowerCase().includes(searchTerm) ||
                location.address.toLowerCase().includes(searchTerm) ||
                (location.services && location.services.some(service => 
                    service.toLowerCase().includes(searchTerm)
                ))
            );
        }
        
        console.log('📍 COVERAGE MAP JS: Found', this.filteredLocations.length, 'locations');
        this.renderLocationGrid();
    }

    handleAreaFilter(area) {
        console.log('📍 COVERAGE MAP JS: Filtering by area:', area);
        
        if (!area) {
            this.filteredLocations = Object.values(this.locationsData);
        } else {
            this.filteredLocations = Object.values(this.locationsData).filter(location => 
                location.areaSlug === area
            );
        }
        
        console.log('📍 COVERAGE MAP JS: Found', this.filteredLocations.length, 'locations in area');
        this.renderLocationGrid();
    }

    renderLocationGrid() {
        const grid = document.getElementById('locationGrid');
        if (!grid) {
            console.error('📍 COVERAGE MAP JS: locationGrid element not found ❌');
            return;
        }

        console.log('📍 COVERAGE MAP JS: Rendering', this.filteredLocations.length, 'location cards');

        if (this.filteredLocations.length === 0) {
            grid.innerHTML = `
                <div class="no-results">
                    <i data-lucide="search"></i>
                    <h3>No locations found</h3>
                    <p>Try adjusting your search or filter criteria.</p>
                </div>
            `;
            this.initializeLucideIcons();
            return;
        }

        let html = '';
        this.filteredLocations.forEach(location => {
            html += this.createLocationCard(location);
        });
        
        grid.innerHTML = html;
        
        // Add click events to cards
        grid.querySelectorAll('.location-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.classList.contains('directions-btn')) {
                    const locationId = card.dataset.locationId;
                    this.openLocation(locationId);
                }
            });
        });

        this.initializeLucideIcons();
        console.log('📍 COVERAGE MAP JS: Location grid rendered ✅');
    }

    createLocationCard(location) {
        const services = location.services || [];
        return `
            <div class="location-card ${location.areaSlug || ''}" data-location-id="${location.id}">
                <div class="card-header">
                    <h3 class="card-title">${location.name}</h3>
                    <span class="area-badge">${location.area}</span>
                </div>
                <p class="card-address">${location.address}</p>
                <div class="card-services">
                    ${services.slice(0, 3).map(service => 
                        `<span class="service-tag">${service}</span>`
                    ).join('')}
                    ${services.length > 3 ? 
                        `<span class="service-tag">+${services.length - 3} more</span>` : ''
                    }
                </div>
                <div class="card-actions">
                    <button class="view-details-btn">View Details</button>
                    <button class="directions-btn" onclick="event.stopPropagation(); window.open('https://maps.google.com/?q=${encodeURIComponent(location.address)}', '_blank')">
                        Directions
                    </button>
                </div>
            </div>
        `;
    }

    openLocation(locationId) {
        const location = this.locationsData[locationId];
        if (!location) {
            console.error('📍 COVERAGE MAP JS: Location not found:', locationId);
            return;
        }

        console.log('📍 COVERAGE MAP JS: Opening location:', location.name);

        this.currentLocation = locationId;
        this.updateModalContent(location);
        this.updateNavigator();
        this.showModal();
        
        this.updateURL(`#${locationId}`);
        document.title = `${location.name} - London Premium Laundry`;
    }

    updateModalContent(location) {
        const details = document.getElementById('locationDetails');
        if (!details) {
            console.error('📍 COVERAGE MAP JS: locationDetails element not found ❌');
            return;
        }

        console.log('📍 COVERAGE MAP JS: Updating modal content for:', location.name);

        const services = location.services || [];
        const hours = location.hours || {};
        const images = location.images || [];

        details.innerHTML = `
            <div class="location-header">
                <h1 class="location-title" id="modalTitle">${location.name}</h1>
                <div class="location-meta">
                    <span class="location-address">${location.address}</span>
                    <span class="location-phone">
                        <a href="tel:${location.phoneRaw || location.phone}">${location.phone}</a>
                    </span>
                </div>
            </div>
            
            ${images.length > 0 ? `
            <div class="location-gallery">
                ${images.map(img => 
                    `<img src="${img}" alt="${location.name}" loading="lazy">`
                ).join('')}
            </div>
            ` : ''}
            
            ${services.length > 0 ? `
            <div class="location-services">
                <h3>Services</h3>
                <ul class="service-list">
                    ${services.map(service => 
                        `<li>${service}</li>`
                    ).join('')}
                </ul>
            </div>
            ` : ''}
            
            ${Object.keys(hours).length > 0 ? `
            <div class="location-hours">
                <h3>Hours of Operation</h3>
                <table class="hours-table">
                    ${Object.entries(hours).map(([day, time]) => `
                        <tr>
                            <td>${day}</td>
                            <td>${time}</td>
                        </tr>
                    `).join('')}
                </table>
            </div>
            ` : ''}
            
            ${location.description ? `
            <div class="location-description">
                <h3>About This Location</h3>
                <p>${location.description}</p>
            </div>
            ` : ''}
            
            <div class="location-actions">
                <a href="/book/?location=${location.id}" class="btn-primary">
                    <i data-lucide="calendar"></i>
                    Book Service
                </a>
                <a href="https://maps.google.com/?q=${encodeURIComponent(location.address)}" class="btn-secondary" target="_blank">
                    <i data-lucide="map-pinned"></i>
                    Get Directions
                </a>
                <a href="tel:${location.phoneRaw || location.phone}" class="btn-link">
                    <i data-lucide="phone"></i>
                    Call ${location.phone}
                </a>
            </div>
        `;
        
        this.initializeLucideIcons();
        console.log('📍 COVERAGE MAP JS: Modal content updated ✅');
    }

    updateNavigator() {
        const navList = document.getElementById('locationList');
        if (!navList) {
            console.warn('📍 COVERAGE MAP JS: locationList element not found');
            return;
        }

        console.log('📍 COVERAGE MAP JS: Updating navigator');

        let html = '';
        Object.values(this.locationsData).forEach(location => {
            const isActive = location.id === this.currentLocation;
            html += `
                <button class="nav-item ${isActive ? 'active' : ''}" 
                     data-location="${location.id}"
                     onclick="window.coverageMapSPA.openLocation('${location.id}')">
                    ${location.name}
                </button>
            `;
        });
        
        navList.innerHTML = html;
        console.log('📍 COVERAGE MAP JS: Navigator updated ✅');
    }

    showModal() {
        const modal = document.getElementById('locationModal');
        if (!modal) {
            console.error('📍 COVERAGE MAP JS: locationModal element not found ❌');
            return;
        }

        console.log('📍 COVERAGE MAP JS: Showing modal');

        modal.setAttribute('aria-hidden', 'false');
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        console.log('📍 COVERAGE MAP JS: Modal shown ✅');
    }

    closeModal() {
        const modal = document.getElementById('locationModal');
        if (modal) {
            modal.setAttribute('aria-hidden', 'true');
            modal.style.display = 'none';
        }
        document.body.style.overflow = 'auto';
        this.updateURL('');
        document.title = 'Coverage Map - London Premium Laundry';
        
        console.log('📍 COVERAGE MAP JS: Modal closed');
    }

    updateURL(hash) {
        const newUrl = window.location.pathname + hash;
        window.history.pushState({}, '', newUrl);
        console.log('📍 COVERAGE MAP JS: URL updated to:', newUrl);
    }

    handleDeepLinking() {
        const hash = window.location.hash.replace('#', '');
        if (hash && this.locationsData[hash]) {
            console.log('📍 COVERAGE MAP JS: Deep linking to location:', hash);
            // Small delay to ensure everything is rendered
            setTimeout(() => {
                this.openLocation(hash);
            }, 500);
        } else if (hash) {
            console.warn('📍 COVERAGE MAP JS: Deep link location not found:', hash);
        }
    }

    // Initialize Lucide icons
    initializeLucideIcons() {
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        } else {
            console.warn('📍 COVERAGE MAP JS: Lucide not found');
        }
    }

    // Debounce function for search
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Show error message
    showError(message) {
        const grid = document.getElementById('locationGrid');
        if (grid) {
            grid.innerHTML = `
                <div class="error-message">
                    <i data-lucide="alert-circle"></i>
                    <h3>Something went wrong</h3>
                    <p>${message}</p>
                    <button onclick="location.reload()" class="btn-primary" style="margin-top: 1rem;">Try Again</button>
                </div>
            `;
            this.initializeLucideIcons();
        }
    }
}

// ===== INITIALIZE WHEN DOM IS READY =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('📍 COVERAGE MAP JS: DOM loaded');
    console.log('📍 COVERAGE MAP JS: Current path:', window.location.pathname);
    
    const path = window.location.pathname.toLowerCase();
    
    // Only initialize on coverage map pages
    if (path.includes('coverage-map')) {
        console.log('📍 COVERAGE MAP JS: Coverage map page detected ✅');
        console.log('📍 COVERAGE MAP JS: Creating CoverageMapSPA instance...');
        
        window.coverageMapSPA = new CoverageMapSPA();
        window.coverageMapSPA.init();
    } else {
        console.log('📍 COVERAGE MAP JS: Not a coverage map page, skipping initialization');
    }
});

// ===== BACKUP INITIALIZATION ON WINDOW LOAD =====
window.addEventListener('load', function() {
    console.log('📍 COVERAGE MAP JS: Window loaded');
    
    // If for some reason the SPA wasn't initialized, try again
    if (!window.coverageMapSPA && window.location.pathname.toLowerCase().includes('coverage-map')) {
        console.log('📍 COVERAGE MAP JS: Backup initialization triggered');
        window.coverageMapSPA = new CoverageMapSPA();
        window.coverageMapSPA.init();
    }
});
// 👇 ADD THIS TO coverage-map.js - Initialize on ALL coverage pages
document.addEventListener('DOMContentLoaded', function() {
    console.log('📍 coverage-map.js: Checking if we should initialize...');
    
    // Check if we're on ANY coverage-related page
    const path = window.location.pathname;
    const isCoveragePage = path.includes('coverage-map') || 
                          path.includes('london-areas') || 
                          path.includes('greater-london') || 
                          path.includes('outer-london');
    
    console.log('📍 Current page:', path);
    console.log('📍 Is coverage page:', isCoveragePage);
    
    if (isCoveragePage) {
        console.log('📍 Initializing CoverageMapSPA on area page...');
        // Wait a bit for main.js to load components first
        setTimeout(() => {
            if (!window.CoverageMapSPA) {
                window.CoverageMapSPA = new CoverageMapSPA();
            }
        }, 500);
    }
});
console.log('📍 COVERAGE MAP JS: Script loaded and ready');
