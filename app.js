// app.js

// Wait for DOM
document.addEventListener('DOMContentLoaded', function () {
    // Loader Animation
    const loader = document.querySelector('.loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 1600);
    }

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Hamburger menu
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Tabbed content (About, Research, etc.)
    document.querySelectorAll('.tab-navigation').forEach(nav => {
        nav.addEventListener('click', function (e) {
            if (e.target.classList.contains('tab-btn')) {
                // Remove active class from all tabs and panels
                nav.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
                document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));
                // Activate clicked tab and corresponding panel
                e.target.classList.add('active');
                document.getElementById(e.target.dataset.target).classList.add('active');
            }
        });
    });

    // Floating Effects for Hero Shapes
    document.querySelectorAll('.shape').forEach(shape => {
        shape.addEventListener('mouseover', () => {
            shape.style.opacity = '0.3';
            shape.style.transform += ' scale(1.15)';
        });
        shape.addEventListener('mouseout', () => {
            shape.style.opacity = '0.1';
            shape.style.transform = shape.style.transform.replace(' scale(1.15)', '');
        });
    });

    // Stat Count-Up Animation
    function animateCountUp(element, target, duration) {
        let current = 0;
        let start = null;
        function step(timestamp) {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            current = Math.floor(progress * target);
            element.textContent = current + "+";
            if (progress < 1) requestAnimationFrame(step);
            else element.textContent = target + "+"; // Ensure final value
        }
        requestAnimationFrame(step);
    }
    document.querySelectorAll('.stat-number').forEach(stat => {
        let num = parseInt(stat.textContent);
        stat.textContent = '0+';
        animateCountUp(stat, num, 1500);
    });

    // Project Card Hover Animation
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            card.style.boxShadow = '0 8px 24px rgba(126,197,246,0.18)';
            card.style.transform = 'translateY(-6px) scale(1.035)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.boxShadow = '';
            card.style.transform = '';
        });
    });

    // Display timeline with animated entries
    document.querySelectorAll('.timeline-item').forEach((item, i) => {
        setTimeout(() => {
            item.style.opacity = 1;
            item.style.transform = 'translateY(0)';
        }, 400 + i * 350);
    });

    // Animated testimonial cards
    document.querySelectorAll('.testimonial-card').forEach((card, i) => {
        card.style.opacity = 0;
        setTimeout(() => {
            card.style.transition = 'opacity 0.7s, transform 0.5s';
            card.style.opacity = 1;
            card.style.transform = 'translateY(0)';
        }, 1200 + i * 500);
    });

    // Floating central visual
    const centralNode = document.querySelector('.central-node');
    if (centralNode) {
        let floating = true, direction = 1;
        setInterval(() => {
            direction = -direction;
            centralNode.style.transform = `translate(-50%, -50%) scale(${direction === 1 ? 1.07 : 1})`;
        }, 1700);
    }

    // Interactive search
    const searchInput = document.getElementById('site-search');
    if (searchInput) {
        searchInput.addEventListener('focus', () => {
            searchInput.style.boxShadow = '0 4px 12px rgba(11,43,83,0.2)';
        });
        searchInput.addEventListener('blur', () => {
            searchInput.style.boxShadow = '';
        });
        searchInput.addEventListener('input', e => {
            const val = e.target.value.toLowerCase();
            document.querySelectorAll('.project-card').forEach(card => {
                const text = card.textContent.toLowerCase();
                card.style.display = text.includes(val) ? 'block' : 'none';
            });
        });
    }

    // Hero text reveal animation
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.style.opacity = 0;
        heroTitle.style.transform = 'translateY(-30px)';
        setTimeout(() => {
            heroTitle.style.transition = 'opacity 1.2s, transform 0.8s';
            heroTitle.style.opacity = 1;
            heroTitle.style.transform = 'translateY(0)';
        }, 200);
    }

    // Podcast and Achievements hover pop
    document.querySelectorAll('.highlight-item, .achievement-item').forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.background = 'linear-gradient(135deg, #7ec5f6 0%, #a5d8ff 100%)';
            item.style.transform = 'scale(1.04)';
            item.style.boxShadow = '0 8px 36px rgba(1,27,77,0.12)';
        });
        item.addEventListener('mouseleave', () => {
            item.style.background = '';
            item.style.transform = '';
            item.style.boxShadow = '';
        });
    });

    // Social campaign metric animation
    document.querySelectorAll('.campaign-metrics').forEach(elem => {
        elem.style.transition = 'color 0.2s';
        elem.addEventListener('mouseenter', () => {
            elem.style.color = '#0a2f5f';
        });
        elem.addEventListener('mouseleave', () => {
            elem.style.color = 'var(--text-secondary)';
        });
    });

    // Analytics block slide-in
    document.querySelectorAll('.analytics-block').forEach((block, i) => {
        block.style.opacity = '0';
        block.style.transform = 'translateY(40px)';
        setTimeout(() => {
            block.style.transition = 'opacity 1s, transform 1s';
            block.style.opacity = '1';
            block.style.transform = 'translateY(0)';
        }, 500 + i * 320);
    });

    // // Section header floating badge
    // document.querySelectorAll('.section-badge').forEach(badge => {
    //     let degree = 0;
    //     setInterval(() => {
    //         degree = (degree + 5) % 360;
    //         badge.style.transform = `rotate(${degree}deg) scale(1.06)`;
    //     }, 240);
    // });

    // Add scroll indicator bounce effect (if present)
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        setInterval(() => {
            scrollIndicator.style.transform = 'translateX(-50%) translateY(-12px)';
            setTimeout(() => {
                scrollIndicator.style.transform = 'translateX(-50%) translateY(0)';
            }, 530);
        }, 1200);
    }

    // Tooltip for feature icons
    document.querySelectorAll('.feature-icon, .initiative-icon').forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            const tooltip = document.createElement('span');
            tooltip.className = 'tooltip';
            tooltip.textContent = icon.getAttribute('data-tooltip') || 'Explore feature!';
            tooltip.style.position = 'absolute';
            tooltip.style.top = '100%';
            tooltip.style.left = '50%';
            tooltip.style.transform = 'translateX(-50%)';
            tooltip.style.background = '#7ec5f6';
            tooltip.style.color = '#011b4d';
            tooltip.style.padding = '0.25rem 0.75rem';
            tooltip.style.borderRadius = '8px';
            tooltip.style.fontSize = '0.9rem';
            tooltip.style.boxShadow = '0 3px 12px rgba(1,27,77,0.15)';
            icon.appendChild(tooltip);
        });
        icon.addEventListener('mouseleave', () => {
            if (icon.lastChild && icon.lastChild.classList.contains('tooltip')) {
                icon.removeChild(icon.lastChild);
            }
        });
    });

    // Podcast player mock animation
    document.querySelectorAll('.podcast-player').forEach(player => {
        const progress = player.querySelector('.progress-bar');
        if (progress) {
            let percent = 0;
            setInterval(() => {
                percent = (percent + 5) % 100;
                progress.style.width = percent + '%';
            }, 180);
        }
    });

    // Animate background gradient transitions for hero visual
    const heroBg = document.querySelector('.hero-background');
    if (heroBg) {
        let step = 0;
        setInterval(() => {
            step = (step + 15) % 360;
            heroBg.style.background = `linear-gradient(${step}deg, #7ec5f6 0%, #011b4d 100%)`;
        }, 400);
    }

    // Custom debounce for resize refreshes of grids
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            document.body.style.background = (window.innerWidth < 600)
                ? 'var(--background-secondary)'
                : 'var(--background-light)';
        }, 210);
    });

    // Keyboard accessibility for navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('keydown', e => {
            if (e.key === 'Enter') {
                link.click();
            }
        });
    });
});
