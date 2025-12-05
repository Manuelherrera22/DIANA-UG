// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Gallery Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        galleryItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
                item.style.animation = 'fadeIn 0.5s ease';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Gallery Modal
const modal = document.getElementById('gallery-modal');
const modalImg = document.getElementById('modal-image');
const modalClose = document.querySelector('.modal-close');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        modalImg.src = img.src;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Designer Tabs
const designerTabs = document.querySelectorAll('.designer-tab');
const handsPreview = document.getElementById('hands-preview');
const feetPreview = document.getElementById('feet-preview');

designerTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const tabType = tab.getAttribute('data-tab');
        
        // Update tabs
        designerTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Update previews
        if (tabType === 'hands') {
            handsPreview.classList.add('active');
            feetPreview.classList.remove('active');
            updateNailColor(currentDesign.color, 'hands');
        } else {
            feetPreview.classList.add('active');
            handsPreview.classList.remove('active');
            updateNailColor(currentDesign.color, 'feet');
        }
    });
});

// Nail Designer
const baseColorInput = document.getElementById('base-color');
const effectSelect = document.getElementById('effect-select');
const patternButtons = document.querySelectorAll('.pattern-btn');
const nails = document.querySelectorAll('.nail .nail-content');
const toeNails = document.querySelectorAll('.toe-nail .nail-content');
const saveDesignBtn = document.getElementById('save-design');
const resetDesignBtn = document.getElementById('reset-design');

let currentDesign = {
    color: '#ff6b9d',
    effect: 'none',
    pattern: null,
    type: 'hands'
};

// Color presets
document.querySelectorAll('.color-preset').forEach(preset => {
    preset.addEventListener('click', () => {
        const color = preset.getAttribute('data-color');
        baseColorInput.value = color;
        const activeType = handsPreview.classList.contains('active') ? 'hands' : 'feet';
        updateNailColor(color, activeType);
        currentDesign.color = color;
    });
});

// Base color change
baseColorInput.addEventListener('input', (e) => {
    const activeType = handsPreview.classList.contains('active') ? 'hands' : 'feet';
    updateNailColor(e.target.value, activeType);
    currentDesign.color = e.target.value;
});

function updateNailColor(color, type = 'hands') {
    const targetNails = type === 'hands' ? nails : toeNails;
    
    targetNails.forEach(nail => {
        nail.style.background = color;
        // Remove previous effects
        nail.className = 'nail-content';
    });
    applyEffect(currentDesign.effect, type);
    currentDesign.type = type;
}

// Effect selection
effectSelect.addEventListener('change', (e) => {
    currentDesign.effect = e.target.value;
    const activeType = handsPreview.classList.contains('active') ? 'hands' : 'feet';
    applyEffect(e.target.value, activeType);
});

function applyEffect(effect, type = 'hands') {
    const targetNails = type === 'hands' ? nails : toeNails;
    
    targetNails.forEach(nail => {
        // Remove all effect classes
        nail.classList.remove('glitter', 'gradient', 'marble', 'dots');
        
        switch(effect) {
            case 'glitter':
                nail.classList.add('glitter');
                nail.style.backgroundImage = `
                    radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.8) 2px, transparent 2px),
                    radial-gradient(circle at 60% 70%, rgba(255, 255, 255, 0.8) 1px, transparent 1px),
                    radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.8) 1.5px, transparent 1.5px),
                    linear-gradient(${currentDesign.color}, ${currentDesign.color})
                `;
                break;
            case 'gradient':
                nail.classList.add('gradient');
                const gradientColor = lightenColor(currentDesign.color, 30);
                nail.style.background = `linear-gradient(135deg, ${currentDesign.color} 0%, ${gradientColor} 100%)`;
                break;
            case 'marble':
                nail.classList.add('marble');
                nail.style.backgroundImage = `
                    linear-gradient(45deg, ${currentDesign.color} 25%, transparent 25%),
                    linear-gradient(-45deg, ${currentDesign.color} 25%, transparent 25%),
                    linear-gradient(45deg, transparent 75%, ${currentDesign.color} 75%),
                    linear-gradient(-45deg, transparent 75%, ${currentDesign.color} 75%),
                    linear-gradient(${currentDesign.color}, ${currentDesign.color})
                `;
                nail.style.backgroundSize = '20px 20px';
                break;
            case 'dots':
                nail.classList.add('dots');
                nail.style.backgroundImage = `
                    radial-gradient(circle, ${lightenColor(currentDesign.color, 20)} 3px, transparent 3px)
                `;
                nail.style.backgroundSize = '15px 15px';
                break;
            default:
                nail.style.background = currentDesign.color;
                nail.style.backgroundImage = 'none';
        }
    });
}

function lightenColor(color, percent) {
    const num = parseInt(color.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.min(255, (num >> 16) + amt);
    const G = Math.min(255, ((num >> 8) & 0x00FF) + amt);
    const B = Math.min(255, (num & 0x0000FF) + amt);
    return "#" + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
}

// Pattern buttons
patternButtons.forEach(button => {
    button.addEventListener('click', () => {
        const pattern = button.getAttribute('data-pattern');
        currentDesign.pattern = pattern;
        
        // Add pattern emoji to nails
        const activeType = handsPreview.classList.contains('active') ? 'hands' : 'feet';
        const targetNails = activeType === 'hands' 
            ? document.querySelectorAll('.nail') 
            : document.querySelectorAll('.toe-nail');
        
        targetNails.forEach(nail => {
            const emoji = button.textContent;
            if (!nail.querySelector('.pattern-emoji')) {
                const emojiEl = document.createElement('div');
                emojiEl.className = 'pattern-emoji';
                emojiEl.textContent = emoji;
                emojiEl.style.cssText = `
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    font-size: 2rem;
                    opacity: 0.8;
                    pointer-events: none;
                `;
                nail.parentElement.style.position = 'relative';
                nail.parentElement.appendChild(emojiEl);
            } else {
                nail.parentElement.querySelector('.pattern-emoji').textContent = emoji;
            }
        });
        
        // Highlight selected pattern
        patternButtons.forEach(btn => btn.style.borderColor = '#e0e0e0');
        button.style.borderColor = '#ff6b9d';
    });
});

// Save design
saveDesignBtn.addEventListener('click', () => {
    alert('Дизайн сохранен! Покажите этот дизайн, когда придете в салон. 🎨');
    // In a real app, you could save to localStorage or send to server
    localStorage.setItem('nailDesign', JSON.stringify(currentDesign));
});

// Reset design
resetDesignBtn.addEventListener('click', () => {
    const activeType = handsPreview.classList.contains('active') ? 'hands' : 'feet';
    currentDesign = {
        color: '#ff6b9d',
        effect: 'none',
        pattern: null,
        type: activeType
    };
    baseColorInput.value = '#ff6b9d';
    effectSelect.value = 'none';
    updateNailColor('#ff6b9d', activeType);
    applyEffect('none', activeType);
    
    // Remove pattern emojis
    document.querySelectorAll('.pattern-emoji').forEach(el => el.remove());
    
    // Reset pattern buttons
    patternButtons.forEach(btn => btn.style.borderColor = '#e0e0e0');
});

// Testimonials Slider
const testimonialCards = document.querySelectorAll('.testimonial-card');
const navDots = document.querySelectorAll('.nav-dot');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonialCards.forEach(card => card.classList.remove('active'));
    navDots.forEach(dot => dot.classList.remove('active'));
    
    testimonialCards[index].classList.add('active');
    navDots[index].classList.add('active');
    currentTestimonial = index;
}

navDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showTestimonial(index);
    });
});

// Auto-rotate testimonials
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}, 5000);

// Booking Form
const bookingForm = document.getElementById('booking-form');

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(bookingForm);
    const data = Object.fromEntries(formData);
    
    // In a real app, you would send this to a server
    alert('Запись отправлена! Мы скоро свяжемся с вами для подтверждения записи. 💅✨');
    
    // Reset form
    bookingForm.reset();
    
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date-input').setAttribute('min', today);
});

// Set minimum date for booking
const dateInput = document.getElementById('date-input');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

// Newsletter Form
const newsletterForm = document.querySelector('.newsletter-form');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input[type="email"]').value;
    alert(`Спасибо за подписку! Мы отправим эксклюзивные предложения на ${email} 🎉`);
    newsletterForm.reset();
});

// Intersection Observer for animations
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

// Observe service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Observe gallery items
document.querySelectorAll('.gallery-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(item);
});

// Add glitter effect CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .nail-content.glitter {
        position: relative;
        overflow: hidden;
    }
    
    .nail-content.glitter::after {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
        animation: shimmer 2s infinite;
    }
    
    @keyframes shimmer {
        0% { left: -100%; }
        100% { left: 100%; }
    }
`;
document.head.appendChild(style);

// Parallax effect for hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Stats Counter Animation
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (element.getAttribute('data-target') === '98' ? '%' : '+');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (element.getAttribute('data-target') === '98' ? '%' : '+');
        }
    }, 16);
}

// Intersection Observer for Stats
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                if (!stat.classList.contains('animated')) {
                    stat.classList.add('animated');
                    animateCounter(stat);
                }
            });
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Scroll to Top Button
const scrollTopBtn = document.getElementById('scroll-top');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

