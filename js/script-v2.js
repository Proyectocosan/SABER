// ========================================
// INICIALIZACIÓN
// ========================================

// Inicializar AOS (Animaciones al hacer scroll)
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Inicializar EmailJS
emailjs.init("BQoWMiWndPjQBQzEP"); // Reemplazar con tu Public Key

// ========================================
// SIDEBAR Y MENÚ
// ========================================

const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const menuBtn = document.getElementById('menuBtn');
const closeSidebar = document.getElementById('closeSidebar');
const menuItems = document.querySelectorAll('.menu-item');

// Abrir sidebar
if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        sidebar.classList.add('active');
        sidebarOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

// Cerrar sidebar
function closeSidebarFunc() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

if (closeSidebar) {
    closeSidebar.addEventListener('click', closeSidebarFunc);
}

if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', closeSidebarFunc);
}

// Navegación suave y cierre automático en móvil
menuItems.forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remover active de todos
        menuItems.forEach(i => i.classList.remove('active'));
        
        // Agregar active al clickeado
        this.classList.add('active');
        
        // Navegar a la sección
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
        
        // Cerrar sidebar en móvil
        if (window.innerWidth <= 992) {
            closeSidebarFunc();
        }
    });
});

// Actualizar active según scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    menuItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
});

// ========================================
// MODO OSCURO / CLARO
// ========================================

const themeToggle = document.getElementById('themeToggle');
const themeBtnMobile = document.getElementById('themeBtnMobile');
const body = document.body;

// Cargar tema guardado
const currentTheme = localStorage.getItem('theme') || 'light';
body.classList.add(currentTheme === 'dark' ? 'dark-mode' : 'light-mode');
updateThemeIcons();

function toggleTheme() {
    if (body.classList.contains('dark-mode')) {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
    }
    updateThemeIcons();
}

function updateThemeIcons() {
    const isDark = body.classList.contains('dark-mode');
    const icon = isDark ? 'fa-sun' : 'fa-moon';
    const text = isDark ? 'Modo Claro' : 'Modo Oscuro';
    
    if (themeToggle) {
        themeToggle.querySelector('i').className = `fas ${icon}`;
        themeToggle.querySelector('span').textContent = text;
    }
    
    if (themeBtnMobile) {
        themeBtnMobile.querySelector('i').className = `fas ${icon}`;
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
}

if (themeBtnMobile) {
    themeBtnMobile.addEventListener('click', toggleTheme);
}

// ========================================
// CONTADOR ANIMADO
// ========================================

function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const counter = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(counter);
        } else {
            element.textContent = Math.ceil(start);
        }
    }, 16);
}

// Intersection Observer para contadores
// Los contadores se reinician y animan CADA VEZ que pasas por la sección
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Reiniciar contador a 0
            entry.target.textContent = '0';
            const target = parseInt(entry.target.getAttribute('data-target'));
            animateCounter(entry.target, target);
        }
    });
}, { threshold: 0.5 });

// Observar todos los contadores
document.querySelectorAll('.count-num').forEach(counter => {
    counterObserver.observe(counter);
});

// ========================================
// FORMULARIO BUZÓN DE ESCUCHA
// ========================================

const buzonForm = document.getElementById('buzonFormV2');
const alertSuccess = document.getElementById('alertSuccessV2');
const alertError = document.getElementById('alertErrorV2');
const errorMsg = document.getElementById('errorMsgV2');

if (buzonForm) {
    buzonForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Obtener valores
        const nombre = document.getElementById('nombreV2').value || 'Anónimo';
        const email = document.getElementById('emailV2').value || 'No proporcionado';
        const categoria = document.getElementById('categoriaV2').value;
        const mensaje = document.getElementById('mensajeV2').value;
        
        // Validar mensaje
        if (!mensaje.trim()) {
            mostrarError('Por favor, escribe un mensaje antes de enviar.');
            return;
        }
        
        // Preparar datos
        const templateParams = {
            from_name: nombre,
            from_email: email,
            categoria: categoria,
            mensaje: mensaje,
            fecha: new Date().toLocaleString('es-CO', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            })
        };
        
        // Botón de envío
        const submitBtn = buzonForm.querySelector('.submit-btn-v2');
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        try {
            // Enviar con EmailJS
            // IMPORTANTE: Reemplazar 'YOUR_SERVICE_ID' y 'YOUR_TEMPLATE_ID'
            const response = await emailjs.send('service_grh5m8t', 'template_2eg9u5g', templateParams);
            
            console.log('Éxito!', response.status, response.text);
            
            // Mostrar éxito
            mostrarExito();
            
            // Limpiar formulario
            buzonForm.reset();
            
        } catch (error) {
            console.error('Error:', error);
            mostrarError('Hubo un error al enviar tu mensaje. Por favor, intenta nuevamente.');
        } finally {
            // Restaurar botón
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });
}

function mostrarExito() {
    alertError.style.display = 'none';
    alertSuccess.style.display = 'flex';
    
    // Scroll al mensaje
    alertSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Ocultar después de 7 segundos
    setTimeout(() => {
        alertSuccess.style.display = 'none';
    }, 7000);
}

function mostrarError(mensaje) {
    errorMsg.textContent = mensaje;
    alertSuccess.style.display = 'none';
    alertError.style.display = 'flex';
    
    // Scroll al mensaje
    alertError.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Ocultar después de 7 segundos
    setTimeout(() => {
        alertError.style.display = 'none';
    }, 7000);
}

// ========================================
// EFECTOS ADICIONALES
// ========================================

// Parallax suave en hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-v2 .container');
    
    if (heroContent && window.innerWidth > 768) {
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroContent.style.opacity = 1 - (scrolled / 600);
    }
});

// Lazy loading de imágenes
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Prevenir zoom en inputs en iOS
document.querySelectorAll('input, select, textarea').forEach(element => {
    element.addEventListener('focus', function() {
        if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
            this.style.fontSize = '16px';
        }
    });
});

// Cerrar sidebar al cambiar tamaño de ventana
window.addEventListener('resize', () => {
    if (window.innerWidth > 992) {
        closeSidebarFunc();
    }
});

// Console log de bienvenida
console.log('%c🚔 S.A.B.E.R V2.0', 'color: #006DB7; font-size: 24px; font-weight: bold;');
console.log('%cBienestar Integral - Policía Nacional de Colombia', 'color: #00A859; font-size: 14px;');
console.log('%c⚡ Versión 2.0 con menú lateral y modo oscuro', 'color: #FFD700; font-size: 12px;');

// ========================================
// FUNCIONALIDADES ADICIONALES
// ========================================

// FLIP CARDS - Estrategias
const flipCards = document.querySelectorAll('.flip-card');

flipCards.forEach(card => {
    const flipBtn = card.querySelector('.flip-btn');
    const flipBtnBack = card.querySelector('.flip-btn-back');
    
    if (flipBtn) {
        flipBtn.addEventListener('click', () => {
            card.classList.add('flipped');
        });
    }
    
    if (flipBtnBack) {
        flipBtnBack.addEventListener('click', () => {
            card.classList.remove('flipped');
        });
    }
});

// MODAL DE ZOOM DE IMÁGENES - Evidencias
const imageModal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const closeModalBtn = document.querySelector('.close-modal');

const evidenceImages = document.querySelectorAll('.evidence-image');

evidenceImages.forEach(img => {
    img.addEventListener('click', function() {
        const imageSrc = this.querySelector('img').src; // LÍNEA CORREGIDA
        modalImage.src = imageSrc;
        imageModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
});

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
        imageModal.style.display = 'none';
        document.body.style.overflow = '';
    });
}

imageModal.addEventListener('click', (e) => {
    if (e.target === imageModal) {
        imageModal.style.display = 'none';
        document.body.style.overflow = '';
    }
});


// ==========================================
// MODAL POE CON EFECTO CONFETI
// ==========================================

const poeModal = document.getElementById('poeModal');
const openPOEBtn = document.getElementById('openPOEBtn');
const closePOEBtn = document.querySelector('.close-poe-modal');

// Abrir modal y lanzar confeti
if (openPOEBtn) {
    openPOEBtn.addEventListener('click', () => {
        poeModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Esperar un poquito para que el modal se vea y luego lanzar confeti
        setTimeout(() => {
            launchConfetti();
        }, 300);
    });
}

// Cerrar modal
if (closePOEBtn) {
    closePOEBtn.addEventListener('click', () => {
        poeModal.style.display = 'none';
        document.body.style.overflow = '';
    });
}

// Cerrar al hacer clic fuera
if (poeModal) {
    poeModal.addEventListener('click', (e) => {
        if (e.target === poeModal) {
            poeModal.style.display = 'none';
            document.body.style.overflow = '';
        }
    });
}

// Cerrar con tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && poeModal && poeModal.style.display === 'flex') {
        poeModal.style.display = 'none';
        document.body.style.overflow = '';
    }
});

// ==========================================
// FUNCIÓN DE CONFETI MEJORADA
// ==========================================

function launchConfetti() {
    // Verificar que la librería confetti esté cargada
    if (typeof confetti === 'undefined') {
        console.error('La librería canvas-confetti no está cargada. Agrega el script en el HTML.');
        return;
    }

    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { 
        startVelocity: 30, 
        spread: 360, 
        ticks: 60, 
        zIndex: 10002 
    };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    // Lluvia de confeti continua
    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        
        // Confeti desde el centro arriba
        confetti({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            colors: ['#FFD700', '#FFA500', '#FF6B6B', '#4ECDC4', '#45B7D1']
        });
        
        confetti({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            colors: ['#006DB7', '#00A859', '#FFD700', '#FF6B6B', '#9D4EDD']
        });
    }, 250);

    // Explosión inicial grande
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FFD700', '#006DB7', '#00A859', '#FF6B6B'],
        zIndex: 10002
    });

    // Explosiones desde los lados
    setTimeout(() => {
        confetti({
            particleCount: 80,
            angle: 60,
            spread: 55,
            origin: { x: 0, y: 0.6 },
            colors: ['#FFD700', '#FFA500', '#FF6B6B'],
            zIndex: 10002
        });
        
        confetti({
            particleCount: 80,
            angle: 120,
            spread: 55,
            origin: { x: 1, y: 0.6 },
            colors: ['#006DB7', '#00A859', '#4ECDC4'],
            zIndex: 10002
        });
    }, 400);

    // Más confeti espectacular
    setTimeout(() => {
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.7 },
            colors: ['#FFD700', '#FF6B6B', '#4ECDC4', '#9D4EDD', '#FFA500'],
            zIndex: 10002
        });
    }, 800);
}



// MODAL DE VIDEO - Equipo
const videoModal = document.getElementById('videoModal');
const teamVideo = document.getElementById('teamVideo');
const openVideoBtn = document.getElementById('openVideoBtn');
const closeVideoBtn = document.querySelector('.close-video-modal');

if (openVideoBtn) {
    openVideoBtn.addEventListener('click', () => {
        videoModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        teamVideo.play();
    });
}

if (closeVideoBtn) {
    closeVideoBtn.addEventListener('click', () => {
        videoModal.style.display = 'none';
        document.body.style.overflow = '';
        teamVideo.pause();
        teamVideo.currentTime = 0;
    });
}

videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) {
        videoModal.style.display = 'none';
        document.body.style.overflow = '';
        teamVideo.pause();
        teamVideo.currentTime = 0;
    }
});

// Cerrar modales con tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (imageModal.style.display === 'block') {
            imageModal.style.display = 'none';
            document.body.style.overflow = '';
        }
        if (recognitionModal.style.display === 'block') {
            recognitionModal.style.display = 'none';
            document.body.style.overflow = '';
        }
        if (videoModal.style.display === 'block') {
            videoModal.style.display = 'none';
            document.body.style.overflow = '';
            teamVideo.pause();
            teamVideo.currentTime = 0;
        }
    }
});

// Actualizar año dinámico en footer
const currentYearSpan = document.getElementById('currentYear');
if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
}


//COMPLEMENTOS FINALES ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// ==========================================
// MODAL BIENESTAR LABORAL
// ==========================================

const bienestarModal = document.getElementById('bienestarModal');
const openBienestarBtn = document.getElementById('openBienestarBtn');
const closeBienestarBtn = document.querySelector('.close-bienestar-modal');

// Abrir modal
if (openBienestarBtn) {
    openBienestarBtn.addEventListener('click', () => {
        bienestarModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
}

// Cerrar modal
if (closeBienestarBtn) {
    closeBienestarBtn.addEventListener('click', () => {
        bienestarModal.style.display = 'none';
        document.body.style.overflow = '';
    });
}

// Cerrar al hacer clic fuera
if (bienestarModal) {
    bienestarModal.addEventListener('click', (e) => {
        if (e.target === bienestarModal) {
            bienestarModal.style.display = 'none';
            document.body.style.overflow = '';
        }
    });
}

// Cerrar con ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bienestarModal && bienestarModal.style.display === 'flex') {
        bienestarModal.style.display = 'none';
        document.body.style.overflow = '';
    }
});


