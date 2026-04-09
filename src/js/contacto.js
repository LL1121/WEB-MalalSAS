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

// WhatsApp button pulse animation
setInterval(() => {
    const whatsappBtn = document.querySelector('.whatsapp-float');
    whatsappBtn.style.transform = 'scale(1.1)';
    setTimeout(() => {
        whatsappBtn.style.transform = 'scale(1)';
    }, 200);
}, 3000);

// Add interactive effects to contact items
document.querySelectorAll('.contact-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.02)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Check for success message in URL
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('success') === '1') {
        showSuccessMessage();
        // Clean URL without refreshing
        window.history.replaceState({}, document.title, window.location.pathname);
    } else if (urlParams.get('error') === '1') {
        showErrorMessage();
        // Clean URL without refreshing
        window.history.replaceState({}, document.title, window.location.pathname);
    }
});

// Show success message
function showSuccessMessage() {
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <div class="success-content">
            <i class="fas fa-check-circle"></i>
            <h3>¡Mensaje enviado exitosamente!</h3>
            <p>Gracias por contactarnos. Nos pondremos en contacto contigo en las próximas 24 horas.</p>
            <button onclick="hideSuccessMessage()" class="close-success">Cerrar</button>
        </div>
    `;
    document.body.appendChild(successMessage);
    
    // Auto hide after 5 seconds
    setTimeout(hideSuccessMessage, 5000);
}

// Hide success message
function hideSuccessMessage() {
    const successMessage = document.querySelector('.success-message');
    if (successMessage) {
        successMessage.remove();
    }
}

// Show error message
function showErrorMessage() {
    const errorMessage = document.createElement('div');
    errorMessage.className = 'error-message';
    errorMessage.innerHTML = `
        <div class="error-content">
            <i class="fas fa-exclamation-triangle"></i>
            <h3>Error al enviar el mensaje</h3>
            <p>Hubo un problema al enviar tu mensaje. Por favor, intenta nuevamente o contáctanos directamente por WhatsApp.</p>
            <button onclick="hideErrorMessage()" class="close-error">Cerrar</button>
        </div>
    `;
    document.body.appendChild(errorMessage);
    
    // Auto hide after 7 seconds
    setTimeout(hideErrorMessage, 7000);
}

// Hide error message
function hideErrorMessage() {
    const errorMessage = document.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

// Form validation and submission
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            console.log('Formulario enviado');
            const submitBtn = form.querySelector('.submit-btn');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            submitBtn.disabled = true;
            
            // Si estás probando localmente sin servidor PHP, simular éxito
            if (window.location.protocol === 'file:') {
                e.preventDefault();
                console.log('Simulando envío exitoso (archivo local)');
                setTimeout(() => {
                    showSuccessMessage();
                    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar Mensaje';
                    submitBtn.disabled = false;
                    form.reset();
                }, 1000);
            }
        });
    }
});
