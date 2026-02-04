document.addEventListener('DOMContentLoaded', () => {

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                // Header height offset
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // Mobile Menu Toggle (Simple Implementation)
    const burger = document.querySelector('.header__burger');
    const menu = document.querySelector('.header__menu');

    if (burger) {
        const toggleMenu = () => {
            const isMenuOpen = menu.style.display === 'flex';
            if (isMenuOpen) {
                menu.style.display = 'none';
                // Clean up inline styles
                menu.removeAttribute('style');
            } else {
                menu.style.display = 'flex';
                // Basic mobile menu styling injection
                menu.style.position = 'absolute';
                menu.style.top = '70px';
                menu.style.left = '0';
                menu.style.width = '100%';
                menu.style.backgroundColor = 'white';
                menu.style.flexDirection = 'column';
                menu.style.padding = '20px';
                menu.style.boxShadow = '0 5px 10px rgba(0,0,0,0.1)';
            }
            // Animate burger icon (optional, can add class transform)
            burger.classList.toggle('active');
        };

        burger.addEventListener('click', toggleMenu);

        // Close menu when a link is clicked
        const menuLinks = menu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) { // Only on mobile
                    menu.style.display = 'none';
                    menu.removeAttribute('style');
                    burger.classList.remove('active');
                }
            });
        });
    }

    // Fade-in animation on scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);

    });

    // Contact Form Handling
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;

            // Get form data
            const name = contactForm.querySelector('input[placeholder="Ваше имя"]').value;
            const contact = contactForm.querySelector('input[placeholder="Ваш контакт (Telegram/WhatsApp)"]').value;
            const message = contactForm.querySelector('textarea').value;

            // Basic validation
            if (!name || !contact) {
                alert('Пожалуйста, заполните имя и контактные данные.');
                return;
            }

            // Set loading state
            submitBtn.textContent = 'Отправка...';
            submitBtn.disabled = true;

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ name, contact, message }),
                });

                const result = await response.json();

                if (response.ok) {
                    alert('Спасибо! Ваша заявка успешно отправлена. Я свяжусь с вами в ближайшее время.');
                    contactForm.reset();
                } else {
                    throw new Error(result.error || 'Ошибка отправки');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Произошла ошибка при отправке заявки. Пожалуйста, попробуйте позже или напишите мне в Telegram напрямую.');
            } finally {
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }
});

// Add CSS for fade-in animation
const style = document.createElement('style');
style.innerHTML = `
    .fade-in {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    .visible {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);