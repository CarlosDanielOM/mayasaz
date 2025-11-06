// Animation functionality for MayasAZ Landing Page
// Handles intersection observers, animations, and lazy loading

/**
 * Initialize animations
 */
function initAnimations() {
    // Enhanced Intersection Observer for animations with better performance
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                requestAnimationFrame(() => {
                    // Handle new reveal animations
                    if (entry.target.classList.contains('reveal')) {
                        entry.target.classList.add('show');
                    } else {
                        // Handle legacy animations
                        entry.target.classList.add('animate-fade-in-up');
                    }
                });
            }
        });
    }, observerOptions);
    
    // Observe elements for animation with staggered delays
    const animateElements = document.querySelectorAll('.service-card, .gallery-item, .team-member, .reveal');
    animateElements.forEach((el, index) => {
        // Add stagger delay classes
        if (index < 6) {
            el.classList.add(`animate-stagger-${index + 1}`);
        }
        observer.observe(el);
    });
    
    // Enhanced reveal animations for sections
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                requestAnimationFrame(() => {
                    const reveals = entry.target.querySelectorAll('.reveal');
                    reveals.forEach((reveal, index) => {
                        setTimeout(() => {
                            reveal.classList.add('show');
                        }, index * 100);
                    });
                });
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });
    
    sections.forEach(section => sectionObserver.observe(section));
    
    // Service card hover effects
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Team member card interactions
    const teamMembers = document.querySelectorAll('.team-member');
    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', function() {
            const img = this.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1.1)';
            }
        });
        
        member.addEventListener('mouseleave', function() {
            const img = this.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1)';
            }
        });
    });
    
    // Lazy loading for images (if implemented)
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    }
}

/**
 * Counter animation for statistics
 * @param {HTMLElement} element - Element to animate
 * @param {number} target - Target number
 * @param {number} duration - Animation duration in ms
 */
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

