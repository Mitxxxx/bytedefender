// Language toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    const langId = document.getElementById('lang-id');
    const langEn = document.getElementById('lang-en');
    const translatableElements = document.querySelectorAll('[data-id]');

    function setLanguage(language) {
        translatableElements.forEach(element => {
            if (language === 'en') {
                element.textContent = element.getAttribute('data-en');
            } else {
                element.textContent = element.getAttribute('data-id');
            }
        });

        // Update active language toggle
        if (language === 'en') {
            langId.classList.remove('active');
            langEn.classList.add('active');
        } else {
            langEn.classList.remove('active');
            langId.classList.add('active');
        }

        // Update document language
        document.documentElement.lang = language;
    }

    // Event listeners for language toggle
    langId.addEventListener('click', function() {
        setLanguage('id');
    });

    langEn.addEventListener('click', function() {
        setLanguage('en');
    });

    // Set default language to Indonesian
    setLanguage('id');

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Login modal functionality
    const loginBox = document.querySelector('.login-box');
    const modal = document.createElement('div');
    modal.innerHTML = `
        <div class="modal-overlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.5); display: none; justify-content: center; align-items: center; z-index: 1000;">
            <div class="modal-content" style="background: white; padding: 20px; border-radius: 8px; max-width: 400px; width: 90%; text-align: center;">
                <h2 data-id="Masuk ke Akun Anda" data-en="Log In to Your Account">Masuk ke Akun Anda</h2>
                <form id="login-form">
                    <input type="email" placeholder="Email" required style="width: 100%; padding: 10px; margin: 10px 0; border: 1px solid #ccc; border-radius: 4px;">
                    <input type="password" placeholder="Password" required style="width: 100%; padding: 10px; margin: 10px 0; border: 1px solid #ccc; border-radius: 4px;">
                    <button type="submit" style="background: #005EB8; color: white; border: none; padding: 10px 20px; border-radius: 4px; cursor: pointer;">Login</button>
                </form>
                <button class="close-modal" style="margin-top: 10px; background: none; border: none; color: #005EB8; cursor: pointer;">Close</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    const modalOverlay = modal.querySelector('.modal-overlay');
    const closeModalBtn = modal.querySelector('.close-modal');
    const loginForm = modal.querySelector('#login-form');

    loginBox.addEventListener('click', function() {
        modalOverlay.style.display = 'flex';
    });

    closeModalBtn.addEventListener('click', function() {
        modalOverlay.style.display = 'none';
    });

    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            modalOverlay.style.display = 'none';
        }
    });

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Login functionality would be implemented here.');
        modalOverlay.style.display = 'none';
    });

    // Scroll-based animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll('.hero, .mockup-image');
    animatedElements.forEach(el => {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });

    // Typing effect for hero title
    const heroTitle = document.querySelector('.hero-text h1');
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';
    let i = 0;
    function typeWriter() {
        if (i < originalText.length) {
            heroTitle.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }
    setTimeout(typeWriter, 1000); // Start after header animation
});
