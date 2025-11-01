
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

    // Email login functionality
    const loginBox = document.querySelector('.login-box');
    const loginModal = document.createElement('div');
    loginModal.innerHTML = `
        <div class="modal-overlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.5); display: none; justify-content: center; align-items: center; z-index: 1000;">
            <div class="modal-content" style="background: white; padding: 20px; border-radius: 8px; max-width: 400px; width: 90%; text-align: center;">
                <h2 data-id="Masuk dengan Email" data-en="Log In with Email">Masuk dengan Email</h2>
                <form id="email-login-form">
                    <input type="email" id="email-input" placeholder="Masukkan email Anda" data-id="Masukkan email Anda" data-en="Enter your email" required style="width: 100%; padding: 10px; margin: 10px 0; border: 1px solid #ccc; border-radius: 4px;">
                    <button type="submit" data-id="Masuk" data-en="Log In" style="background: #005EB8; color: white; border: none; padding: 10px 20px; border-radius: 4px; cursor: pointer;">Masuk</button>
                </form>
                <button class="close-modal" data-id="Tutup" data-en="Close" style="margin-top: 10px; background: none; border: none; color: #005EB8; cursor: pointer;">Tutup</button>
            </div>
        </div>
    `;
    document.body.appendChild(loginModal);

    const modalOverlay = loginModal.querySelector('.modal-overlay');
    const closeModalBtn = loginModal.querySelector('.close-modal');
    const emailForm = loginModal.querySelector('#email-login-form');
    const emailInput = loginModal.querySelector('#email-input');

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

    emailForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = emailInput.value.trim();
        if (email) {
            const domain = email.split('@')[1];
            let loginUrl = '';

            // Map common email domains to their login URLs
            switch (domain) {
                case 'gmail.com':
                case 'googlemail.com':
                    loginUrl = 'https://mail.google.com';
                    break;
                case 'yahoo.com':
                case 'yahoo.co.id':
                    loginUrl = 'https://mail.yahoo.com';
                    break;
                case 'outlook.com':
                case 'hotmail.com':
                case 'live.com':
                    loginUrl = 'https://outlook.live.com';
                    break;
                case 'icloud.com':
                    loginUrl = 'https://www.icloud.com/mail';
                    break;
                default:
                    // For unknown domains, try to construct a common mail URL
                    loginUrl = `https://mail.${domain}`;
                    break;
            }

            window.open(loginUrl, '_blank');
            modalOverlay.style.display = 'none';
        } else {
            alert(document.documentElement.lang === 'en' ? 'Please enter a valid email.' : 'Masukkan email yang valid.');
        }
    });

    // Update modal text on language change
    function updateModalLanguage() {
        const lang = document.documentElement.lang;
        const h2 = loginModal.querySelector('h2');
        const btn = loginModal.querySelector('button[type="submit"]');
        const closeBtn = loginModal.querySelector('.close-modal');
        const input = loginModal.querySelector('#email-input');

        h2.textContent = lang === 'en' ? h2.getAttribute('data-en') : h2.getAttribute('data-id');
        btn.textContent = lang === 'en' ? btn.getAttribute('data-en') : btn.getAttribute('data-id');
        closeBtn.textContent = lang === 'en' ? closeBtn.getAttribute('data-en') : closeBtn.getAttribute('data-id');
        input.placeholder = lang === 'en' ? input.getAttribute('data-en') : input.getAttribute('data-id');
    }

    // Override setLanguage to update modal
    const originalSetLanguageLogin = window.setLanguage || function(language) {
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
        updateModalLanguage();
    };

    window.setLanguage = originalSetLanguageLogin;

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

    // Modal functionality for "Pelajari Lebih Lanjut" button
    const learnMoreBtn = document.getElementById('learn-more-btn');
    const thankYouModal = document.getElementById('modal');
    const closeThankYouModalBtn = thankYouModal.querySelector('.close-modal');

    learnMoreBtn.addEventListener('click', function() {
        thankYouModal.style.display = 'flex';
    });

    closeThankYouModalBtn.addEventListener('click', function() {
        thankYouModal.style.display = 'none';
    });

    thankYouModal.addEventListener('click', function(e) {
        if (e.target === thankYouModal) {
            thankYouModal.style.display = 'none';
        }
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

    // Override setLanguage without payment modal update (for all pages except payment.html)
    const originalSetLanguage = window.setLanguage || function(language) {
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
        updateModalLanguage();
    };

    window.setLanguage = originalSetLanguage;
});
