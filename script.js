// ==========================================
// MOBILE NAVIGATION
// ==========================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Animate hamburger
        const spans = hamburger.querySelectorAll('span');
        if (hamburger.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// ==========================================
// SCROLL ANIMATIONS
// ==========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards and sections
document.querySelectorAll('.migration-card, .benefit-item, .metric-card, .ego-card, .audit-row').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ==========================================
// TESTIMONIALS SLIDER
// ==========================================
const testimonialCards = document.querySelectorAll('.testimonial-card');
const leftArrow = document.querySelector('.slider-arrow.left');
const rightArrow = document.querySelector('.slider-arrow.right');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonialCards.forEach((card, i) => {
        if (i === index) {
            card.classList.add('active');
            card.style.display = 'block';
        } else {
            card.classList.remove('active');
            card.style.display = 'none';
        }
    });
}

if (leftArrow) {
    leftArrow.addEventListener('click', () => {
        currentTestimonial = currentTestimonial === 0 ? testimonialCards.length - 1 : currentTestimonial - 1;
        showTestimonial(currentTestimonial);
    });
}

if (rightArrow) {
    rightArrow.addEventListener('click', () => {
        currentTestimonial = currentTestimonial === testimonialCards.length - 1 ? 0 : currentTestimonial + 1;
        showTestimonial(currentTestimonial);
    });
}

// Auto-advance testimonials
if (testimonialCards.length > 0) {
    setInterval(() => {
        currentTestimonial = currentTestimonial === testimonialCards.length - 1 ? 0 : currentTestimonial + 1;
        showTestimonial(currentTestimonial);
    }, 5000);
}

// ==========================================
// PERFORMANCE AUDIT BARS ANIMATION
// ==========================================
const auditBars = document.querySelectorAll('.bar');

const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            const width = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
        }
    });
}, { threshold: 0.5 });

auditBars.forEach(bar => {
    barObserver.observe(bar);
});

// ==========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ==========================================
// HEADER SCROLL EFFECT
// ==========================================
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
    }
    
    lastScroll = currentScroll;
});

// ==========================================
// FORM VALIDATION & SUBMISSION
// ==========================================
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    const formInputs = contactForm.querySelectorAll('input, textarea');
    const submitButton = contactForm.querySelector('.btn-primary');
    
    // Add real-time validation
    formInputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateField(input);
        });
        
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) {
                validateField(input);
            }
        });
    });
    
    // Form submission
    if (submitButton) {
        submitButton.addEventListener('click', (e) => {
            e.preventDefault();
            
            let isValid = true;
            formInputs.forEach(input => {
                if (!validateField(input)) {
                    isValid = false;
                }
            });
            
            if (isValid) {
                // Simulate form submission
                submitButton.textContent = 'Sending...';
                submitButton.disabled = true;
                
                setTimeout(() => {
                    submitButton.innerHTML = `
                        Message Sent!
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M5 10L8 13L15 6" stroke="white" stroke-width="2"/>
                        </svg>
                    `;
                    
                    // Reset form
                    setTimeout(() => {
                        formInputs.forEach(input => input.value = '');
                        submitButton.innerHTML = `
                            Send Message
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M7.5 15L12.5 10L7.5 5" stroke="white" stroke-width="2"/>
                            </svg>
                        `;
                        submitButton.disabled = false;
                    }, 2000);
                }, 1500);
            }
        });
    }
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    
    // Remove previous error
    field.classList.remove('error');
    const existingError = field.parentElement.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Check if empty
    if (value === '') {
        isValid = false;
        showError(field, 'This field is required');
    }
    
    // Email validation
    if (field.type === 'email' && value !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            showError(field, 'Please enter a valid email address');
        }
    }
    
    return isValid;
}

function showError(field, message) {
    field.classList.add('error');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = '#EF4444';
    errorDiv.style.fontSize = '13px';
    errorDiv.style.marginTop = '4px';
    errorDiv.textContent = message;
    field.parentElement.appendChild(errorDiv);
}

// ==========================================
// COUNTER ANIMATION FOR METRICS
// ==========================================
const metricNumbers = document.querySelectorAll('.metric-card h3');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            animateCounter(entry.target);
        }
    });
}, { threshold: 0.5 });

metricNumbers.forEach(number => {
    counterObserver.observe(number);
});

function animateCounter(element) {
    const text = element.textContent;
    const hasPercent = text.includes('%');
    const hasSlash = text.includes('/');
    
    if (hasPercent) {
        // Animate percentage
        const target = parseFloat(text);
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = text;
                clearInterval(timer);
            } else {
                element.textContent = current.toFixed(2) + '%';
            }
        }, 30);
    } else if (text.includes('Min')) {
        // Animate minutes
        const target = parseInt(text);
        let current = 0;
        const timer = setInterval(() => {
            current++;
            if (current >= target) {
                element.textContent = text;
                clearInterval(timer);
            } else {
                element.textContent = current + ' Min';
            }
        }, 100);
    }
}

// ==========================================
// CIRCLE ANIMATION ROTATION
// ==========================================
const outerCircle = document.querySelector('.outer-circle');

if (outerCircle) {
    let rotation = 0;
    setInterval(() => {
        rotation += 0.1;
        outerCircle.style.transform = `rotate(${rotation}deg)`;
    }, 50);
}

// ==========================================
// LAZY LOADING FOR IMAGES
// ==========================================
const images = document.querySelectorAll('img[data-src]');

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
        }
    });
});

images.forEach(img => imageObserver.observe(img));

// ==========================================
// PARALLAX EFFECT FOR HERO SECTION
// ==========================================
const heroVisual = document.querySelector('.hero-visual');

if (heroVisual) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;
        heroVisual.style.transform = `translateY(${rate}px)`;
    });
}

// ==========================================
// INITIALIZE ON PAGE LOAD
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // Add loaded class to body for CSS transitions
    document.body.classList.add('loaded');
    
    // Initialize first testimonial
    if (testimonialCards.length > 0) {
        showTestimonial(0);
    }
    
    console.log('Corefinity website loaded successfully! 🚀');
});

// ==========================================
// PERFORMANCE OPTIMIZATION
// ==========================================
// Debounce function for scroll events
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

// Apply debounce to scroll handler
const debouncedScroll = debounce(() => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
    }
}, 10);

window.addEventListener('scroll', debouncedScroll);