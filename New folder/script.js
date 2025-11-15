document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

let appData = {};

/**
 * Main initialization function
 */
async function initApp() {
    setupIntro();
    setupEventListeners();
    
    try {
        appData = await loadData();
        populateHTML();
        setupTypewriter();
        setupScrollAnimations();
    } catch (error) {
        console.error("Failed to initialize app:", error);
    }
}

/**
 * Handles the 3D Intro animation and fade-out
 */
function setupIntro() {
    const loader = document.getElementById('intro-loader');
    const mainContent = document.getElementById('main-content');
    
    // Total intro duration matches CSS animation delays
    setTimeout(() => {
        loader.style.opacity = '0';
        mainContent.style.opacity = '1';
        
        // Remove loader from DOM after transition to improve performance
        setTimeout(() => {
            loader.style.display = 'none';
        }, 1500); // Matches CSS transition duration
        
    }, 5000); // 5-second intro
}

/**
 * Fetches data from data.json
 */
async function loadData() {
    try {
        const response = await fetch('data.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error("Could not fetch data.json:", error);
        return {}; // Return empty object on failure
    }
}

/**
 * Populates all sections of the website with data
 */
function populateHTML() {
    if (!appData) return;

    // 1. Personal Info & Hero
    populateFields('[data-personal]', appData.personalInfo);
    populateFields('[data-contact]', appData.contactInfo);
    
    // 2. Skills
    populateSkills(appData.skills);
    
    // 3. Projects
    populateProjects(appData.projects);
    
    // 4. Free Fire
    populatePricing(appData.freeFire.items);
    populateReviews(appData.freeFire.reviews);
    
    // 5. Trading
    populateFields('[data-trading]', appData.trading);
    
    // 6. Education
    populateEducation(appData.education);
    
    // 7. Hobbies
    populateHobbies(appData.hobbies);

    // 8. Footer Year
    document.getElementById('footer-year').textContent = new Date().getFullYear();
}

/**
 * Generic helper to populate fields based on data attributes
 */
function populateFields(selector, data) {
    document.querySelectorAll(selector).forEach(el => {
        const key = el.dataset[Object.keys(el.dataset)[0]]; // e.g., 'name' from 'data-personal'
        if (data && data[key]) {
            el.textContent = data[key];
        }
    });
}

/**
 * 3D Typewriter Effect for Hero Section
 */
function setupTypewriter() {
    const target = document.getElementById('typewriter');
    const words = appData.personalInfo.typewriterRoles;
    if (!target || !words || words.length === 0) return;

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentWord = words[wordIndex];
        const typeSpeed = isDeleting ? 75 : 150;

        // Type or delete
        if (isDeleting) {
            target.textContent = currentWord.substring(0, charIndex--);
        } else {
            target.textContent = currentWord.substring(0, charIndex++);
        }

        // Change state
        if (!isDeleting && charIndex === currentWord.length) {
            // Pause at end of word
            setTimeout(() => isDeleting = true, 2000);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }

        setTimeout(type, typeSpeed);
    }
    
    type();
}

/**
 * Populates the Skills section with 3D progress bars
 */
function populateSkills(skills) {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;
    
    grid.innerHTML = skills.map(skill => `
        <div class="skill-item">
            <h3>${skill.name}</h3>
            <div class="progress-bar-container">
                <div class="progress-bar" style="--skill-level: ${skill.level / 100};"></div>
            </div>
        </div>
    `).join('');
}

/**
 * Populates the Projects section with 3D flip cards
 */
function populateProjects(projects) {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;
    
    grid.innerHTML = projects.map(project => `
        <div class="project-card">
            <div class="project-card-inner">
                <div class="project-card-front">
                    <h3>${project.title}</h3>
                    <p>${project.type}</p>
                </div>
                <div class="project-card-back">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <a href="${project.link || '#'}" target="_blank">View Details</a>
                </div>
            </div>
        </div>
    `).join('');
}

/**
 * Populates the Free Fire pricing table
 */
function populatePricing(items) {
    const table = document.getElementById('pricing-table');
    if (!table) return;
    
    table.innerHTML = items.map(item => `
        <div class="pricing-card">
            <div class="pricing-card-content">
                <h3>${item.name}</h3>
                <div class="price">${item.price}</div>
                <ul>
                    ${item.features.map(f => `<li>${f}</li>`).join('')}
                </ul>
                <a href="#" class="cta-button">Purchase Now</a>
            </div>
        </div>
    `).join('');
}

/**
 * Populates the Free Fire reviews with 3D star ratings
 */
function populateReviews(reviews) {
    const container = document.getElementById('reviews-container');
    if (!container) return;
    
    container.innerHTML = reviews.map(review => `
        <div class="review-card">
            <div class="star-rating">
                ${generateStarRating(review.rating)}
            </div>
            <p>"${review.comment}"</p>
            <span class="reviewer">- ${review.user}</span>
        </div>
    `).join('');
}

/**
 * Helper function to generate 3D star rating HTML
 */
function generateStarRating(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<span class="star filled">★</span>';
        } else {
            stars += '<span class="star empty">☆</span>';
        }
    }
    return stars;
}

/**
 * Populates the Education 3D timeline
 */
function populateEducation(education) {
    const timeline = document.getElementById('timeline');
    if (!timeline) return;
    
    timeline.innerHTML = education.map(item => `
        <div class="timeline-item">
            <div class="timeline-content">
                <h3>${item.degree}</h3>
                <h4>${item.institution}</h4>
                <span class="date">${item.year}</span>
                <p>${item.description}</p>
            </div>
        </div>
    `).join('');
}

/**
 * Populates the 3D floating Hobbies grid
 */
function populateHobbies(hobbies) {
    const grid = document.getElementById('hobbies-grid');
    if (!grid) return;
    
    // Simple emoji icons as placeholders
    const icons = {
        "Gaming": "🎮",
        "Coding": "💻",
        "Trading": "📈",
        "Music": "🎵",
        "Exploring Tech": "🚀"
    };

    grid.innerHTML = hobbies.map(hobby => `
        <div class="hobby-item">
            <div class="hobby-icon">${icons[hobby] || '✨'}</div>
            <span>${hobby}</span>
        </div>
    `).join('');
}

/**
 * Sets up global event listeners
 */
function setupEventListeners() {
    // 3D Parallax Scroll for Hero
    window.addEventListener('scroll', () => {
        const parallaxBg = document.querySelector('.parallax-bg-layer');
        if (parallaxBg) {
            const scrollY = window.scrollY;
            // Move background slower than scroll and push it "back"
            parallaxBg.style.transform = `translateZ(-20px) scale(3) translateY(${scrollY * 0.4}px)`;
        }
    });

    // 3D Contact Form Tilt
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('mousemove', (e) => {
            const rect = form.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            const rotateX = (y / (rect.height / 2)) * -5; // Max 5deg tilt
            const rotateY = (x / (rect.width / 2)) * 10; // Max 10deg tilt
            
            form.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        form.addEventListener('mouseleave', () => {
            form.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        });

        // Form Submit
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // Since there's no backend, just show a confirmation
            alert("Message sent! (Demo)");
            form.reset();
        });
    }
}

/**
 * Sets up IntersectionObserver for 3D scroll-reveal animations
 */
function setupScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // Trigger when 20% visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Stop observing after animation
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe timeline items
    document.querySelectorAll('.timeline-item').forEach(item => {
        observer.observe(item);
    });
    
    // Observe skill bars
    document.querySelectorAll('.skill-item').forEach(item => {
        observer.observe(item);
    });

    // Observe "pop-in" items
    document.querySelectorAll('.about-card').forEach(item => {
        observer.observe(item);
    });
}