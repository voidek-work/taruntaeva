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
    const headerBtn = document.querySelector('.header__btn');

    if(burger) {
        burger.addEventListener('click', () => {
            menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
            headerBtn.style.display = headerBtn.style.display === 'inline-block' ? 'none' : 'inline-block';
            
            // Basic mobile menu styling injection
            if(menu.style.display === 'flex') {
                menu.style.position = 'absolute';
                menu.style.top = '70px';
                menu.style.left = '0';
                menu.style.width = '100%';
                menu.style.backgroundColor = 'white';
                menu.style.flexDirection = 'column';
                menu.style.padding = '20px';
                menu.style.boxShadow = '0 5px 10px rgba(0,0,0,0.1)';
                
                // Add header btn to mobile menu
                headerBtn.style.display = 'block';
                headerBtn.style.margin = '0 auto';
                headerBtn.style.width = 'fit-content';
            }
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