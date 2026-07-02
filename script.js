/**
 * ==========================================
 * BOOTSTRAP 5.3 RESPONSIVE NAVBAR
 * Complete Implementation with Smooth Scroll
 * ==========================================
 * 
 * Features:
 * - Fully responsive on desktop, tablet, and mobile
 * - Bootstrap 5.3 Collapse API correctly implemented
 * - Mobile menu auto-closes on link click
 * - Smooth scrolling to sections
 * - Sticky navbar with background color change on scroll
 * - Back to top button with smooth scroll
 * - Modern ES6 JavaScript
 * - Zero dependencies (uses Bootstrap JS only)
 */

// ===================================
// INITIALIZE ON DOM LOAD
// ===================================

document.addEventListener("DOMContentLoaded", () => {
    initializeNavbar();
    initializeSmootherScroll();
    initializeBackToTopButton();
});

// ===================================
// NAVBAR INITIALIZATION
// ===================================

/**
 * Initialize navbar functionality including:
 * - Sticky navbar with scroll effects
 * - Mobile menu closing on link click
 * - Active link highlighting
 */
function initializeNavbar() {
    const navbar = document.getElementById("mainNavbar");
    const navbarCollapse = document.getElementById("navbarNav");
    const navLinks = document.querySelectorAll("a[data-nav-link]");

    // Check if navbar exists
    if (!navbar || !navbarCollapse) return;

    // ===================================
    // STICKY NAVBAR WITH SCROLL EFFECT
    // ===================================

    window.addEventListener("scroll", () => {
        handleNavbarScrollEffect(navbar);
    });

    // ===================================
    // CLOSE MOBILE MENU ON LINK CLICK
    // ===================================

    navLinks.forEach(link => {
        link.addEventListener("click", (event) => {
            handleMobileMenuClose(navbarCollapse, event);
        });
    });

    // ===================================
    // UPDATE ACTIVE LINK ON SCROLL
    // ===================================

    window.addEventListener("scroll", () => {
        updateActiveNavLink(navLinks);
    });
}

/**
 * Handle navbar background and shadow changes on scroll
 * @param {HTMLElement} navbar - The navbar element
 */
function handleNavbarScrollEffect(navbar) {
    const scrollThreshold = 80; // Scroll distance before effect triggers

    if (window.scrollY > scrollThreshold) {
        // Add shadow and solid background when scrolled
        navbar.classList.add("navbar-scrolled");
    } else {
        // Remove shadow and use transparent background when at top
        navbar.classList.remove("navbar-scrolled");
    }
}

/**
 * Close mobile menu when a navigation link is clicked
 * Uses Bootstrap 5.3 Collapse API correctly
 * @param {HTMLElement} navbarCollapse - The collapsible navbar element
 * @param {Event} event - The click event
 */
function handleMobileMenuClose(navbarCollapse, event) {
    // Check if menu is currently open (has 'show' class)
    if (navbarCollapse.classList.contains("show")) {
        // Get or create Collapse instance using Bootstrap API
        const collapse = new bootstrap.Collapse(navbarCollapse, {
            toggle: false // Do not toggle, just hide
        });

        // Hide the menu
        collapse.hide();

        // Update aria-expanded for accessibility
        navbarCollapse.parentElement.querySelector(".navbar-toggler").setAttribute("aria-expanded", "false");

        // Optional: Small delay before scrolling for smooth UX
        setTimeout(() => {
            const targetHref = event.target.getAttribute("href");
            if (targetHref && targetHref.startsWith("#")) {
                scrollToSection(targetHref);
            }
        }, 150);

        event.preventDefault();
    }
}

/**
 * Update which navigation link is marked as active based on scroll position
 * @param {NodeList} navLinks - Collection of navigation links
 */
function updateActiveNavLink(navLinks) {
    const scrollPosition = window.scrollY + 100; // Add offset for navbar height

    navLinks.forEach(link => {
        const sectionId = link.getAttribute("href");
        const section = document.querySelector(sectionId);

        if (section) {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;

            // Mark link as active if current scroll is within section
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                navLinks.forEach(l => l.classList.remove("active"));
                link.classList.add("active");
            }
        }
    });
}

// ===================================
// SMOOTH SCROLLING
// ===================================

/**
 * Initialize smooth scrolling for all anchor links
 * Prevents default behavior and uses smooth scroll animation
 */
function initializeSmootherScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", (event) => {
            const href = anchor.getAttribute("href");

            // Ignore if href is just "#"
            if (href === "#") return;

            event.preventDefault();
            scrollToSection(href);
        });
    });
}

/**
 * Scroll smoothly to a specific section
 * @param {string} sectionId - The ID of the section to scroll to (with #)
 */
function scrollToSection(sectionId) {
    const targetSection = document.querySelector(sectionId);

    if (!targetSection) {
        console.warn(`Section not found: ${sectionId}`);
        return;
    }

    // Use native smooth scroll behavior
    targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// ===================================
// BACK TO TOP BUTTON
// ===================================

/**
 * Initialize back to top button functionality
 * Shows button when scrolling down, hides at top
 */
function initializeBackToTopButton() {
    const topBtn = document.getElementById("topBtn");

    if (!topBtn) return;

    const scrollThreshold = 400;

    // ===================================
    // SHOW/HIDE BUTTON ON SCROLL
    // ===================================

    window.addEventListener("scroll", () => {
        if (window.scrollY > scrollThreshold) {
            topBtn.style.display = "block";
            topBtn.style.opacity = "1";
        } else {
            topBtn.style.display = "none";
            topBtn.style.opacity = "0";
        }
    });

    // ===================================
    // SCROLL TO TOP ON BUTTON CLICK
    // ===================================

    topBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // ===================================
    // SMOOTH TRANSITION
    // ===================================

    topBtn.addEventListener("mouseenter", () => {
        topBtn.style.transform = "translateY(-3px)";
    });

    topBtn.addEventListener("mouseleave", () => {
        topBtn.style.transform = "translateY(0)";
    });
}