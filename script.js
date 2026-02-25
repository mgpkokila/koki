/**
 * KOKI - Freelancer Marketplace Website
 * Main JavaScript File
 * 
 * Features:
 * - Mobile menu toggle
 * - Search functionality
 * - Dynamic service loading
 * - Modal functionality
 * - Scroll animations
 * - Header scroll effect
 */

// ==================== DOM ELEMENTS ====================
const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const servicesGrid = document.getElementById('servicesGrid');
const viewMoreBtn = document.getElementById('viewMoreBtn');
const modalOverlay = document.getElementById('modalOverlay');

// Modal elements
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const closeLoginModal = document.getElementById('closeLoginModal');
const closeSignupModal = document.getElementById('closeSignupModal');
const switchToSignup = document.getElementById('switchToSignup');
const switchToLogin = document.getElementById('switchToLogin');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

// ==================== SERVICE DATA ====================
const servicesData = [
    {
        id: 1,
        title: "I will design a professional logo for your business",
        seller: "SarahDesigns",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
        image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&h=300&fit=crop",
        rating: 4.9,
        reviews: 328,
        price: 45,
        category: "graphic-design",
        badge: "Top Rated"
    },
    {
        id: 2,
        title: "I will build a responsive WordPress website",
        seller: "WebMasterPro",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
        rating: 5.0,
        reviews: 156,
        price: 120,
        category: "programming",
        badge: "Pro"
    },
    {
        id: 3,
        title: "I will create engaging social media content",
        seller: "SocialBuzz",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop",
        rating: 4.8,
        reviews: 89,
        price: 35,
        category: "marketing",
        badge: null
    },
    {
        id: 4,
        title: "I will write SEO-optimized blog articles",
        seller: "ContentKing",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=300&fit=crop",
        rating: 4.9,
        reviews: 214,
        price: 25,
        category: "writing",
        badge: "Top Rated"
    },
    {
        id: 5,
        title: "I will edit your videos professionally",
        seller: "VideoEditz",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
        image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&h=300&fit=crop",
        rating: 4.7,
        reviews: 142,
        price: 80,
        category: "video",
        badge: null
    },
    {
        id: 6,
        title: "I will create a custom mobile app for iOS and Android",
        seller: "AppDevStudio",
        avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=face",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop",
        rating: 4.9,
        reviews: 67,
        price: 299,
        category: "programming",
        badge: "Pro"
    },
    {
        id: 7,
        title: "I will design eye-catching flyers and brochures",
        seller: "PrintPerfect",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face",
        image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=300&fit=crop",
        rating: 4.8,
        reviews: 198,
        price: 40,
        category: "graphic-design",
        badge: null
    },
    {
        id: 8,
        title: "I will manage your Google Ads campaigns",
        seller: "AdExpertMike",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
        rating: 4.9,
        reviews: 76,
        price: 150,
        category: "marketing",
        badge: "Top Rated"
    }
];

// Store all services and currently displayed services
let allServices = [...servicesData];
let displayedServices = [...servicesData];
let servicesToShow = 8;

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initHeaderScroll();
    initMobileMenu();
    initSearch();
    initServices();
    initModals();
    initScrollAnimations();
    initSmoothScroll();
});

// ==================== HEADER SCROLL EFFECT ====================
function initHeaderScroll() {
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// ==================== MOBILE MENU ====================
function initMobileMenu() {
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu when clicking on a link
    const navLinkItems = document.querySelectorAll('.nav-link');
    navLinkItems.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ==================== SEARCH FUNCTIONALITY ====================
function initSearch() {
    // Search button click
    searchBtn.addEventListener('click', performSearch);
    
    // Enter key in search input
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Popular tags click
    const tags = document.querySelectorAll('.tag');
    tags.forEach(tag => {
        tag.addEventListener('click', function(e) {
            e.preventDefault();
            searchInput.value = this.textContent;
            performSearch();
        });
    });
}

function performSearch() {
    const query = searchInput.value.toLowerCase().trim();
    
    if (!query) {
        // If empty, show all services
        displayedServices = [...allServices];
    } else {
        // Filter services based on search query
        displayedServices = allServices.filter(service => {
            return (
                service.title.toLowerCase().includes(query) ||
                service.seller.toLowerCase().includes(query) ||
                service.category.toLowerCase().includes(query)
            );
        });
    }
    
    // Render filtered services
    renderServices();
    
    // Scroll to services section
    document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
}

// ==================== SERVICES RENDERING ====================
function initServices() {
    renderServices();
    
    // View more button
    viewMoreBtn.addEventListener('click', function() {
        // In a real app, this would load more services from the server
        // For demo, we'll just show an alert
        showNotification('More services coming soon!', 'info');
    });
}

function renderServices() {
    // Clear current services
    servicesGrid.innerHTML = '';
    
    // Check if there are any services
    if (displayedServices.length === 0) {
        servicesGrid.innerHTML = `
            <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 40px;">
                <i class="fas fa-search" style="font-size: 3rem; color: var(--text-light); margin-bottom: 16px;"></i>
                <h3 style="color: var(--text-dark); margin-bottom: 8px;">No services found</h3>
                <p style="color: var(--text-medium);">Try adjusting your search terms</p>
            </div>
        `;
        return;
    }
    
    // Render each service card
    displayedServices.forEach((service, index) => {
        const card = createServiceCard(service);
        
        // Add stagger animation delay
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in-up');
        
        servicesGrid.appendChild(card);
    });
}

function createServiceCard(service) {
    const card = document.createElement('div');
    card.className = 'service-card';
    card.setAttribute('data-category', service.category);
    
    // Generate star rating HTML
    const stars = generateStars(service.rating);
    
    // Badge HTML (if exists)
    const badgeHTML = service.badge 
        ? `<span class="service-badge">${service.badge}</span>` 
        : '';
    
    card.innerHTML = `
        <div class="service-image">
            <img src="${service.image}" alt="${service.title}" loading="lazy">
            ${badgeHTML}
        </div>
        <div class="service-content">
            <div class="service-seller">
                <img src="${service.avatar}" alt="${service.seller}" class="seller-avatar">
                <span class="seller-name">${service.seller}</span>
            </div>
            <h3 class="service-title">${service.title}</h3>
            <div class="service-rating">
                <span class="rating-stars">${stars}</span>
                <span class="rating-score">${service.rating}</span>
                <span class="rating-count">(${service.reviews})</span>
            </div>
            <div class="service-footer">
                <span class="service-price-label">Starting from</span>
                <span class="service-price">$${service.price} <span>USD</span></span>
            </div>
        </div>
    `;
    
    // Add click event to card
    card.addEventListener('click', function() {
        showNotification(`Viewing service: ${service.title}`, 'success');
    });
    
    return card;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let starsHTML = '';
    
    // Full stars
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star"></i>';
    }
    
    // Half star
    if (hasHalfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }
    
    // Empty stars
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star"></i>';
    }
    
    return starsHTML;
}

// ==================== MODAL FUNCTIONALITY ====================
function initModals() {
    // Join button click (in nav)
    const joinLink = document.querySelector('.nav-link.btn-join');
    joinLink.addEventListener('click', function(e) {
        e.preventDefault();
        openModal(signupModal);
    });
    
    // Sign In link click
    const signInLinks = document.querySelectorAll('.nav-link[href="#signin"]');
    signInLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            openModal(loginModal);
        });
    });
    
    // Become a Seller button
    const becomeSellerBtn = document.getElementById('becomeSellerBtn');
    becomeSellerBtn.addEventListener('click', function() {
        openModal(signupModal);
    });
    
    // Close modal buttons
    closeLoginModal.addEventListener('click', () => closeModal(loginModal));
    closeSignupModal.addEventListener('click', () => closeModal(signupModal));
    
    // Switch between modals
    switchToSignup.addEventListener('click', function(e) {
        e.preventDefault();
        closeModal(loginModal);
        setTimeout(() => openModal(signupModal), 300);
    });
    
    switchToLogin.addEventListener('click', function(e) {
        e.preventDefault();
        closeModal(signupModal);
        setTimeout(() => openModal(loginModal), 300);
    });
    
    // Close on overlay click
    modalOverlay.addEventListener('click', function() {
        closeAllModals();
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
    
    // Form submissions
    loginForm.addEventListener('submit', handleLogin);
    signupForm.addEventListener('submit', handleSignup);
}

function openModal(modal) {
    modal.classList.add('active');
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.classList.remove('active');
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function closeAllModals() {
    closeModal(loginModal);
    closeModal(signupModal);
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    
    // Simulate login
    showNotification(`Welcome back! Signed in as ${email}`, 'success');
    closeModal(loginModal);
    loginForm.reset();
}

function handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    
    // Simulate signup
    showNotification(`Welcome to KOKI, ${name}! Account created successfully.`, 'success');
    closeModal(signupModal);
    signupForm.reset();
}

// ==================== SCROLL ANIMATIONS ====================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.category-card, .step-card, .section-header');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                entry.target.style.opacity = '1';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// ==================== SMOOTH SCROLL ====================
function initSmoothScroll() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Skip if it's just "#" or modal triggers
            if (targetId === '#' || targetId === '#signin' || targetId === '#join') {
                return;
            }
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                // Close mobile menu if open
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                
                // Scroll to target
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ==================== NOTIFICATION SYSTEM ====================
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 24px;
        background: ${type === 'success' ? '#1DBF73' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
        max-width: 350px;
    `;
    
    // Add animation keyframes if not exists
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
            .notification-content {
                display: flex;
                align-items: center;
                gap: 12px;
            }
            .notification-content i {
                font-size: 1.2rem;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Add to document
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ==================== CATEGORY FILTER ====================
// Add click event to category cards for filtering
document.addEventListener('DOMContentLoaded', function() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Filter services by category
            displayedServices = allServices.filter(service => service.category === category);
            
            // Render filtered services
            renderServices();
            
            // Scroll to services section
            document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
            
            // Show notification
            const categoryName = this.querySelector('.category-name').textContent;
            showNotification(`Showing services in ${categoryName}`, 'info');
        });
    });
});

// ==================== UTILITY FUNCTIONS ====================

/**
 * Debounce function to limit how often a function can fire
 */
function debounce(func, wait) {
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

/**
 * Throttle function to limit execution rate
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ==================== CONSOLE WELCOME MESSAGE ====================
console.log('%c👋 Welcome to KOKI!', 'font-size: 24px; font-weight: bold; color: #1DBF73;');
console.log('%cFreelancer Marketplace Platform', 'font-size: 14px; color: #62646a;');
console.log('%c© 2026 KOKI. All rights reserved.', 'font-size: 12px; color: #95979d;');
