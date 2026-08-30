// ============================================================================
// MODERN PORTFOLIO - JAVASCRIPT
// Animations, interactivity, and dynamic content rendering
// ============================================================================

// Projects Data
const projects = [
    {
        title: 'Late Delivery Risk Prediction Model',
        type: 'Machine Learning',
        description: 'Built an end-to-end ML pipeline for supply-chain delivery delay prediction using the DataCo dataset, with preprocessing, class imbalance handling, and hyperparameter tuning using Random Forest and XGBoost.',
        tags: ['Python', 'XGBoost', 'Random Forest', 'Scikit-Learn'],
        number: '01'
    },
    {
        title: 'ResumeIQ – AI-Powered Resume Analyzer',
        type: 'NLP',
        description: 'Developed a resume screening system using Python, Streamlit, and the Gemini API to extract skills, semantically match candidates, and generate recruitment insights.',
        tags: ['Python', 'Streamlit', 'Gemini API', 'NLP'],
        number: '02'
    },
    {
        title: 'Stock Trend Prediction using LSTM',
        type: 'Deep Learning',
        description: 'Developed a TensorFlow/Keras time-series forecasting model for stock trend prediction using sequence generation, normalization, and feature engineering.',
        tags: ['TensorFlow', 'Keras', 'LSTM', 'Time Series'],
        number: '03'
    },
    {
        title: 'Data Analytics Virtual Internship',
        type: 'Analytics',
        description: 'Worked on business dataset analysis for Deloitte Australia (Forage), applying EDA and statistics to transform raw data into stakeholder-ready recommendations.',
        tags: ['EDA', 'Power BI', 'Statistics', 'Python'],
        number: '04'
    }
];

// Certificates Data
const certificates = [
    { name: 'Deloitte Australia', title: 'Data Analytics Job Simulation', file: 'Forage Certificate.pdf', icon: '📊' },
    { name: 'IBM SkillsBuild', title: 'AI Fundamentals', file: 'IBM AI Fundamental.pdf', icon: '🤖' },
    { name: 'Anthropic', title: 'AI Fluency', file: 'Anthropic AI Fluency.pdf', icon: '🧠' },
    { name: 'TCS MasterCraft', title: 'DataPlus Overview', file: 'TCS Mastercraft.pdf', icon: '📚' },
    { name: 'Java By Kiran', title: 'Java Development', file: 'Java By Kiran.pdf', icon: '☕' },
    { name: 'OJT', title: 'Machine Learning & Data Analytics', file: 'OJT Training Cerificate.pdf', icon: '📖' }
];

// ============================================================================
// DOM ELEMENTS
// ============================================================================

const navbar = document.getElementById('navbar');
const navbarToggle = document.getElementById('navbarToggle');
const navbarMenu = document.getElementById('navbarMenu');
const navbarLinks = document.querySelectorAll('.navbar-link');
const themeToggle = document.getElementById('themeToggle');
const projectsGrid = document.getElementById('projectsGrid');
const certificatesGrid = document.getElementById('certificatesGrid');
const contactForm = document.getElementById('contactForm');
const lightbox = document.getElementById('lightbox');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxFrame = document.getElementById('lightboxFrame');

// ============================================================================
// THEME TOGGLE
// ============================================================================

function initTheme() {
    // Check localStorage for saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);
}

function applyTheme(theme) {
    const body = document.body;
    if (theme === 'light') {
        body.classList.add('light-mode');
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.remove('light-mode');
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'dark');
    }
}

themeToggle.addEventListener('click', () => {
    const isLight = document.body.classList.contains('light-mode');
    applyTheme(isLight ? 'dark' : 'light');
});

// ============================================================================
// MOBILE NAVIGATION
// ============================================================================

navbarToggle.addEventListener('click', () => {
    navbarToggle.classList.toggle('active');
    navbarMenu.classList.toggle('active');
});

navbarLinks.forEach(link => {
    link.addEventListener('click', () => {
        navbarToggle.classList.remove('active');
        navbarMenu.classList.remove('active');
    });
});

// ============================================================================
// NAVBAR SCROLL EFFECTS
// ============================================================================

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('shrink');
    } else {
        navbar.classList.remove('shrink');
    }
    
    // Active section highlight
    updateActiveNavLink();
});

function updateActiveNavLink() {
    const sections = document.querySelectorAll('[id]');
    const scrollPosition = window.scrollY + 100;
    
    navbarLinks.forEach(link => link.classList.remove('active'));
    
    sections.forEach(section => {
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.navbar-link[href="#${sectionId}"]`);
        
        if (navLink) {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                navLink.classList.add('active');
            }
        }
    });
}

// ============================================================================
// HERO SECTION - TYPING/ROTATING ROLE TEXT
// ============================================================================

function initHeroAnimation() {
    const roleText = document.querySelector('.role-text');
    const roles = ['intelligent systems', 'with data', 'that matter'];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function typeRole() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            charIndex--;
        } else {
            charIndex++;
        }
        
        // Get all role items
        const roleItems = document.querySelectorAll('.role-item');
        roleItems.forEach((item, idx) => {
            if (idx === roleIndex) {
                item.style.display = 'inline';
                item.textContent = currentRole.substring(0, charIndex);
            } else {
                item.style.display = 'none';
            }
        });
        
        // Determine speed
        const speed = isDeleting ? 50 : 100;
        
        if (!isDeleting && charIndex === currentRole.length) {
            // Wait before deleting
            setTimeout(() => {
                isDeleting = true;
                typeRole();
            }, 2000);
            return;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(typeRole, 500);
            return;
        }
        
        setTimeout(typeRole, speed);
    }
    
    typeRole();
}

// ============================================================================
// RENDER PROJECTS
// ============================================================================

function renderProjects() {
    projectsGrid.innerHTML = projects.map(project => `
        <div class="project-card" data-type="${project.type}">
            <p class="project-number">${project.number}</p>
            <p class="project-type">${project.type}</p>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-tags">
                ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
            </div>
        </div>
    `).join('');
    
    // Add hover animations
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = '';
            }, 10);
        });
    });
}

// ============================================================================
// RENDER CERTIFICATES
// ============================================================================

function renderCertificates() {
    certificatesGrid.innerHTML = certificates.map((cert, index) => `
        <div class="certificate-item" data-file="certificates/${encodeURIComponent(cert.file)}">
            <div class="certificate-icon">${cert.icon}</div>
            <h4>${cert.name}</h4>
            <p>${cert.title}</p>
        </div>
    `).join('');
    
    // Add lightbox click handlers
    document.querySelectorAll('.certificate-item').forEach(item => {
        item.addEventListener('click', () => {
            const filePath = item.getAttribute('data-file');
            openLightbox(filePath);
        });
    });
}

// ============================================================================
// LIGHTBOX FUNCTIONALITY
// ============================================================================

function openLightbox(filePath) {
    lightbox.classList.add('active');
    lightboxFrame.src = filePath;
}

function closeLightbox() {
    lightbox.classList.remove('active');
    lightboxFrame.src = '';
}

lightboxClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
    }
});

// ============================================================================
// CONTACT FORM
// ============================================================================

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Create mailto link with form data
    const mailtoLink = `mailto:jaydevkale1011@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(name)}&body=${encodeURIComponent(message)}%0D%0A%0D%0AFrom: ${encodeURIComponent(name)} (${encodeURIComponent(email)})`;
    
    window.location.href = mailtoLink;
    
    // Reset form
    contactForm.reset();
});

// ============================================================================
// SCROLL ANIMATIONS (Intersection Observer)
// ============================================================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements
    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        observer.observe(section);
    });
}

// Add slide-in animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// ============================================================================
// SKILL CHIPS ANIMATION
// ============================================================================

function initSkillChipsAnimation() {
    const skillChips = document.querySelectorAll('.skill-chip');
    
    skillChips.forEach(chip => {
        chip.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.15) translateY(-5px)';
        });
        
        chip.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) translateY(0)';
        });
    });
}

// ============================================================================
// SMOOTH SCROLL FOR NAVIGATION
// ============================================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    renderProjects();
    renderCertificates();
    initHeroAnimation();
    initScrollAnimations();
    initSkillChipsAnimation();
    updateActiveNavLink();
    
    // Prefers reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.style.scrollBehavior = 'auto';
    }
});

// ============================================================================
// UTILITY: Copy to Clipboard (for email)
// ============================================================================

function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text);
    } else {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
    }
}
