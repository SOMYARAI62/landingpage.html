// Wait for the HTML document to be fully loaded
document.addEventListener('DOMContentLoaded', () => {

    // 1. Interactive Action: Click events for buttons
    const getStartedButtons = document.querySelectorAll('.primary-btn, .cta-button');
    
    getStartedButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // If it's a dummy link like #signup, show a friendly alert
            if(button.getAttribute('href') === '#signup') {
                e.preventDefault();
                alert('Welcome to SaaSify! Signup modal or page will open here.');
            }
        });
    });

    // 2. Smooth Scrolling for Navbar Links (matches HTML navigation hrefs)
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // 3. Dynamic Header Styling on Scroll (interacts with the CSS header element)
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.05)';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        } else {
            header.style.boxShadow = 'none';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.85)';
        }
    });

});