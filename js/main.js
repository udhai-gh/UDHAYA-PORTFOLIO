/**
 * Udhayakrishna D — Main Portfolio Scripts
 * Theme Management, Typing Animation, Navigation, Certificate Modal, Toasts & Contact
 */

// 1. Theme Accent Switcher Management
const THEMES = ['cyan', 'violet', 'emerald', 'indigo'];
const DEFAULT_THEME = 'cyan';

window.setThemeAccent = function(themeName) {
    if (!THEMES.includes(themeName)) themeName = DEFAULT_THEME;
    
    document.documentElement.setAttribute('data-theme', themeName);
    localStorage.setItem('udhaya-portfolio-theme', themeName);

    // Update active state on dropdown buttons
    document.querySelectorAll('.theme-option').forEach(btn => {
        if (btn.getAttribute('data-theme') === themeName) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Update theme indicator dot in navbar
    const indicator = document.getElementById('current-theme-indicator');
    if (indicator) {
        indicator.className = `theme-indicator dot-${themeName}`;
    }

    const themeLabel = document.getElementById('current-theme-label');
    if (themeLabel) {
        const names = {
            cyan: 'Cyan',
            violet: 'Violet',
            emerald: 'Emerald',
            indigo: 'Indigo'
        };
        themeLabel.textContent = names[themeName] || 'Cyan';
    }
};

// Initialize Theme from localStorage or Default
const savedTheme = localStorage.getItem('udhaya-portfolio-theme') || DEFAULT_THEME;
window.setThemeAccent(savedTheme);

// 1b. Light / Dark Mode Management
const DEFAULT_MODE = 'dark';

window.setColorMode = function(mode) {
    const validMode = mode === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-mode', validMode);
    localStorage.setItem('udhaya-portfolio-mode', validMode);

    const modeIcon = document.getElementById('mode-toggle-icon');
    if (modeIcon) {
        modeIcon.className = validMode === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
};

const savedMode = localStorage.getItem('udhaya-portfolio-mode') || DEFAULT_MODE;
window.setColorMode(savedMode);

document.addEventListener('DOMContentLoaded', () => {
    const modeToggleBtn = document.getElementById('mode-toggle-btn');
    if (modeToggleBtn) {
        modeToggleBtn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-mode') || 'dark';
            const next = current === 'dark' ? 'light' : 'dark';
            window.setColorMode(next);
            showToast(`Switched to ${next.toUpperCase()} mode`, next === 'light' ? 'fa-sun' : 'fa-moon');
        });
    }
    // Dropdown toggle
    const themeBtn = document.getElementById('theme-toggle-btn');
    const themeDropdown = document.getElementById('theme-dropdown');

    if (themeBtn && themeDropdown) {
        themeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            themeDropdown.classList.toggle('show');
        });

        document.addEventListener('click', (e) => {
            if (!themeDropdown.contains(e.target) && e.target !== themeBtn) {
                themeDropdown.classList.remove('show');
            }
        });

        document.querySelectorAll('.theme-option').forEach(opt => {
            opt.addEventListener('click', () => {
                const selected = opt.getAttribute('data-theme');
                window.setThemeAccent(selected);
                themeDropdown.classList.remove('show');
                showToast(`Accent theme switched to ${selected.toUpperCase()}`, 'fa-palette');
            });
        });
    }

    // 2. Typing Animation in Hero
    const heroTyping = document.getElementById('hero-typing-text');
    if (heroTyping) {
        const phrases = [
            "B.Tech Information Technology Student",
            "Aspiring Software Developer",
            "DSA & Full Stack Enthusiast",
            "Karpagam College of Engineering"
        ];
        let pIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentPhrase = phrases[pIndex];

            if (isDeleting) {
                heroTyping.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
            } else {
                heroTyping.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
            }

            let speed = isDeleting ? 40 : 80;

            if (!isDeleting && charIndex === currentPhrase.length) {
                speed = 2200; // Pause when word complete
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                pIndex = (pIndex + 1) % phrases.length;
                speed = 500;
            }

            setTimeout(type, speed);
        }

        setTimeout(type, 800);
    }

    // 3. Navbar & Scroll Progress
    const navbar = document.getElementById('main-navbar');
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset || document.documentElement.scrollTop;

        // Navbar scrolled class
        if (scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Scroll Progress Bar
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (docHeight > 0 && scrollProgress) {
            const percent = (scrollY / docHeight) * 100;
            scrollProgress.style.width = percent + '%';
        }

        // Back to top visibility
        if (backToTop) {
            if (scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }

        // Active link highlighting
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 140;
            const sectionHeight = section.offsetHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 4. Mobile Navigation Drawer
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = navToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fas fa-times';
            } else {
                icon.className = 'fas fa-bars';
            }
        });

        // Close mobile menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = navToggle.querySelector('i');
                if (icon) icon.className = 'fas fa-bars';
            });
        });
    }

    // 5. Certificate Modal Viewer
    const certModal = document.getElementById('cert-modal');
    const modalTitle = document.getElementById('modal-cert-title');
    const modalIssuer = document.getElementById('modal-cert-issuer');
    const modalScore = document.getElementById('modal-cert-score');
    const modalCode = document.getElementById('modal-cert-code');
    const modalIframe = document.getElementById('modal-cert-iframe');
    const modalDownload = document.getElementById('modal-cert-download');
    const modalClose = document.getElementById('modal-close-btn');

    window.openCertificate = function(title, pdfFile, issuer, score, code, date) {
        if (!certModal) return;

        if (modalTitle) modalTitle.textContent = title;
        if (modalIssuer) modalIssuer.textContent = issuer;
        if (modalScore) modalScore.textContent = score ? `Score: ${score}` : '';
        if (modalCode) modalCode.textContent = code ? `ID: ${code}` : '';
        if (modalIframe) modalIframe.src = pdfFile;
        if (modalDownload) {
            modalDownload.href = pdfFile;
            modalDownload.setAttribute('download', pdfFile);
        }

        certModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    function closeCertModal() {
        if (!certModal) return;
        certModal.classList.remove('active');
        if (modalIframe) modalIframe.src = '';
        document.body.style.overflow = '';
    }

    if (modalClose) {
        modalClose.addEventListener('click', closeCertModal);
    }

    if (certModal) {
        certModal.addEventListener('click', (e) => {
            if (e.target === certModal) {
                closeCertModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && certModal && certModal.classList.contains('active')) {
            closeCertModal();
        }
    });

    // 6. Copy to Clipboard Utility
    window.copyText = function(text, label) {
        navigator.clipboard.writeText(text).then(() => {
            showToast(`${label || 'Copied'} copied to clipboard!`, 'fa-check-circle');
        }).catch(() => {
            // Fallback
            const temp = document.createElement('textarea');
            temp.value = text;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
            showToast(`${label || 'Copied'} copied!`, 'fa-check-circle');
        });
    };

    // 7. Toast Notification Utility
    window.showToast = function(message, iconClass = 'fa-info-circle') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="fas ${iconClass}"></i><span>${message}</span>`;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(50px)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3200);
    };

    // 8. Contact Form Handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const message = document.getElementById('contact-message').value.trim();

            if (!name || !email || !message) {
                showToast('Please fill out all fields before sending.', 'fa-exclamation-triangle');
                return;
            }

            const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
            const body = encodeURIComponent(`Hello Udhayakrishna,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
            
            showToast('Opening your email client to send message...', 'fa-paper-plane');
            window.location.href = `mailto:717825f255@kce.ac.in?subject=${subject}&body=${body}`;
        });
    }

    // 9. Smooth Scroll Reveal Observer
    const revealEls = document.querySelectorAll('.reveal');
    if (revealEls.length > 0) {
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12 });

            revealEls.forEach(el => observer.observe(el));
        } else {
            revealEls.forEach(el => el.classList.add('visible'));
        }
    }
});
