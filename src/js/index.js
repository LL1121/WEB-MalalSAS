// Utility: Throttle function for performance optimization
function throttle(func, wait) {
    let timeout;
    let lastRan;
    return function executedFunction(...args) {
        if (!lastRan) {
            func.apply(this, args);
            lastRan = Date.now();
        } else {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                if ((Date.now() - lastRan) >= wait) {
                    func.apply(this, args);
                    lastRan = Date.now();
                }
            }, wait - (Date.now() - lastRan));
        }
    };
}

// Check if user prefers reduced motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Mobile menu toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navMenu = document.querySelector('.nav-menu');

mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Header scroll effect - OPTIMIZED with throttle
const handleScroll = throttle(() => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}, 100); // Execute at most once every 100ms

window.addEventListener('scroll', handleScroll, { passive: true });

// Close mobile menu when clicking on links
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Scroll animations - OPTIMIZED
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px' // Reduced from -100px for earlier activation
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            // Stop observing once animated to save resources
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all feature cards
document.querySelectorAll('.feature-card').forEach(card => {
    observer.observe(card);
});

// REMOVED hover effects from JS - now handled purely by CSS for better performance
// Previous hover effect code removed to avoid JS manipulation of styles

// WhatsApp button subtle animation - OPTIMIZED (reduced frequency)
if (!prefersReducedMotion) {
    setInterval(() => {
        const whatsappBtn = document.querySelector('.whatsapp-float');
        if (whatsappBtn) {
            whatsappBtn.style.transform = 'scale(1.05)';
            setTimeout(() => {
                whatsappBtn.style.transform = 'scale(1)';
            }, 300);
        }
    }, 8000); // Increased from 5000 to 8000ms to reduce CPU usage
}

// Equipment Carousel
let currentSlide = { equipment: 0 };
let currentModalImage = 0;
const carouselImages = [
    { src: 'src/img/Camioneta1.webp', alt: 'Camioneta de Seguridad 1' },
    { src: 'src/img/Camioneta2.webp', alt: 'Camioneta de Seguridad 2' },
    { src: 'src/img/Camioneta3.webp', alt: 'Camioneta de Seguridad 3' },
    { src: 'src/img/Camioneta4.webp', alt: 'Camioneta de Seguridad 4' },
    { src: 'src/img/Camioneta5.webp', alt: 'Camioneta de Seguridad 5' }
];

function openImageModal(imgElement) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const caption = document.getElementById('modalCaption');
    
    // Encontrar el índice de la imagen actual basado en el src del elemento
    const imgSrc = imgElement.src;
    const imgName = imgSrc.split('/').pop();
    currentModalImage = carouselImages.findIndex(img => img.src.includes(imgName));
    
    // Si no se encuentra, usar el índice 0 como fallback
    if (currentModalImage === -1) {
        currentModalImage = 0;
    }
    
    modal.style.display = 'block';
    modalImg.src = carouselImages[currentModalImage].src;
    caption.innerHTML = carouselImages[currentModalImage].alt;
    document.body.style.overflow = 'hidden'; // Prevenir scroll del fondo
}

function closeImageModal() {
    const modal = document.getElementById('imageModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restaurar scroll del fondo
}

function prevModalImage() {
    currentModalImage = (currentModalImage - 1 + carouselImages.length) % carouselImages.length;
    updateModalImage();
}

function nextModalImage() {
    currentModalImage = (currentModalImage + 1) % carouselImages.length;
    updateModalImage();
}

function updateModalImage() {
    const modalImg = document.getElementById('modalImage');
    const caption = document.getElementById('modalCaption');
    const currentImage = carouselImages[currentModalImage];
    
    modalImg.src = currentImage.src;
    caption.innerHTML = currentImage.alt;
    
    // Precargar imágenes adyacentes para navegación más fluida
    const nextIndex = (currentModalImage + 1) % carouselImages.length;
    const prevIndex = (currentModalImage - 1 + carouselImages.length) % carouselImages.length;
    
    const nextImg = new Image();
    const prevImg = new Image();
    nextImg.src = carouselImages[nextIndex].src;
    prevImg.src = carouselImages[prevIndex].src;
}

// Close modal when clicking outside the image
window.onclick = function(event) {
    const modal = document.getElementById('imageModal');
    if (event.target == modal) {
        closeImageModal();
    }
}

// Keyboard navigation for modal
document.addEventListener('keydown', function(event) {
    const modal = document.getElementById('imageModal');
    if (modal.style.display === 'block') {
        switch(event.key) {
            case 'ArrowLeft':
                prevModalImage();
                break;
            case 'ArrowRight':
                nextModalImage();
                break;
            case 'Escape':
                closeImageModal();
                break;
        }
    }
});

function showSlide(carouselType, index) {
    const track = document.getElementById(carouselType + 'Track');
    const slides = track.children;
    const indicators = track.parentElement.querySelectorAll('.carousel-indicator');
    
    if (index >= slides.length) currentSlide[carouselType] = 0;
    else if (index < 0) currentSlide[carouselType] = slides.length - 1;
    else currentSlide[carouselType] = index;
    
    track.style.transform = `translateX(-${currentSlide[carouselType] * 100}%)`;
    
    indicators.forEach((indicator, i) => {
        indicator.classList.toggle('active', i === currentSlide[carouselType]);
    });
}

function nextSlide(carouselType) {
    showSlide(carouselType, currentSlide[carouselType] + 1);
}

function prevSlide(carouselType) {
    showSlide(carouselType, currentSlide[carouselType] - 1);
}

function goToSlide(carouselType, index) {
    showSlide(carouselType, index);
}

// Auto-play equipment carousel - OPTIMIZED
if (!prefersReducedMotion) {
    setInterval(() => {
        nextSlide('equipment');
    }, 6000); // Increased from 5000ms for less CPU usage
}

// Counter animation - OPTIMIZED
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 1500; // Reduced from 2000 for snappier feel
    const start = parseInt(element.textContent) || 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Intersection Observer for stats animation - OPTIMIZED
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('.stat-number[data-count]');
            counters.forEach(counter => {
                if (counter.textContent === '0') {
                    animateCounter(counter);
                }
            });
            // Stop observing after animation starts
            statsObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.3, // Increased from default for better timing
    rootMargin: '0px'
});

// Observe stats section
const statsSection = document.querySelector('.stats-grid');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Professional modal functions
function openProfessionalModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeProfessionalModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    if (event.target.classList.contains('professional-modal')) {
        event.target.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const openModals = document.querySelectorAll('.professional-modal[style*="block"]');
        openModals.forEach(modal => {
            modal.style.display = 'none';
        });
        document.body.style.overflow = 'auto';
    }
});

// Feature toggle function for accordion
function toggleFeature(element) {
    const featureCard = element.closest('.feature-card');
    const featureContent = featureCard.querySelector('.feature-content');
    const featureArrow = featureCard.querySelector('.feature-arrow');
    
    // Close all other feature cards first
    document.querySelectorAll('.feature-card').forEach(card => {
        if (card !== featureCard && card.classList.contains('active')) {
            card.classList.remove('active');
            const content = card.querySelector('.feature-content');
            const arrow = card.querySelector('.feature-arrow');
            if (content) {
                content.style.maxHeight = '0';
                content.style.padding = '0';
                content.style.opacity = '0';
            }
            if (arrow) {
                arrow.style.transform = 'translateX(-50%) rotate(0deg)';
            }
        }
    });
    
    // Toggle current feature card
    const isActive = featureCard.classList.contains('active');
    
    if (isActive) {
        // Close current card
        featureCard.classList.remove('active');
        if (featureContent) {
            featureContent.style.maxHeight = '0';
            featureContent.style.padding = '0';
            featureContent.style.opacity = '0';
        }
        if (featureArrow) {
            featureArrow.style.transform = 'translateX(-50%) rotate(0deg)';
        }
    } else {
        // Open current card
        featureCard.classList.add('active');
        if (featureContent) {
            featureContent.style.maxHeight = featureContent.scrollHeight + 50 + 'px';
            featureContent.style.padding = '1.5rem';
            featureContent.style.opacity = '1';
        }
        if (featureArrow) {
            featureArrow.style.transform = 'translateX(-50%) rotate(180deg)';
        }
    }
}

// Initialize accordion state
document.addEventListener('DOMContentLoaded', function() {
    // Set initial state for all feature contents
    document.querySelectorAll('.feature-content').forEach(content => {
        content.style.maxHeight = '0';
        content.style.overflow = 'hidden';
        content.style.transition = 'max-height 0.4s ease, padding 0.4s ease, opacity 0.4s ease';
        content.style.padding = '0';
        content.style.opacity = '0';
    });
    
    // Set initial state for all arrows
    document.querySelectorAll('.feature-arrow').forEach(arrow => {
        arrow.style.transform = 'translateX(-50%) rotate(0deg)';
    });
    
    // Make entire feature cards clickable
    document.querySelectorAll('.feature-card').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', function(e) {
            // Prevent event bubbling
            e.stopPropagation();
            e.preventDefault();
            toggleFeature(this);
        });
    });
});

// Reset accordion behavior on window resize
window.addEventListener('resize', function() {
    // Maintain accordion behavior for all screen sizes
    document.querySelectorAll('.feature-card').forEach(card => {
        if (!card.classList.contains('active')) {
            const content = card.querySelector('.feature-content');
            if (content) content.style.maxHeight = '0';
        }
    });
});

// ISO Modal Functions
function openISOModal() {
    const modal = document.getElementById('isoModal');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeISOModal() {
    const modal = document.getElementById('isoModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
document.addEventListener('DOMContentLoaded', function() {
    const isoModal = document.getElementById('isoModal');
    if (isoModal) {
        isoModal.addEventListener('click', function(e) {
            if (e.target === isoModal) {
                closeISOModal();
            }
        });
    }
});
