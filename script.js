// --- Navbar Scroll Effect ---
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// --- Scroll Reveal Animation ---
const cards = document.querySelectorAll('.project-card');

const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0) scale(1)';
            // Unobserve after revealing to keep it visible
            observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

cards.forEach((card, index) => {
    // Initial hidden state
    card.style.opacity = 0;
    card.style.transform = 'translateY(30px) scale(0.95)';
    // Add a slight stagger effect based on the card's index
    card.style.transition = `all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${index * 0.1}s`;
    
    observer.observe(card);
});

// --- Dynamic Card Glow Effect ---
// This tracks the mouse over cards to create a subtle ambient glow following the cursor
document.getElementById('projects').onmousemove = e => {
    for(const card of document.querySelectorAll('.project-card')) {
        const rect = card.getBoundingClientRect(),
              x = e.clientX - rect.left,
              y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    };
}