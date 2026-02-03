// ===================================
// PREMIUM AUTO BROKERAGE - JAVASCRIPT
// Interactive Functionality
// ===================================

// Business Contact Information
const BUSINESS_PHONE = '+254705552070';
const BUSINESS_PHONE_FORMATTED = '+254 705 552070';
const BUSINESS_EMAIL = 'info@premiumautobrokerage.co.ke';

// ===================================
// Navigation Functions
// ===================================

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animate hamburger icon
        const spans = hamburger.querySelectorAll('span');
        spans.forEach((span, index) => {
            if (navMenu.classList.contains('active')) {
                if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
                if (index === 1) span.style.opacity = '0';
                if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                if (index === 0) span.style.transform = 'none';
                if (index === 1) span.style.opacity = '1';
                if (index === 2) span.style.transform = 'none';
            }
        });
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            
            // Reset hamburger icon
            const spans = hamburger.querySelectorAll('span');
            spans.forEach(span => {
                span.style.transform = 'none';
                span.style.opacity = '1';
            });
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(26, 26, 26, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.background = 'rgba(26, 26, 26, 0.95)';
        navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.4)';
    }
    
    lastScroll = currentScroll;
});

// ===================================
// Car Enquiry Functions
// ===================================

/**
 * Generate WhatsApp enquiry message for a specific car
 */
function enquireCar(model, year, price, transmission, condition) {
    const message = `Hello, I'm interested in the following car:\n\n` +
                   `Model: ${model}\n` +
                   `Year: ${year}\n` +
                   `Price: ${price}\n` +
                   `Transmission: ${transmission}\n` +
                   `Condition: ${condition}\n\n` +
                   `Please provide more details.`;
    
    const whatsappURL = `https://wa.me/${BUSINESS_PHONE.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}

// ===================================
// Order Form Functions
// ===================================

const orderForm = document.getElementById('orderForm');

if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            preferredMake: document.getElementById('preferredMake').value,
            yearRange: document.getElementById('yearRange').value,
            budgetRange: document.getElementById('budgetRange').value,
            transmission: document.getElementById('transmission').value,
            additionalRequirements: document.getElementById('additionalRequirements').value,
            customerName: document.getElementById('customerName').value,
            customerPhone: document.getElementById('customerPhone').value,
            customerEmail: document.getElementById('customerEmail').value
        };
        
        // Validate required fields
        if (!formData.preferredMake || !formData.yearRange || !formData.budgetRange || 
            !formData.transmission || !formData.customerName || !formData.customerPhone) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Create WhatsApp message
        const whatsappMessage = createOrderWhatsAppMessage(formData);
        const whatsappURL = `https://wa.me/${BUSINESS_PHONE.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(whatsappMessage)}`;
        
        // Create Email message
        const emailSubject = `Car Order Request - ${formData.preferredMake}`;
        const emailBody = createOrderEmailMessage(formData);
        const emailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=${BUSINESS_EMAIL}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
        
        // Ask user's preference
        const userChoice = confirm(
            'How would you like to submit your request?\n\n' +
            'OK = WhatsApp\n' +
            'Cancel = Email'
        );
        
        if (userChoice) {
            // Open WhatsApp
            window.open(whatsappURL, '_blank');
        } else {
            // Open Gmail
            window.open(emailURL, '_blank');
        }
        
        // Reset form
        orderForm.reset();
        
        // Show success message
        showSuccessMessage();
    });
}

/**
 * Create WhatsApp message from order form data
 */
function createOrderWhatsAppMessage(data) {
    let message = `*NEW CAR ORDER REQUEST*\n\n`;
    message += `*Customer Details:*\n`;
    message += `Name: ${data.customerName}\n`;
    message += `Phone: ${data.customerPhone}\n`;
    if (data.customerEmail) {
        message += `Email: ${data.customerEmail}\n`;
    }
    message += `\n*Vehicle Requirements:*\n`;
    message += `Preferred Make/Model: ${data.preferredMake}\n`;
    message += `Year Range: ${data.yearRange}\n`;
    message += `Budget: ${data.budgetRange}\n`;
    message += `Transmission: ${data.transmission}\n`;
    if (data.additionalRequirements) {
        message += `\n*Additional Requirements:*\n${data.additionalRequirements}\n`;
    }
    message += `\nThank you!`;
    
    return message;
}

/**
 * Create Email message from order form data
 */
function createOrderEmailMessage(data) {
    let message = `Hello,\n\n`;
    message += `I would like to request help sourcing a vehicle with the following details:\n\n`;
    message += `CUSTOMER DETAILS:\n`;
    message += `Name: ${data.customerName}\n`;
    message += `Phone: ${data.customerPhone}\n`;
    if (data.customerEmail) {
        message += `Email: ${data.customerEmail}\n`;
    }
    message += `\nVEHICLE REQUIREMENTS:\n`;
    message += `Preferred Make/Model: ${data.preferredMake}\n`;
    message += `Year Range: ${data.yearRange}\n`;
    message += `Budget Range: ${data.budgetRange}\n`;
    message += `Transmission Preference: ${data.transmission}\n`;
    if (data.additionalRequirements) {
        message += `\nAdditional Requirements:\n${data.additionalRequirements}\n`;
    }
    message += `\nPlease get back to me at your earliest convenience.\n\n`;
    message += `Thank you,\n${data.customerName}`;
    
    return message;
}

/**
 * Show success message after form submission
 */
function showSuccessMessage() {
    // Create success notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #46db89, #2ecc71);
        color: white;
        padding: 1.5rem 2rem;
        border-radius: 8px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
        z-index: 10000;
        font-family: 'Inter', sans-serif;
        font-weight: 600;
        animation: slideInRight 0.5s ease;
    `;
    notification.innerHTML = `
        <i class="fas fa-check-circle" style="margin-right: 10px;"></i>
        Request submitted successfully!
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 3000);
}

// ===================================
// Smooth Scroll Animation
// ===================================

// Add smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just '#'
        if (href === '#') {
            e.preventDefault();
            return;
        }
        
        const target = document.querySelector(href);
        
        if (target) {
            e.preventDefault();
            
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Scroll Reveal Animation
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            entry.target.style.opacity = '1';
        }
    });
}, observerOptions);

// Observe elements for scroll animation
const animateOnScroll = document.querySelectorAll(
    '.feature-card, .step, .car-card, .contact-card'
);

animateOnScroll.forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ===================================
// Form Input Animations
// ===================================

const formInputs = document.querySelectorAll('input, select, textarea');

formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.style.transform = 'scale(1.02)';
    });
    
    input.addEventListener('blur', function() {
        this.style.transform = 'scale(1)';
    });
});

// ===================================
// Initialize on DOM Load
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Premium Auto Brokerage - Website Loaded');
    console.log('Contact: ' + BUSINESS_PHONE_FORMATTED);
    
    // Add CSS for notification animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});

// ===================================
// Performance Optimization
// ===================================

// Lazy load images
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ===================================
// Utility Functions
// ===================================

/**
 * Format phone number for display
 */
function formatPhoneNumber(phone) {
    return phone.replace(/(\+\d{3})(\d{3})(\d{3})(\d{3})/, '$1 $2 $3 $4');
}

/**
 * Format price for display
 */
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Export functions for global use
window.enquireCar = enquireCar;
