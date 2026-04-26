// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Currency Configuration
const exchangeRates = {
    EUR: 0.93,
    GBP: 0.79,
    KES: 132.50
};

function formatCurrency(usd) {
    const eur = (usd * exchangeRates.EUR).toFixed(2);
    const gbp = (usd * exchangeRates.GBP).toFixed(2);
    const kes = Math.round(usd * exchangeRates.KES);
    return `€${eur} | £${gbp} | KES ${kes}`;
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.price').forEach(el => {
        const usdVal = el.getAttribute('data-usd');
        if(usdVal) {
            const num = parseFloat(usdVal);
            const equiv = document.createElement('div');
            equiv.style.fontSize = '0.75rem';
            equiv.style.color = '#666';
            equiv.style.marginTop = '4px';
            equiv.style.fontWeight = '500';
            equiv.innerText = `≈ ${formatCurrency(num)}`;
            el.appendChild(equiv);
        }
    });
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
            <div style="font-size: 0.9rem; color: #666; margin-top: 0.25rem;">≈ ${formatCurrency(price)}</div>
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

// Dashboard Tab Switching
document.querySelectorAll('.dashboard-nav-item').forEach(item => {
    item.addEventListener('click', () => {
        // Remove active class from all nav items and tabs
        document.querySelectorAll('.dashboard-nav-item').forEach(nav => nav.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));

        // Add active class to clicked nav item
        item.classList.add('active');

        // Show corresponding tab content
        const tabId = item.getAttribute('data-tab');
        const tabContent = document.getElementById(`tab-${tabId}`);
        if (tabContent) {
            tabContent.classList.add('active');
        }
    });
});

// Form handling with Formspree AJAX integration
async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const statusDiv = document.getElementById('formStatus');
    const actionUrl = form.getAttribute('action');

    // Simulate success if the user hasn't put in their custom Formspree ID yet
    if (actionUrl.includes('YOUR_FORM_ID')) {
        statusDiv.style.display = 'block';
        statusDiv.innerText = '✓ Prototype Success: Email would be sent!';
        form.reset();
        setTimeout(() => { statusDiv.style.display = 'none'; }, 5000);
        return;
    }

    // Live AJAX Submission
    statusDiv.style.display = 'block';
    statusDiv.innerText = 'Sending...';
    try {
        const response = await fetch(actionUrl, {
            method: 'POST',
            body: new FormData(form),
            headers: { 'Accept': 'application/json' }
        });
        
        if (response.ok) {
            statusDiv.innerText = '✓ Inquiry Sent Successfully!';
            form.reset();
        } else {
            statusDiv.innerText = 'Oops! There was a problem submitting your form.';
            statusDiv.style.color = '#d32f2f';
        }
    } catch (error) {
        statusDiv.innerText = 'Oops! Network error occurred.';
        statusDiv.style.color = '#d32f2f';
    }
    
    setTimeout(() => { 
        statusDiv.style.display = 'none'; 
        statusDiv.style.color = 'var(--avocado-ripe)'; 
    }, 5000);
}

// Toggle business fields
function toggleBusinessFields() {
    const type = document.getElementById('businessType').value;
    const volumeField = document.getElementById('volumeField');

    volumeField.style.display = (type === 'retail') ? 'none' : 'block';
}

// Mobile menu toggle
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');

    const btn = document.querySelector('.mobile-menu-btn');
    if (navLinks.classList.contains('active')) {
        btn.innerHTML = '✕';
    } else {
        btn.innerHTML = '☰';
    }
}

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            document.querySelector('.mobile-menu-btn').innerHTML = '☰';
        }
    });
});

// Auth Logic
function handleLogin(e) {
    if (e) e.preventDefault();
    sessionStorage.setItem('isAuth', 'true');
    window.location.href = 'dashboard.html';
}

function handleLogout(e) {
    if (e) e.preventDefault();
    sessionStorage.removeItem('isAuth');
    window.location.href = 'login.html';
}
