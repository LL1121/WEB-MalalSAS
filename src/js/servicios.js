// Mobile menu toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navMenu = document.querySelector('.nav-menu');

mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on links
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Service accordion functionality
function toggleService(headerElement) {
    const serviceItem = headerElement.parentElement;
    const content = serviceItem.querySelector('.service-content');
    const isActive = headerElement.classList.contains('active');

    // Close all other services
    document.querySelectorAll('.service-header').forEach(header => {
        header.classList.remove('active');
        header.parentElement.querySelector('.service-content').classList.remove('active');
    });

    // Toggle current service
    if (!isActive) {
        headerElement.classList.add('active');
        content.classList.add('active');
        
        // Smooth scroll to the opened service
        setTimeout(() => {
            headerElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }, 100);
    }
}

// Modal functionality
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) {
        return;
    }

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling

    // Add animation
    setTimeout(() => {
        const modalContent = modal.querySelector('.modal-content');
        if (modalContent) {
            modalContent.style.transform = 'scale(1)';
            modalContent.style.opacity = '1';
        }
    }, 10);
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) {
        return;
    }

    const modalContent = modal.querySelector('.modal-content');
    if (!modalContent) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        return;
    }

    // Add closing animation
    modalContent.style.transform = 'scale(0.9)';
    modalContent.style.opacity = '0';

    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
        modalContent.style.transform = 'scale(1)';
        modalContent.style.opacity = '1';
    }, 300);
}

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal')) {
        const modalId = event.target.id;
        closeModal(modalId);
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        const openModal = document.querySelector('.modal[style*="block"]');
        if (openModal) {
            closeModal(openModal.id);
        }
    }
});

// Scroll animations for service items
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, observerOptions);

// Observe all service items for animation
document.querySelectorAll('.service-item').forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = 'all 0.6s ease';
    observer.observe(item);
});

// Add hover effects to professional avatars
document.querySelectorAll('.professional-avatar').forEach(avatar => {
    avatar.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) rotate(5deg)';
    });
    
    avatar.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
    });
});

// WhatsApp button pulse animation
setInterval(() => {
    const whatsappBtn = document.querySelector('.whatsapp-float');
    whatsappBtn.style.transform = 'scale(1.15)';
    setTimeout(() => {
        whatsappBtn.style.transform = 'scale(1)';
    }, 200);
}, 4000);

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
    }
});

// Add click animation to service headers
document.querySelectorAll('.service-header').forEach(header => {
    header.addEventListener('click', function() {
        // Add ripple effect
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.marginLeft = '-10px';
        ripple.style.marginTop = '-10px';
        
        this.style.position = 'relative';
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Professional profile hover tooltips
document.querySelectorAll('.professional-avatar').forEach(avatar => {
    avatar.setAttribute('title', 'Haz click para ver el currículum completo');
});

// Service header responsive behavior
function handleServiceResize() {
    const serviceDetails = document.querySelectorAll('.service-details');
    serviceDetails.forEach(detail => {
        if (window.innerWidth <= 768) {
            detail.style.gridTemplateColumns = '1fr';
            detail.style.gap = '1.5rem';
        } else {
            detail.style.gridTemplateColumns = '1fr 200px';
            detail.style.gap = '2rem';
        }
    });
}

// Initialize responsive behavior
handleServiceResize();
window.addEventListener('resize', handleServiceResize);

// Toggle professionals dropdown
function toggleProfessionals(teamId) {
    const dropdown = document.getElementById(teamId);
    const isVisible = dropdown.style.display === 'block';
    
    // Close all other dropdowns
    document.querySelectorAll('.professionals-dropdown').forEach(dd => {
        dd.style.display = 'none';
        dd.classList.remove('show');
    });
    
    // Toggle current dropdown
    if (!isVisible) {
        dropdown.style.display = 'block';
        dropdown.classList.add('show');
    }
}

// Close dropdowns when clicking outside
document.addEventListener('click', function(event) {
    if (!event.target.closest('.professional-profile')) {
        document.querySelectorAll('.professionals-dropdown').forEach(dd => {
            dd.style.display = 'none';
            dd.classList.remove('show');
        });
    }
});

// Institute information handler
function openInstituteInfo(instituteType) {
    const institutes = {
        ferrer: {
            title: 'Instituto Ferrer',
            description: 'Educación a Distancia Certificada - Aval Nacional e Internacional',
            details: [
                '<strong>📚 Miles de Cursos:</strong> Administración, Marketing, Belleza, Diseño, Gastronomía, Idiomas',
                '<strong>🎓 Diplomaturas Certificadas:</strong> Seguridad Vial, Socorrismo, Nutrición Deportiva, Recursos Humanos',
                '<strong>💻 Campus Virtual:</strong> Plataforma educativa moderna con aval oficial',
                '<strong>⏱️ Modalidad:</strong> 100% a distancia con tutorías personalizadas',
                '<strong>📞 Contacto:</strong> <a href="https://institutoferrer.com" target="_blank" style="color: #2c5aa0;">www.institutoferrer.com</a>',
                '<strong>📱 WhatsApp:</strong> <a href="https://wa.me/5493513880044" target="_blank" rel="noopener noreferrer" style="color: #2c5aa0;">+54 9 351 388-0044</a>'
            ],
            color: '#2c5aa0'
        },
        iscc: {
            title: 'ISCC - Instituto De Carreras Cortas',
            description: 'Formación Técnica Profesional | Avalado por Normas ISO | Nivel Nacional',
            details: [
                '<strong>⛏️ Tecnicaturas en Minería y Petróleo:</strong> Dictadas por MalalSAS',
                '<strong>📍 Modalidades:</strong> Presencial (San Rafael, Mendoza) y a Distancia',
                '<strong>✅ Certificación ISO:</strong> Instituto avalado por normas de calidad ISO',
                '<strong>🎯 Especialidades:</strong> Secretariado, Contabilidad, Marketing, Salud y Entrenamiento',
                '<strong>⚡ Rápida Inserción Laboral:</strong> Cursos cortos e intensivos orientados al trabajo',
                '<strong>📞 Ubicación:</strong> Fray Inalican 17, San Rafael, Mendoza',
                '<strong>📱 WhatsApp:</strong> <a href="https://wa.me/5492604505480" target="_blank" rel="noopener noreferrer" style="color: #2d7d32;">+54 9 2604 505-480</a>',
                '<strong>🌐 Web:</strong> <a href="https://www.iscc.com.ar" target="_blank" style="color: #2d7d32;">www.iscc.com.ar</a>',
                '<strong>💼 Consultas MalalSAS:</strong> Comuníquese con nosotros para más información'
            ],
            color: '#2d7d32'
        },
        qualitat: {
            title: 'QUALITAT Chile',
            description: 'Simulaciones Especializadas de Seguridad',
            details: [
                '<strong>🖥️ Operaciones de Izaje:</strong> Simulación realista de operaciones con grúas y equipos de izaje industrial',
                '<strong>⚠️ Percepción de Riesgo:</strong> Entrenamiento en identificación y evaluación de riesgos en el lugar de trabajo',
                '<strong>�️ Operaciones de Altura:</strong> Capacitación segura en trabajos en altura sin riesgo real',
                '<strong>� Operaciones Forestales:</strong> Simulación de operaciones forestales y manejo de maquinaria especializada',
                '<strong>⚡ Operaciones Eléctricas:</strong> Entrenamiento en sistemas eléctricos y procedimientos de seguridad',
                '<strong>📦 Apilador Eléctrico:</strong> Capacitación en operación segura de equipos de almacenamiento',
                '<strong>� Percepción en Conducción:</strong> Simulación de conducción defensiva y manejo de vehículos industriales',
                '<strong>🌐 Sitio Web:</strong> <a href="https://www.qualitat.cl" target="_blank" style="color: #d35400;">www.qualitat.cl</a>',
                '<strong>💻 Tecnología:</strong> Realidad virtual y simulación avanzada | <strong>✅ Certificación:</strong> Programas certificados internacionalmente'
            ],
            color: '#d35400'
        }
    };
    
    const institute = institutes[instituteType];
    
    // Create custom alert with institute info
    const alertHtml = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 2rem;
            border-radius: 15px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.3);
            z-index: 10000;
            max-width: 550px;
            width: 90%;
            max-height: 85vh;
            overflow-y: auto;
        ">
            <div style="border-bottom: 3px solid ${institute.color}; padding-bottom: 1rem; margin-bottom: 1.5rem;">
                <h3 style="color: ${institute.color}; margin: 0; font-size: 1.5rem;">
                    <i class="fas fa-graduation-cap"></i> ${institute.title}
                </h3>
                <p style="color: #666; margin: 0.5rem 0 0 0; font-size: 0.9rem;">${institute.description}</p>
            </div>
            <div style="line-height: 1.8; color: #333;">
                ${institute.details.map(detail => `<p style="margin: 0.8rem 0; font-size: 0.95rem;">${detail}</p>`).join('')}
            </div>
            <button onclick="this.parentElement.remove(); document.getElementById('instituteOverlay').remove();" style="
                margin-top: 1.5rem;
                width: 100%;
                padding: 0.8rem;
                background: ${institute.color};
                color: white;
                border: none;
                border-radius: 8px;
                font-size: 1rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
            " onmouseover="this.style.opacity='0.9'" onmouseout="this.style.opacity='1'">
                Cerrar
            </button>
        </div>
    `;
    
    // Create overlay
    const overlay = document.createElement('div');
    overlay.id = 'instituteOverlay';
    overlay.style.cssText = 'position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); z-index: 9999;';
    overlay.onclick = function() {
        this.remove();
        document.querySelector('[style*="position: fixed"][style*="z-index: 10000"]').remove();
    };
    
    document.body.insertAdjacentHTML('beforeend', alertHtml);
    document.body.appendChild(overlay);
}
// Auto-open capacitaciones section when coming from institutes CTA
function handleCapacitacionesHash() {
    // Check if URL has #capacitaciones hash
    if (window.location.hash === '#capacitaciones') {
        // Wait for DOM to be fully loaded
        setTimeout(() => {
            const capacitacionesService = document.getElementById('capacitaciones');
            if (capacitacionesService) {
                const serviceHeader = capacitacionesService.querySelector('.service-header');
                
                // Open the service
                if (serviceHeader && !serviceHeader.classList.contains('active')) {
                    toggleService(serviceHeader);
                }
                
                // Scroll to institute buttons with offset for header
                setTimeout(() => {
                    const instituteButtons = document.querySelector('.institute-buttons');
                    if (instituteButtons) {
                        const headerHeight = document.querySelector('.header').offsetHeight || 100;
                        const elementPosition = instituteButtons.getBoundingClientRect().top + window.pageYOffset;
                        const offsetPosition = elementPosition - headerHeight - 20;
                        
                        window.scrollTo({
                            top: offsetPosition,
                            behavior: 'smooth'
                        });
                    }
                }, 400); // Wait for accordion animation to complete
            }
        }, 300); // Small delay to ensure all elements are loaded
    }
}

// Execute on page load
document.addEventListener('DOMContentLoaded', handleCapacitacionesHash);

// Also handle when hash changes (back/forward navigation)
window.addEventListener('hashchange', handleCapacitacionesHash);
