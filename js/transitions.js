// Smooth transitions between pages and interactive elements for the memory book website.

document.addEventListener("DOMContentLoaded", function() {
    // Page transition on link clicks
    const links = document.querySelectorAll('a[href*="page"], button[onclick*="page"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.tagName === 'BUTTON') return; // Let button handle its own click
            e.preventDefault();
            const targetUrl = this.getAttribute('href');

            // Add fade-out effect
            document.body.classList.add('fade-out');

            setTimeout(() => {
                window.location.href = targetUrl;
            }, 500);
        });
    });

    // Gallery image enlargement
    const galleryImages = document.querySelectorAll('.gallery img');
    galleryImages.forEach(img => {
        img.addEventListener('click', function() {
            this.classList.toggle('enlarged');
        });
    });

    // Add entrance animation to page content
    const page = document.querySelector('.page');
    if (page) {
        page.style.opacity = '0';
        page.style.transform = 'translateY(20px)';
        setTimeout(() => {
            page.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            page.style.opacity = '1';
            page.style.transform = 'translateY(0)';
        }, 100);
    }
});

// CSS for fade-out and enlargement effects
const style = document.createElement('style');
style.innerHTML = `
    body.fade-out {
        opacity: 0;
        transition: opacity 0.5s ease;
    }

    .gallery img.enlarged {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(1.5);
        z-index: 1000;
        cursor: zoom-out;
        box-shadow: 0 0 20px rgba(0,0,0,0.5);
    }

    .gallery img.enlarged:hover {
        transform: translate(-50%, -50%) scale(1.6);
    }
`;
document.head.appendChild(style);