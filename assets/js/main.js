/**
 * LEE Tech Leap Solutions - main.js
 * Website Interaction Logic & Third-Party Library Integration
 */

// --- CONFIGURATION CONSTANTS ---
// Replace these with your actual EmailJS credentials to receive emails directly.
const EMAILJS_CONFIG = {
    PUBLIC_KEY: "", // e.g. "user_xxxxxxxxxxxx"
    SERVICE_ID: "", // e.g. "service_xxxxxxx"
    TEMPLATE_ID: "" // e.g. "template_xxxxxxx"
};

document.addEventListener("DOMContentLoaded", () => {
    // Initialize all modules
    initNavbar();
    initThemeToggle();
    initHeroParticles();
    initAOS();
    initGSAPAnimations();
    initSwiper();
    initPortfolioFilter();
    initAccordionFAQ();
    initContactForm();
    initPricingTables();
    initServicePagePricing();
});

/* ==========================================================================
   1. Navbar & Mobile Menu & Scroll Tracking
   ========================================================================== */
function initNavbar() {
    const navbar = document.getElementById("navbar");
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");
    const backToTop = document.getElementById("backToTop");
    
    // Toggle Mobile Menu
    menuToggle.addEventListener("click", () => {
        menuToggle.classList.toggle("open");
        navMenu.classList.toggle("open");
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            menuToggle.classList.remove("open");
            navMenu.classList.remove("open");
        });
    });

    // Highlight active link on load
    highlightActiveNavLink();

    // Window Scroll Events
    window.addEventListener("scroll", () => {
        const scrollPos = window.scrollY;

        // Navbar Glassmorphic transformation
        if (scrollPos > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        // Show Back to Top Button
        if (scrollPos > 500) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

        // Active Section Scroll Highlight (only on home page where section IDs exist)
        const hasSections = document.querySelectorAll("section[id]").length > 0;
        const isHome = window.location.pathname === "/" || window.location.pathname.endsWith("index.html") || window.location.pathname === "" || window.location.pathname.endsWith("leetech/");
        if (hasSections && isHome) {
            highlightNavLinks(scrollPos);
        }
    });

    // Back to Top Click
    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/* Theme Toggle Module */
function initThemeToggle() {
    const themeToggleBtn = document.getElementById("themeToggleBtn");
    if (!themeToggleBtn) return;

    themeToggleBtn.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
        const newTheme = currentTheme === "light" ? "dark" : "light";
        
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
    });
}

function highlightActiveNavLink() {
    const currentPath = window.location.pathname;
    const pageName = currentPath.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-link");
    
    const servicePages = [
        "seo.html", "social-media-marketing.html", "google-ads.html", 
        "web-development.html", "branding.html", "email-marketing.html", 
        "analytics.html", "content-marketing.html", "lead-generation.html", 
        "search-engine-marketing.html"
    ];
    
    navLinks.forEach(link => {
        link.classList.remove("active");
        const href = link.getAttribute("href");
        if (!href) return;

        const linkPageName = href.split("/").pop();
        
        if (pageName === linkPageName) {
            link.classList.add("active");
        } else if ((pageName === "index.html" || pageName === "") && (linkPageName === "index.html" || linkPageName === "")) {
            link.classList.add("active");
        } else if (servicePages.includes(pageName) && linkPageName === "services.html") {
            link.classList.add("active");
        }
    });
}

// Nav Link Highlighting based on visible sections
function highlightNavLinks(scrollPos) {
    const sections = document.querySelectorAll("section[id]");
    let currentSectionId = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute("id");

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            currentSectionId = sectionId;
        }
    });

    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentSectionId}`) {
            link.classList.add("active");
        }
    });
}

/* ==========================================================================
   2. Hero Particles Canvas Animation
   ========================================================================== */
function initHeroParticles() {
    const canvas = document.getElementById("heroParticles");
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    let particlesArray = [];
    let animationId;
    
    // Resize handler
    function resizeCanvas() {
        canvas.width = canvas.parentElement.offsetWidth;
        canvas.height = canvas.parentElement.offsetHeight;
    }
    
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    
    // Particle Blue-Cyan-Green theme classes
    const colors = [
        "rgba(0, 153, 255, 0.45)",  // Primary Blue
        "rgba(0, 217, 255, 0.45)",  // Secondary Cyan
        "rgba(157, 255, 0, 0.25)"   // Accent Lime (subtle transparency)
    ];
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2.5 + 0.8;
            this.speedX = Math.random() * 0.4 - 0.2;
            this.speedY = Math.random() * 0.4 - 0.2;
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            // Loop boundaries
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;
        }
        
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.closePath();
            ctx.fill();
        }
    }
    
    // Instantiate particles based on width
    function initArray() {
        particlesArray = [];
        const numberOfParticles = Math.min(60, Math.floor((canvas.width * canvas.height) / 15000));
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }
    
    initArray();
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw links between nearby particles
        drawLinks();
        
        particlesArray.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        animationId = requestAnimationFrame(animate);
    }
    
    function drawLinks() {
        for (let i = 0; i < particlesArray.length; i++) {
            for (let j = i + 1; j < particlesArray.length; j++) {
                const dx = particlesArray[i].x - particlesArray[j].x;
                const dy = particlesArray[i].y - particlesArray[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 110) {
                    const alpha = (1 - dist / 110) * 0.08;
                    ctx.strokeStyle = `rgba(0, 217, 255, ${alpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                    ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                    ctx.stroke();
                    ctx.closePath();
                }
            }
        }
    }
    
    animate();
    
    // Redraw on window resize
    window.addEventListener("resize", () => {
        initArray();
    });
}

/* ==========================================================================
   3. AOS (Animate On Scroll) Initialization
   ========================================================================== */
function initAOS() {
    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 800,
            easing: "ease-out-cubic",
            once: true,
            offset: 80
        });
    }
}

/* ==========================================================================
   4. GSAP Animations & Counters
   ========================================================================== */
function initGSAPAnimations() {
    if (typeof gsap === "undefined") return;
    
    // GSAP ScrollTrigger registration
    gsap.registerPlugin(ScrollTrigger);
    
    // Numeric Count-Up Animation for Stats Bar
    const stats = document.querySelectorAll(".stat-number");
    stats.forEach(stat => {
        const targetVal = parseInt(stat.getAttribute("data-target"), 10);
        
        gsap.to(stat, {
            scrollTrigger: {
                trigger: stat,
                start: "top 90%",
                toggleActions: "play none none none"
            },
            innerHTML: targetVal,
            duration: 2.2,
            snap: { innerHTML: 1 },
            ease: "power2.out"
        });
    });

    // Timeline Process vertical progress line scroll tracing
    const progressLine = document.getElementById("timelineProgress");
    const timeline = document.querySelector(".process-timeline");
    
    if (progressLine && timeline) {
        gsap.to(progressLine, {
            scrollTrigger: {
                trigger: timeline,
                start: "top 70%",
                end: "bottom 55%",
                scrub: true
            },
            height: "100%",
            ease: "none"
        });
    }
    
    // Micro Interactions: 3D tilting effect on service cards
    const serviceCards = document.querySelectorAll(".service-card");
    serviceCards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (centerY - y) / 14;
            const rotateY = (x - centerX) / 14;
            
            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });
        
        card.addEventListener("mouseleave", () => {
            card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)";
        });
    });
}

/* ==========================================================================
   5. Swiper Slider Testimonials Initializer
   ========================================================================== */
function initSwiper() {
    if (typeof Swiper !== "undefined" && document.querySelector(".testimonials-slider")) {
        new Swiper(".testimonials-slider", {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
                dynamicBullets: false
            },
            breakpoints: {
                768: {
                    slidesPerView: 1,
                    spaceBetween: 30
                }
            }
        });
    }
}

/* ==========================================================================
   6. Portfolio Category Filter Functionality
   ========================================================================== */
function initPortfolioFilter() {
    const tabs = document.querySelectorAll(".filter-tab");
    const cards = document.querySelectorAll(".portfolio-card");
    const grid = document.getElementById("portfolioGrid");
    
    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            // Manage Active States
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            
            const filterValue = tab.getAttribute("data-filter");
            
            // GSAP Grid Layout transition
            gsap.to(grid, {
                opacity: 0,
                duration: 0.2,
                onComplete: () => {
                    cards.forEach(card => {
                        const category = card.getAttribute("data-category");
                        if (filterValue === "all" || category === filterValue) {
                            card.classList.remove("hide");
                        } else {
                            card.classList.add("hide");
                        }
                    });
                    
                    // Fade grid back in
                    gsap.to(grid, {
                        opacity: 1,
                        duration: 0.3
                    });
                    
                    // Refresh AOS trigger positions after items hide/show
                    if (typeof AOS !== "undefined") {
                        AOS.refresh();
                    }
                }
            });
        });
    });
}

/* ==========================================================================
   7. Accordion FAQ Section Toggle
   ========================================================================== */
function initAccordionFAQ() {
    const faqQuestions = document.querySelectorAll(".faq-question");
    
    faqQuestions.forEach(question => {
        question.addEventListener("click", () => {
            const currentItem = question.parentElement;
            const isOpen = currentItem.classList.contains("active");
            
            // Close all items first
            document.querySelectorAll(".faq-item").forEach(item => {
                item.classList.remove("active");
                const answer = item.querySelector(".faq-answer");
                if (answer) {
                    answer.style.maxHeight = null;
                }
            });
            
            // If it wasn't open, open it
            if (!isOpen) {
                currentItem.classList.add("active");
                const answer = currentItem.querySelector(".faq-answer");
                if (answer) {
                    // Calculate height for CSS transition slide
                    answer.style.maxHeight = answer.scrollHeight + 20 + "px";
                }
            }
        });
    });
}

/* ==========================================================================
   8. Contact Form Handling & EmailJS API
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const feedback = document.getElementById("formFeedback");
    const submitBtn = document.getElementById("submitBtn");
    const btnText = submitBtn ? submitBtn.querySelector(".btn-text") : null;
    const btnLoader = submitBtn ? submitBtn.querySelector(".btn-loader") : null;

    // Load EmailJS SDK if a key is provided
    if (EMAILJS_CONFIG.PUBLIC_KEY) {
        if (typeof emailjs !== "undefined") {
            emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
        }
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Hide previous feedback
        feedback.style.display = "none";
        feedback.className = "form-feedback";
        
        // Toggle Loaders
        submitBtn.disabled = true;
        btnText.classList.add("hidden");
        btnLoader.classList.remove("hidden");
        
        // Extract parameters
        const templateParams = {
            userName: document.getElementById("userName").value.trim(),
            userEmail: document.getElementById("userEmail").value.trim(),
            userPhone: document.getElementById("userPhone").value.trim(),
            companyName: document.getElementById("companyName").value.trim() || "N/A",
            serviceInterest: document.getElementById("serviceInterest").value,
            userMessage: document.getElementById("userMessage").value.trim()
        };

        // If EmailJS has credentials configured, make direct API call
        if (EMAILJS_CONFIG.PUBLIC_KEY && EMAILJS_CONFIG.SERVICE_ID && EMAILJS_CONFIG.TEMPLATE_ID) {
            emailjs.send(
                EMAILJS_CONFIG.SERVICE_ID,
                EMAILJS_CONFIG.TEMPLATE_ID,
                templateParams
            )
            .then((response) => {
                console.log("SUCCESS!", response.status, response.text);
                showFormSuccess();
            }, (err) => {
                console.error("EMAILJS FAILURE...", err);
                showFormError("Server error. Please call directly at 9962002214 or email leetechleap@gmail.com.");
            });
        } else {
            // Fallback mock submission:
            // Since this is a static showcase, print to console and show immediate response.
            // In production, user will populate keys. We also provide a mailto connection template fallback to help with manual client triggers.
            setTimeout(() => {
                console.log("Mock Submission Active. Form Details Received:", templateParams);
                
                // Trigger client-side email redirect fallback if they want real local mail submission
                // window.open(`mailto:leetechleap@gmail.com?subject=Consultation%20Inquiry%20from%20${encodeURIComponent(templateParams.userName)}&body=Service:%20${encodeURIComponent(templateParams.serviceInterest)}%0APhone:%20${encodeURIComponent(templateParams.userPhone)}%0ACompany:%20${encodeURIComponent(templateParams.companyName)}%0A%0AMessage:%0A${encodeURIComponent(templateParams.userMessage)}`);
                
                showFormSuccess();
            }, 1200);
        }
    });

    function showFormSuccess() {
        feedback.classList.add("success");
        feedback.innerHTML = '<i class="fas fa-check-circle"></i> Thank you! We will contact you shortly.';
        
        form.reset();
        resetButton();
    }

    function showFormError(errorText) {
        feedback.classList.add("error");
        feedback.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${errorText}`;
        resetButton();
    }

    function resetButton() {
        submitBtn.disabled = false;
        btnText.classList.remove("hidden");
        btnLoader.classList.add("hidden");
    }
}

/* ==========================================================================
   9. Dynamic Pricing Table rendering (from pricing.js)
   ========================================================================== */
function initPricingTables() {
    const pricingGrid = document.getElementById("pricingGridContainer");
    if (!pricingGrid) return;
    
    // Default show 'seo' category on load
    renderCategoryPricing("seo");

    // Connect tab filter buttons
    const tabButtons = document.querySelectorAll(".pricing-tab-btn");
    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            tabButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const category = btn.getAttribute("data-pricing-cat");
            renderCategoryPricing(category);
        });
    });
}

function renderCategoryPricing(category) {
    const pricingGrid = document.getElementById("pricingGridContainer");
    if (!pricingGrid || typeof PRICING_CONFIG === "undefined" || !PRICING_CONFIG[category]) return;

    const plans = PRICING_CONFIG[category];
    pricingGrid.innerHTML = "";

    plans.forEach(plan => {
        const isPopular = plan.popular;
        const popularBadgeHtml = isPopular ? `<span class="pricing-popular-badge">Popular</span>` : "";
        const popularClass = isPopular ? "popular" : "";
        const featuresHtml = plan.features.map(feat => `<li><i class="fas fa-check"></i> ${feat}</li>`).join("");

        // Select CTA button class based on popular state
        const btnClass = isPopular ? "btn-primary" : "btn-secondary";

        const cardHtml = `
            <div class="pricing-card glass-card ${popularClass}" data-aos="fade-up">
                ${popularBadgeHtml}
                <div class="pricing-card-header">
                    <h3>${plan.name}</h3>
                </div>
                <div class="price-container">
                    <span class="price-val">${plan.price}</span>
                    <span class="price-period">${plan.period}</span>
                </div>
                <ul class="pricing-features-list">
                    ${featuresHtml}
                </ul>
                <a href="contact.html" class="btn ${btnClass} btn-block">${plan.cta}</a>
            </div>
        `;
        pricingGrid.innerHTML += cardHtml;
    });
}

function initServicePagePricing() {
    const container = document.getElementById("servicePricingContainer");
    if (!container) return;

    const serviceKey = container.getAttribute("data-service-key");
    if (typeof PRICING_CONFIG === "undefined" || !PRICING_CONFIG[serviceKey]) return;

    const plans = PRICING_CONFIG[serviceKey];
    container.innerHTML = "";

    plans.forEach(plan => {
        const isPopular = plan.popular;
        const popularBadgeHtml = isPopular ? `<span class="pricing-popular-badge">Popular</span>` : "";
        const popularClass = isPopular ? "popular" : "";
        const featuresHtml = plan.features.map(feat => `<li><i class="fas fa-check"></i> ${feat}</li>`).join("");

        const btnClass = isPopular ? "btn-primary" : "btn-secondary";

        const cardHtml = `
            <div class="pricing-card glass-card ${popularClass}" data-aos="fade-up">
                ${popularBadgeHtml}
                <div class="pricing-card-header">
                    <h3>${plan.name}</h3>
                </div>
                <div class="price-container">
                    <span class="price-val">${plan.price}</span>
                    <span class="price-period">${plan.period}</span>
                </div>
                <ul class="pricing-features-list">
                    ${featuresHtml}
                </ul>
                <a href="contact.html" class="btn ${btnClass} btn-block">${plan.cta}</a>
            </div>
        `;
        container.innerHTML += cardHtml;
    });
}
