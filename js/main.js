/**
 * Udhayakrishna D — Portfolio Core Scripts
 * Light/Dark Mode, Navigation, Certificate Modal, Clipboard, Toasts & Scroll Reveal
 */

const DEFAULT_MODE = 'dark';

window.setColorMode = function (mode) {
    const validMode = mode === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-mode', validMode);
    localStorage.setItem('udhaya-portfolio-mode', validMode);

    const modeIcon = document.getElementById('mode-toggle-icon');
    if (modeIcon) {
        modeIcon.className = validMode === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
};

window.setColorMode(localStorage.getItem('udhaya-portfolio-mode') || DEFAULT_MODE);

document.addEventListener('DOMContentLoaded', () => {
    // 1. Light / Dark Mode Toggle
    const modeToggleBtn = document.getElementById('mode-toggle-btn');
    if (modeToggleBtn) {
        modeToggleBtn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-mode') || 'dark';
            const next = current === 'dark' ? 'light' : 'dark';
            window.setColorMode(next);
            showToast(`Switched to ${next} mode`, next === 'light' ? 'fa-sun' : 'fa-moon');
        });
    }

    // 2. Navbar, Scroll Progress & Back-to-Top
    const navbar = document.getElementById('main-navbar');
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset || document.documentElement.scrollTop;

        if (navbar) {
            navbar.classList.toggle('scrolled', scrollY > 36);
        }

        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (docHeight > 0 && scrollProgress) {
            scrollProgress.style.width = `${(scrollY / docHeight) * 100}%`;
        }

        if (backToTop) {
            backToTop.classList.toggle('visible', scrollY > 480);
        }

        let currentId = '';
        sections.forEach(section => {
            if (scrollY >= section.offsetTop - 150) {
                currentId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
        });
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 3. Mobile Navigation Drawer
    const navToggle = document.getElementById('nav-toggle');
    const sidebar = document.getElementById('main-navbar');

    if (navToggle && sidebar) {
        navToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            const icon = navToggle.querySelector('i');
            if (icon) {
                icon.className = sidebar.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
            }
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                sidebar.classList.remove('active');
                const icon = navToggle.querySelector('i');
                if (icon) icon.className = 'fas fa-bars';
            });
        });
    }

    // 4. Certificate PDF Modal
    const certModal = document.getElementById('cert-modal');
    const modalTitle = document.getElementById('modal-cert-title');
    const modalIssuer = document.getElementById('modal-cert-issuer');
    const modalScore = document.getElementById('modal-cert-score');
    const modalCode = document.getElementById('modal-cert-code');
    const modalIframe = document.getElementById('modal-cert-iframe');
    const modalDownload = document.getElementById('modal-cert-download');
    const modalClose = document.getElementById('modal-close-btn');

    window.openCertificate = function (title, pdfFile, issuer, score, code) {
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

    if (modalClose) modalClose.addEventListener('click', closeCertModal);
    if (certModal) {
        certModal.addEventListener('click', (e) => {
            if (e.target === certModal) closeCertModal();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && certModal && certModal.classList.contains('active')) {
            closeCertModal();
        }
    });

    // 5. Copy to Clipboard & Toast
    window.copyText = function (text, label) {
        navigator.clipboard.writeText(text).then(() => {
            showToast(`${label || 'Text'} copied to clipboard!`, 'fa-check-circle');
        }).catch(() => {
            const temp = document.createElement('textarea');
            temp.value = text;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
            showToast(`${label || 'Text'} copied!`, 'fa-check-circle');
        });
    };

    window.showToast = function (message, iconClass = 'fa-info-circle') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="fas ${iconClass}"></i><span>${message}</span>`;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(40px)';
            toast.style.transition = 'all 0.25s ease';
            setTimeout(() => toast.remove(), 250);
        }, 3000);
    };

    // 6. Contact Form (mailto)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const message = document.getElementById('contact-message').value.trim();

            if (!name || !email || !message) {
                showToast('Please fill out all fields.', 'fa-exclamation-triangle');
                return;
            }

            const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
            const body = encodeURIComponent(`Hello Udhayakrishna,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
            showToast('Opening your email client...', 'fa-paper-plane');
            window.location.href = `mailto:udhayadurai.0804@gmail.com?subject=${subject}&body=${body}`;
        });
    }

    // 7. Smooth Scroll Reveal Observer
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
            }, { threshold: 0.1 });

            revealEls.forEach(el => observer.observe(el));
        } else {
            revealEls.forEach(el => el.classList.add('visible'));
        }
    }
});
