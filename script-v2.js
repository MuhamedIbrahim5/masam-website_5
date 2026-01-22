// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Header Scroll Effect
const header = document.querySelector('.header-transparent');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Active Navigation State
function setActiveNavItem() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Form Validation
function validateContactForm(formData) {
    const errors = [];
    
    // Validate name
    if (!formData.name || formData.name.trim().length < 3) {
        errors.push({ field: 'name', message: 'Name must be at least 3 characters' });
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || !emailRegex.test(formData.email)) {
        errors.push({ field: 'email', message: 'Please enter a valid email address' });
    }
    
    // Validate phone
    const phoneRegex = /^[\d\s\+\-\(\)]+$/;
    if (!formData.phone || !phoneRegex.test(formData.phone) || formData.phone.length < 10) {
        errors.push({ field: 'phone', message: 'Please enter a valid phone number' });
    }
    
    // Validate message
    if (!formData.message || formData.message.trim().length < 10) {
        errors.push({ field: 'message', message: 'Message must be at least 10 characters' });
    }
    
    return {
        isValid: errors.length === 0,
        errors: errors
    };
}

// Form Submission Handler
function handleFormSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = {
        name: form.name.value,
        email: form.email.value,
        phone: form.phone.value,
        message: form.message?.value || form.details?.value || form.inquiry?.value || '',
        serviceType: form.service?.value,
        subject: form.subject?.value
    };
    
    const validation = validateContactForm(formData);
    
    if (!validation.isValid) {
        // Show errors
        validation.errors.forEach(error => {
            const field = form[error.field];
            if (field) {
                field.classList.add('error');
                // Remove error class on input
                field.addEventListener('input', function() {
                    this.classList.remove('error');
                }, { once: true });
            }
        });
        
        // Show error message
        const currentLang = document.documentElement.getAttribute('lang') || 'ar';
        const errorMsg = currentLang === 'ar' ? 'يرجى تصحيح الأخطاء في النموذج' : 'Please correct the errors in the form';
        alert(errorMsg);
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>جاري الإرسال...</span><i class="fas fa-spinner fa-spin"></i>';
    
    // Simulate form submission (replace with actual backend call)
    setTimeout(() => {
        // Show success message
        const currentLang = document.documentElement.getAttribute('lang') || 'ar';
        const successMsg = currentLang === 'ar' ? 'شكراً لتواصلك معنا! سنرد عليك في أقرب وقت ممكن.' : 'Thank you for contacting us! We will respond as soon as possible.';
        alert(successMsg);
        form.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHTML;
    }, 1500);
}

// Form Submission (Legacy - kept for backward compatibility)
const contactForm = document.querySelector('.contact-form-v2');
if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);
}

// Scroll Animations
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

// Observe elements
document.querySelectorAll('.service-card-v2, .investor-card, .feature-box').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Counter Animation
const animateCounter = (element, target) => {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = '+' + target;
            clearInterval(timer);
        } else {
            element.textContent = '+' + Math.floor(current);
        }
    }, 20);
};

// Trigger counter animation when in view
const statBoxes = document.querySelectorAll('.stat-box h3');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = parseInt(entry.target.textContent.replace('+', ''));
            animateCounter(entry.target, target);
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statBoxes.forEach(stat => {
    statsObserver.observe(stat);
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    setActiveNavItem();
    
    // Attach form handlers to all forms
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        // Skip if already has handler
        if (!form.classList.contains('form-initialized')) {
            form.classList.add('form-initialized');
            form.addEventListener('submit', handleFormSubmit);
        }
    });
});


// Language Switcher Functions
function toggleLangDropdown() {
    const langSwitcher = document.querySelector('.lang-switcher');
    langSwitcher.classList.toggle('active');
}

function selectLanguage(lang, langText) {
    // Update current language text
    document.getElementById('current-lang-text').textContent = langText;
    
    // Update HTML lang and dir attributes
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    
    // Update active state in dropdown
    document.querySelectorAll('.lang-option').forEach(option => {
        option.classList.remove('active');
        const checkIcon = option.querySelector('i');
        if (option.getAttribute('data-lang') === lang) {
            option.classList.add('active');
            checkIcon.style.opacity = '1';
        } else {
            checkIcon.style.opacity = '0';
        }
    });
    
    // Apply translations
    applyTranslations(lang);
    
    // Close dropdown
    document.querySelector('.lang-switcher').classList.remove('active');
    
    // Save language preference
    localStorage.setItem('preferred-language', lang);
}

function applyTranslations(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    const langSwitcher = document.querySelector('.lang-switcher');
    if (langSwitcher && !langSwitcher.contains(e.target)) {
        langSwitcher.classList.remove('active');
    }
});

// Load saved language preference on page load
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('preferred-language') || 'en';
    const langText = savedLang === 'ar' ? 'العربية' : 'English';
    
    // Set initial language
    const html = document.documentElement;
    html.setAttribute('lang', savedLang);
    html.setAttribute('dir', savedLang === 'ar' ? 'rtl' : 'ltr');
    
    // Update UI
    document.getElementById('current-lang-text').textContent = langText;
    
    // Apply translations
    applyTranslations(savedLang);
    
    // Update active state
    document.querySelectorAll('.lang-option').forEach(option => {
        const checkIcon = option.querySelector('i');
        if (option.getAttribute('data-lang') === savedLang) {
            option.classList.add('active');
            checkIcon.style.opacity = '1';
        } else {
            option.classList.remove('active');
            checkIcon.style.opacity = '0';
        }
    });
});
