document.addEventListener('DOMContentLoaded', () => {
    
    // ================================================================
    // 1. FUNCIONALIDAD DEL MENÚ MÓVIL (HAMBURGUESA)
    // ================================================================
    const hamburger = document.querySelector('.hamburger-menu');
    const mobileMenu = document.getElementById('mobile-menu');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            // Alterna la clase para el estilo visual del icono
            hamburger.classList.toggle('is-active');
            // Alterna la clase para mostrar/ocultar el menú overlay
            mobileMenu.classList.toggle('is-active');
        });
        
        // Cierra el menú si se hace clic en un enlace (para mejor UX)
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('is-active');
                mobileMenu.classList.remove('is-active');
            });
        });
    }

    // ================================================================
    // 2. ANIMACIONES DE REVELADO AL HACER SCROLL (INTERSECTION OBSERVER)
    // ================================================================
    
    const revealElements = document.querySelectorAll('.animate-reveal, .animate-fade-in, .animate-text-in');

    if (revealElements.length > 0) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                // Si el elemento está visible en el viewport
                if (entry.isIntersecting) {
                    // Agrega la clase 'visible' para activar las transiciones CSS
                    entry.target.classList.add('visible');
                    // Deja de observar el elemento una vez que se ha revelado
                    observer.unobserve(entry.target);
                }
            });
        }, {
            // Umbral: El callback se dispara cuando el 10% del elemento está visible
            threshold: 0.1 
        });

        // Observa todos los elementos que deben tener animación
        revealElements.forEach(el => observer.observe(el));
    }


    // ================================================================
    // 3. LÓGICA ESPECÍFICA: FILTROS DE PROYECTOS (Para proyectos.html)
    // ================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.proyectos-grid a'); // Selecciona todas las tarjetas de proyecto

    if (filterButtons.length > 0 && projectCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.getAttribute('data-filter');

                // 1. Manejo de la clase 'active' para los botones
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                // 2. Filtrado de las tarjetas de proyectos
                projectCards.forEach(card => {
                    // Ocultamos el elemento
                    card.style.display = 'none';

                    // Si el filtro es 'all' o la tarjeta contiene la clase del filtro (ej: project-industrial)
                    if (filter === 'all' || card.classList.contains(`project-${filter}`)) {
                        // Lo mostramos usando 'block' para mantener el flujo de la cuadrícula
                        card.style.display = 'block'; 
                    }
                });
            });
        });
    }


    // ================================================================
    // 4. MANEJO BÁSICO DEL FORMULARIO DE CONTACTO (contacto.html)
    // NOTA: Esto es solo un ejemplo de frontend. El envío real al email
    // requiere un script de backend (PHP, Node.js, etc.)
    // ================================================================
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    if (contactForm && formMessage) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            formMessage.style.color = 'var(--color-primary)';
            formMessage.textContent = 'Enviando solicitud...';

            // Simulación de envío (Reemplazar con código de backend real)
            setTimeout(() => {
                // Simulación de éxito
                contactForm.reset(); // Limpia los campos
                formMessage.style.color = '#28a745'; // Color verde de éxito
                formMessage.textContent = '✅ ¡Solicitud enviada con éxito! Te contactaremos pronto.';
            }, 2000);
        });
    }

});