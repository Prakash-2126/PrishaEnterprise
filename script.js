document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');

    if (btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });
    }

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            if (menu) {
                menu.classList.add('hidden'); // Close mobile menu if open
            }
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Handle "Get Quote" clicks to pre-fill message
    const quoteButtons = document.querySelectorAll('a[data-product]');
    const messageInput = document.getElementById('message');

    if (quoteButtons.length > 0 && messageInput) {
        quoteButtons.forEach(button => {
            button.addEventListener('click', () => {
                const productName = button.getAttribute('data-product');
                messageInput.value = `I am interested in getting a quote for ${productName}. Please provide more details.`;
            });
        });
    }

    // Form Submission Handler (Mock)
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            alert('Thank you for contacting Prisha Enterprise. Our team will connect with you shortly.');
            contactForm.reset();
        });
    }
});
