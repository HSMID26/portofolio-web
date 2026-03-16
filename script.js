// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active navigation highlight
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(var(--bg-primary-rgb), 0.95)';
    } else {
        navbar.style.backgroundColor = 'rgba(var(--bg-primary-rgb), 0.8)';
    }
});

// Add RGB variables for transparency
const style = getComputedStyle(document.body);
const bgColor = style.getPropertyValue('--bg-primary').trim();

// Convert hex to rgb (simplified)
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

// Update on theme change
const observer = new MutationObserver(() => {
    const newBg = getComputedStyle(document.body).getPropertyValue('--bg-primary').trim();
    const rgb = hexToRgb(newBg);
    if (rgb) {
        document.documentElement.style.setProperty('--bg-primary-rgb', `${rgb.r}, ${rgb.g}, ${rgb.b}`);
    }
});

observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });

// Initial set
const initialBg = getComputedStyle(document.body).getPropertyValue('--bg-primary').trim();
const initialRgb = hexToRgb(initialBg);
if (initialRgb) {
    document.documentElement.style.setProperty('--bg-primary-rgb', `${initialRgb.r}, ${initialRgb.g}, ${initialRgb.b}`);
}