// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach((el) => {
    observer.observe(el);
});

// Smooth scroll
function scrollToSection(id) {
    const element = document.getElementById(id);
    const offset = 80;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });
}

// Wholesale pricing calculator
function calculatePricing() {
    const volume = document.getElementById('volumeInput').value;
    const resultDiv = document.getElementById('pricingResult');
    
    if (!volume || volume < 100) {
        alert('Please enter a volume of at least 100 units');
        return;
    }

    let price;
    let tier;
    if (volume < 1000) { price = 1.10; tier = 'Tier 1 Entry'; }
    else if (volume < 5000) { price = 0.89; tier = 'Tier 2 Wholesale'; }
    else { price = 0.58; tier = 'Enterprise'; }

// Update UI with animation
    resultDiv.innerHTML = `
        <div style="animation: scaleIn 0.4s ease-out">
            Estimated Price: <strong style="color: var(--avocado-ripe); font-size: 1.8rem;">$${price.toFixed(2)}</strong> / unit
            <br><span style="background: rgba(104, 159, 56, 0.1); padding: 0.3rem 0.8rem; border-radius: 50px; font-size: 0.9rem; color: var(--avocado-olive); font-weight: 700;">${tier} Pricing</span>
        </div>
    `;
    resultDiv.style.display = 'block';
}

// Parallax Blobs
document.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    document.querySelectorAll('.blob').forEach((blob, index) => {
        const speed = (index + 1) * 30;
        const xOffset = (window.innerWidth / 2 - e.clientX) / speed;
        const yOffset = (window.innerHeight / 2 - e.clientY) / speed;
        blob.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
    });
});

// Form handling
function handleSubmit(e) {
    e.preventDefault();
    alert('Thanks for your inquiry!');
    e.target.reset();
}

// Toggle business fields
function toggleBusinessFields() {
    const type = document.getElementById('businessType').value;
    const volumeField = document.getElementById('volumeField');
    volumeField.style.display = (type === 'retail') ? 'none' : 'block';
}

// Mobile menu toggle (placeholder for now)
function toggleMobileMenu() {
    alert('Mobile menu clicked');
}
