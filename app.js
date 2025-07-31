// SRCC Website JavaScript - Fixed Version
class SRCCWebsite {
    constructor() {
        this.currentPage = 'home';
        this.isLoading = true;
        this.mousePosition = { x: 0, y: 0 };
        this.cursorTrail = [];
        this.canvas = null;
        this.ctx = null;
        
        this.init();
    }

    init() {
        // Immediately hide loading screen and show content
        setTimeout(() => {
            this.hideLoadingScreen();
            this.onDOMReady();
        }, 1500);

        this.setupEventListeners();
        this.initializeCursorTrail();
        this.setupScrollAnimations();
    }

    onDOMReady() {
        this.startHeroAnimations();
        this.animateCounters();
        this.setupIntersectionObserver();
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
            this.isLoading = false;
            
            // Ensure the loading screen is completely removed
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    }

    setupEventListeners() {
        // Navigation
        document.addEventListener('click', (e) => {
            if (e.target.matches('.nav-link') || e.target.closest('.nav-link')) {
                e.preventDefault();
                const link = e.target.matches('.nav-link') ? e.target : e.target.closest('.nav-link');
                const page = link.getAttribute('data-page');
                if (page) {
                    this.navigateToPage(page);
                }
            }
        });

        // Mobile menu toggle
        document.addEventListener('click', (e) => {
            if (e.target.matches('#nav-toggle') || e.target.closest('#nav-toggle')) {
                this.toggleMobileMenu();
            }
        });

        // Mouse movement tracking
        document.addEventListener('mousemove', (e) => {
            this.mousePosition.x = e.clientX;
            this.mousePosition.y = e.clientY;
            this.updateCursorTrail();
            this.updateCustomCursor(e);
        });

        // Scroll events
        window.addEventListener('scroll', () => {
            this.handleScroll();
        });

        // Form submission
        document.addEventListener('submit', (e) => {
            if (e.target.id === 'contact-form') {
                this.handleFormSubmission(e);
            }
        });

        // Floating button
        document.addEventListener('click', (e) => {
            if (e.target.matches('#floating-btn') || e.target.closest('#floating-btn')) {
                this.showHelpModal();
            }
        });

        // Button interactions
        document.addEventListener('click', (e) => {
            if (e.target.matches('.explore-btn') || e.target.closest('.explore-btn')) {
                this.navigateToPage('about');
            }
            if (e.target.matches('.admission-btn') || e.target.closest('.admission-btn')) {
                this.navigateToPage('contact');
            }
        });

        // Add mouse gesture highlights
        this.setupMouseGestureHighlights();
    }

    // Hero Section Animations
    startHeroAnimations() {
        this.typeWriterEffect();
        this.animateFloatingElements();
        this.animateHeroElements();
    }

    typeWriterEffect() {
        const textElement = document.querySelector('.typing-text');
        if (!textElement) return;

        const texts = [
            'SHRI RAM COLLEGE OF COMMERCE',
            'NAAC A++ ACCREDITED',
            'NIRF RANKING #11',
            'INDIA TODAY #1 COMMERCE'
        ];
        
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        const typeText = () => {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                textElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                textElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && charIndex === currentText.length) {
                typeSpeed = 2000; // Pause at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typeSpeed = 500; // Pause before next text
            }

            setTimeout(typeText, typeSpeed);
        };

        typeText();
    }

    animateFloatingElements() {
        const floatingElements = document.querySelectorAll('.floating-icon');
        floatingElements.forEach((element, index) => {
            const icons = ['fas fa-graduation-cap', 'fas fa-book', 'fas fa-trophy', 'fas fa-star'];
            const icon = icons[index] || 'fas fa-star';
            element.innerHTML = `<i class="${icon}"></i>`;
            
            // Add random movement
            this.addFloatingAnimation(element, index);
        });
    }

    addFloatingAnimation(element, index) {
        const baseDelay = index * 1000;
        
        const animate = () => {
            const randomX = (Math.random() - 0.5) * 50;
            const randomY = (Math.random() - 0.5) * 50;
            const randomRotation = Math.random() * 360;
            
            element.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${randomRotation}deg)`;
            element.style.transition = 'transform 3s ease-in-out';
            
            setTimeout(animate, 4000 + Math.random() * 2000);
        };
        
        setTimeout(animate, baseDelay);
    }

    animateHeroElements() {
        const heroElements = document.querySelectorAll('.fade-in-up');
        heroElements.forEach((element, index) => {
            const delay = element.getAttribute('data-delay') || index * 200;
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
                element.style.transition = 'all 0.8s ease';
            }, parseInt(delay));
        });
    }

    // Counter Animations
    animateCounters() {
        const counters = document.querySelectorAll('.stat-number[data-target]');
        const observerCallback = (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                    this.animateCounter(entry.target);
                    entry.target.classList.add('animated');
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, {
            threshold: 0.5
        });

        counters.forEach(counter => observer.observe(counter));
    }

    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000;
        const startTime = performance.now();

        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.floor(target * progress);
            
            element.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
                element.classList.add('counter-animate');
            }
        };

        requestAnimationFrame(updateCounter);
    }

    // Cursor Trail Effect
    initializeCursorTrail() {
        this.canvas = document.getElementById('cursor-trail');
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;

        // Resize canvas on window resize
        window.addEventListener('resize', () => {
            if (this.canvas) {
                this.canvas.width = window.innerWidth;
                this.canvas.height = window.innerHeight;
            }
        });

        this.drawCursorTrail();
    }

    updateCursorTrail() {
        if (!this.canvas) return;

        this.cursorTrail.push({
            x: this.mousePosition.x,
            y: this.mousePosition.y,
            time: Date.now()
        });

        // Remove old trail points
        const currentTime = Date.now();
        this.cursorTrail = this.cursorTrail.filter(point => 
            currentTime - point.time < 800
        );
    }

    drawCursorTrail() {
        if (!this.ctx || !this.canvas) {
            requestAnimationFrame(() => this.drawCursorTrail());
            return;
        }

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        if (this.cursorTrail.length < 2) {
            requestAnimationFrame(() => this.drawCursorTrail());
            return;
        }

        const currentTime = Date.now();
        
        this.cursorTrail.forEach((point, index) => {
            const age = currentTime - point.time;
            const opacity = Math.max(0, 1 - age / 800);
            const size = Math.max(0, 3 * opacity);

            this.ctx.beginPath();
            this.ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 215, 0, ${opacity * 0.6})`;
            this.ctx.fill();
        });

        requestAnimationFrame(() => this.drawCursorTrail());
    }

    // Mouse Gesture Detection
    updateCustomCursor(e) {
        // Simple cursor effect
        document.body.style.setProperty('--mouse-x', e.clientX + 'px');
        document.body.style.setProperty('--mouse-y', e.clientY + 'px');
    }

    setupMouseGestureHighlights() {
        const interactiveElements = document.querySelectorAll(
            '.btn, .card, .nav-link, .contact-card, .faculty-card, .alumni-card, .course-card, .society-card, .facility-card, .news-card, .hover-lift'
        );

        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                element.style.transform = 'translateY(-5px) scale(1.02)';
                element.style.transition = 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                element.style.boxShadow = '0 15px 40px rgba(0, 51, 102, 0.3)';
            });

            element.addEventListener('mouseleave', () => {
                element.style.transform = '';
                element.style.boxShadow = '';
            });
        });
    }

    // Page Navigation
    navigateToPage(pageId) {
        if (pageId === this.currentPage) return;

        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        const activeLink = document.querySelector(`[data-page="${pageId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }

        // Update pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
            
            // Trigger animations for new page
            this.triggerPageAnimations(pageId);
        }

        this.currentPage = pageId;
        
        // Close mobile menu if open
        const navMenu = document.getElementById('nav-menu');
        const navToggle = document.getElementById('nav-toggle');
        if (navMenu && navToggle) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    triggerPageAnimations(pageId) {
        setTimeout(() => {
            const pageElement = document.getElementById(pageId);
            if (!pageElement) return;

            // Animate counters if present
            const counters = pageElement.querySelectorAll('.stat-number[data-target]');
            counters.forEach(counter => {
                if (!counter.classList.contains('animated')) {
                    this.animateCounter(counter);
                    counter.classList.add('animated');
                }
            });

            // Animate cards with stagger effect
            const cards = pageElement.querySelectorAll('.card, .faculty-card, .alumni-card, .course-card, .society-card, .facility-card, .news-card');
            cards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    card.style.transition = 'all 0.6s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 100);
            });
        }, 200);
    }

    // Mobile Menu
    toggleMobileMenu() {
        const navMenu = document.getElementById('nav-menu');
        const navToggle = document.getElementById('nav-toggle');
        
        if (navMenu && navToggle) {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        }
    }

    // Scroll Handling
    handleScroll() {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        // Parallax effect for hero background
        if (this.currentPage === 'home') {
            const heroBackground = document.querySelector('.hero-background');
            if (heroBackground) {
                const scrolled = window.pageYOffset;
                heroBackground.style.transform = `translateY(${scrolled * 0.3}px)`;
            }
        }
    }

    // Intersection Observer for Scroll Animations
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    
                    // Special animations for different elements
                    if (entry.target.classList.contains('achievement-item')) {
                        this.animateAchievement(entry.target);
                    }
                    
                    if (entry.target.classList.contains('news-card')) {
                        this.animateNewsCard(entry.target);
                    }
                }
            });
        }, observerOptions);

        // Observe elements that should animate on scroll
        const animatedElements = document.querySelectorAll(
            '.fade-in-up, .slide-in-left, .slide-in-right, .achievement-item, .news-card, .card'
        );
        
        animatedElements.forEach(el => observer.observe(el));
    }

    animateAchievement(element) {
        const icon = element.querySelector('.achievement-icon');
        if (icon) {
            setTimeout(() => {
                icon.style.transform = 'rotateY(360deg)';
                icon.style.transition = 'transform 0.8s ease';
            }, 300);
        }
    }

    animateNewsCard(element) {
        element.style.transform = 'scale(0.95)';
        element.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        setTimeout(() => {
            element.style.transform = 'scale(1)';
        }, 100);
    }

    // Form Handling
    handleFormSubmission(e) {
        e.preventDefault();
        
        const form = e.target;
        
        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        // Simulate form submission
        setTimeout(() => {
            this.showSuccessMessage();
            form.reset();
            
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }

    showSuccessMessage() {
        const message = document.createElement('div');
        message.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #28a745, #20c997);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(40, 167, 69, 0.3);
            z-index: 10000;
            animation: slideInRight 0.5s ease;
        `;
        message.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span style="margin-left: 0.5rem;">Message sent successfully!</span>
        `;

        document.body.appendChild(message);

        setTimeout(() => {
            message.style.animation = 'slideInRight 0.5s ease reverse';
            setTimeout(() => message.remove(), 500);
        }, 3000);
    }

    // Help Modal
    showHelpModal() {
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 51, 102, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            backdrop-filter: blur(10px);
        `;

        modal.innerHTML = `
            <div style="
                background: white;
                border-radius: 20px;
                padding: 3rem;
                max-width: 500px;
                text-align: center;
                box-shadow: 0 20px 60px rgba(0, 51, 102, 0.3);
                animation: modalSlideIn 0.5s ease;
            ">
                <div style="
                    width: 80px;
                    height: 80px;
                    background: linear-gradient(135deg, #FFD700, #DAA520);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 2rem auto;
                ">
                    <i class="fas fa-question-circle" style="font-size: 2rem; color: #003366;"></i>
                </div>
                <h3 style="color: #003366; margin-bottom: 1rem; font-size: 1.5rem;">Need Help?</h3>
                <p style="color: #1E3A8A; margin-bottom: 2rem; line-height: 1.6;">
                    Welcome to SRCC's website! Navigate through different sections using the menu, 
                    hover over elements to see interactive effects, and contact us for admissions.
                </p>
                <div style="display: flex; gap: 1rem; justify-content: center;">
                    <button onclick="window.srccWebsite.navigateToPage('contact'); this.closest('[style*=\"position: fixed\"]').remove();" 
                            style="
                                background: linear-gradient(135deg, #FFD700, #DAA520);
                                color: #003366;
                                border: none;
                                padding: 0.8rem 1.5rem;
                                border-radius: 25px;
                                font-weight: 600;
                                cursor: pointer;
                                transition: all 0.3s ease;
                            ">
                        Contact Us
                    </button>
                    <button onclick="this.closest('[style*=\"position: fixed\"]').remove();" 
                            style="
                                background: transparent;
                                color: #003366;
                                border: 2px solid #003366;
                                padding: 0.8rem 1.5rem;
                                border-radius: 25px;
                                font-weight: 600;
                                cursor: pointer;
                                transition: all 0.3s ease;
                            ">
                        Close
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Close on backdrop click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }
}

// Initialize the website
let websiteInstance = null;

// Ensure single initialization
function initializeWebsite() {
    if (!websiteInstance) {
        websiteInstance = new SRCCWebsite();
        window.srccWebsite = websiteInstance;
    }
}

// Initialize immediately or when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeWebsite);
} else {
    initializeWebsite();
}

// Fallback initialization
window.addEventListener('load', () => {
    if (!websiteInstance) {
        initializeWebsite();
    }
});

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any open modals
        const modals = document.querySelectorAll('[style*="position: fixed"][style*="z-index: 10000"]');
        modals.forEach(modal => modal.remove());
        
        // Close mobile menu
        const navMenu = document.getElementById('nav-menu');
        const navToggle = document.getElementById('nav-toggle');
        if (navMenu && navToggle) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    }
    
    // Navigation shortcuts
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case '1':
                e.preventDefault();
                websiteInstance?.navigateToPage('home');
                break;
            case '2':
                e.preventDefault();
                websiteInstance?.navigateToPage('about');
                break;
            case '3':
                e.preventDefault();
                websiteInstance?.navigateToPage('faculty');
                break;
            case '4':
                e.preventDefault();
                websiteInstance?.navigateToPage('alumni');
                break;
            case '5':
                e.preventDefault();
                websiteInstance?.navigateToPage('courses');
                break;
            case '6':
                e.preventDefault();
                websiteInstance?.navigateToPage('student-life');
                break;
            case '7':
                e.preventDefault();
                websiteInstance?.navigateToPage('contact');
                break;
        }
    }
});

// Utility functions
const Utils = {
    scrollToElement: (selector) => {
        const element = document.querySelector(selector);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    },

    copyToClipboard: (text) => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => {
                console.log('Copied to clipboard:', text);
            });
        }
    },

    animateNumber: (element, start, end, duration = 2000) => {
        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const currentNumber = Math.floor(start + (end - start) * progress);
            element.textContent = currentNumber;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    }
};

window.SRCCUtils = Utils;