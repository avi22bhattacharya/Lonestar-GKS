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


// Testimonial Carousel Logic
document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.carousel-track');
    if (!track) return;

    const originalCards = Array.from(track.children);
    const originalCount = originalCards.length;
    const dotsContainer = document.querySelector('.carousel-dots');
    
    // Configuration
    const autoPlayDelay = 4000;
    const transitionDuration = 500;
    
    // State
    let currentIndex = 0;
    let isTransitioning = false;
    let carouselInterval;
    let cardWidth = 0;
    
    // Create dots
    originalCards.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    const dots = Array.from(dotsContainer.children);

    // Clone items for infinite loop (clone first 3 items)
    // We clone 3 because that's the max visible items
    const clonesToAppend = 3;
    for (let i = 0; i < clonesToAppend; i++) {
        const clone = originalCards[i % originalCount].cloneNode(true);
        clone.classList.add('clone');
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
    }
    
    const allCards = Array.from(track.children);
    
    function updateMetrics() {
        const cardStyle = window.getComputedStyle(allCards[0]);
        const marginRight = parseFloat(cardStyle.marginRight) || 0;
        cardWidth = allCards[0].offsetWidth + marginRight;
        
        // Ensure track is positioned correctly after resize
        track.style.transition = 'none';
        track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
        // Restore transition after a small tick
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                track.style.transition = `transform ${transitionDuration}ms ease-in-out`;
            });
        });
    }
    
    function updateDots() {
        // Normalize index for dots (handle clones)
        const dotIndex = currentIndex % originalCount;
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === dotIndex);
        });
    }
    
    function goToSlide(index) {
        if (isTransitioning) return;
        
        currentIndex = index;
        track.style.transition = `transform ${transitionDuration}ms ease-in-out`;
        track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
        updateDots();
        resetInterval();
    }
    
    function nextSlide() {
        if (isTransitioning) return;
        isTransitioning = true;
        
        currentIndex++;
        track.style.transition = `transform ${transitionDuration}ms ease-in-out`;
        track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
        updateDots();
        
        // Check if we need to loop back
        if (currentIndex >= originalCount) {
            setTimeout(() => {
                track.style.transition = 'none';
                currentIndex = currentIndex % originalCount;
                track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
                isTransitioning = false;
                
                // Restore transition
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        track.style.transition = `transform ${transitionDuration}ms ease-in-out`;
                    });
                });
            }, transitionDuration);
        } else {
            setTimeout(() => {
                isTransitioning = false;
            }, transitionDuration);
        }
    }
    
    function startInterval() {
        if (carouselInterval) clearInterval(carouselInterval);
        carouselInterval = setInterval(nextSlide, autoPlayDelay);
    }
    
    function resetInterval() {
        startInterval();
    }
    
    // Event Listeners
    window.addEventListener('resize', () => {
        updateMetrics();
    });
    
    track.addEventListener('mouseenter', () => clearInterval(carouselInterval));
    track.addEventListener('mouseleave', startInterval);
    
    // Initialize
    updateMetrics();
    startInterval();
});
