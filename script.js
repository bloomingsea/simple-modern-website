// --------------------------------------------------------------------------
//                               INTERSECTION OBSERVER
// --------------------------------------------------------------------------
// This observer handles the "fade-in on scroll" animation.
// It looks for elements with the class 'hidden' and adds 'visible' when they viewport.

document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        root: null, // use the viewport
        threshold: 0.1, // trigger when 10% of the element is visible
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Stop observing once it has faded in (optional, usually better for performance)
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));
});

// --------------------------------------------------------------------------
//                                 MOBILE MENU
// --------------------------------------------------------------------------
// (Optional future enhancement: toggle .nav-links visibility on .hamburger click)
// For this simple version, we'll log to console or add a basic toggle if requested.
// Adding a simple one below for completeness.

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        // Simple toggle for display - in a real app, toggle a class like 'nav-active'
        const isClosed = navLinks.style.display === 'none' || navLinks.style.display === '';
        navLinks.style.display = isClosed ? 'flex' : 'none';
        
        if (isClosed) {
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '60px';
            navLinks.style.right = '0';
            navLinks.style.backgroundColor = 'white';
            navLinks.style.width = '100%';
            navLinks.style.padding = '1rem';
            navLinks.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1)';
        } else {
            navLinks.style = ''; // clear inline styles
        }
    });
}
