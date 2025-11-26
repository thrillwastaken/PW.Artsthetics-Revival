// Page Navigation
function navigateTo(page) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });
    
    // Show selected page
    const selectedPage = document.getElementById(page);
    if (selectedPage) {
        selectedPage.classList.add('active');
        
        // Update cart display if on checkout
        if (page === 'checkout') {
            updateCheckoutDisplay();
        }
        
        // Scroll to top
        window.scrollTo(0, 0);
    }
}

// Hamburger Menu Toggle
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// Scroll effect for banner
window.addEventListener('scroll', function() {
    const bannerImage = document.getElementById('bannerImage');
    const welcomeMessage = document.getElementById('welcomeMessage');
    
    if (bannerImage && welcomeMessage) {
        const scrollPosition = window.scrollY;
        
        // Parallax effect
        bannerImage.style.transform = `translateY(${scrollPosition * 0.5}px)`;
        
        // Fade out welcome message as you scroll
        const maxScroll = 300;
        const opacity = Math.max(0, 1 - (scrollPosition / maxScroll));
        welcomeMessage.style.opacity = opacity;
    }
});

// Contact Form Submission
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                service: document.getElementById('service').value,
                message: document.getElementById('message').value,
                timestamp: new Date().toISOString()
            };
            
            // Save to localStorage (in real app, would send to server)
            let messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
            messages.push(formData);
            localStorage.setItem('contactMessages', JSON.stringify(messages));
            
            // Show success message
            alert('Thank you for your message! I will get back to you within 24-48 hours.');
            contactForm.reset();
        });
    }
});

// Logo click to go home
document.addEventListener('DOMContentLoaded', function() {
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', function() {
            navigateTo('home');
        });
    }
});
