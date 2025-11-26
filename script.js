// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Scroll-triggered animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all elements with animation classes
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.fade-in, .slide-up');
    animatedElements.forEach(el => observer.observe(el));
});

// Smooth scrolling for anchor links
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
    
    if (currentScroll <= 0) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    }
    
    lastScroll = currentScroll;
});

// Accordion functionality
document.addEventListener('DOMContentLoaded', () => {
    // Use event delegation for accordion headers to ensure only the clicked one is affected
    document.body.addEventListener('click', (e) => {
        // Check if the click is on an accordion header or its children (h3, icon)
        const accordionHeader = e.target.closest('.accordion-header');
        if (accordionHeader) {
            e.stopPropagation();
            
            // Get the specific accordion item that contains this header
            const accordionItem = accordionHeader.closest('.accordion-item');
            if (!accordionItem) return;
            
            // Toggle only this specific accordion item - don't affect others
            accordionItem.classList.toggle('active');
            return;
        }
        
        // Check if the click is on a testimonial accordion header
        const testimonialHeader = e.target.closest('.testimonial-accordion-header');
        if (testimonialHeader) {
            e.stopPropagation();
            
            // Get the specific accordion item that contains this header
            const accordionItem = testimonialHeader.closest('.testimonial-accordion-item');
            if (!accordionItem) return;
            
            // Toggle only this specific accordion item
            accordionItem.classList.toggle('active');
        }
    });
});

