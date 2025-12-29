// Navbar scroll effect
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Animated counter for stats
const animateCounter = (element, target) => {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 20);
};

// Intersection Observer for stats animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Portfolio data
const portfolioData = [
    {
        category: 'short-form',
        title: 'Viral Social Media Reels',
        description: 'High-energy, engaging short-form content optimized for Instagram, TikTok, and YouTube Shorts',
        image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=600',
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
        category: 'short-form',
        title: 'Quick Product Showcase',
        description: 'Fast-paced product highlights with dynamic transitions and eye-catching visuals',
        image: 'https://images.pexels.com/photos/3945657/pexels-photo-3945657.jpeg?auto=compress&cs=tinysrgb&w=600',
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
        category: 'long-form',
        title: 'YouTube Deep Dive Series',
        description: 'Comprehensive storytelling with seamless editing for educational and entertainment content',
        image: 'https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg?auto=compress&cs=tinysrgb&w=600',
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
        category: 'long-form',
        title: 'Corporate Training Videos',
        description: 'Professional long-form content with motion graphics and clear narrative structure',
        image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=600',
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
        category: 'gaming',
        title: 'Epic Gaming Montage',
        description: 'High-octane gaming highlights with synchronized music and impressive kill streaks',
        image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=600',
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
        category: 'gaming',
        title: 'Game Review & Commentary',
        description: 'Detailed game analysis with B-roll footage and professional commentary editing',
        image: 'https://images.pexels.com/photos/7915437/pexels-photo-7915437.jpeg?auto=compress&cs=tinysrgb&w=600',
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
        category: 'football',
        title: 'Match Highlights Reel',
        description: 'Dynamic football match highlights with slow-motion replays and analysis',
        image: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=600',
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
        category: 'football',
        title: 'Player Skills Compilation',
        description: 'Showcase of incredible football skills with dramatic music and effects',
        image: 'https://images.pexels.com/photos/1618200/pexels-photo-1618200.jpeg?auto=compress&cs=tinysrgb&w=600',
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
        category: 'ecommerce',
        title: 'Product Launch Campaign',
        description: 'Sleek product videos designed to drive conversions and boost sales',
        image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600',
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
        category: 'ecommerce',
        title: 'Brand Story Video',
        description: 'Compelling brand narratives that connect with customers emotionally',
        image: 'https://images.pexels.com/photos/1667071/pexels-photo-1667071.jpeg?auto=compress&cs=tinysrgb&w=600',
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
        category: 'documentary',
        title: 'Cultural Heritage Film',
        description: 'Cinematic documentary exploring traditions and stories',
        image: 'https://images.pexels.com/photos/1170979/pexels-photo-1170979.jpeg?auto=compress&cs=tinysrgb&w=600',
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
        category: 'documentary',
        title: 'Environmental Awareness',
        description: 'Powerful documentary highlighting environmental issues and solutions',
        image: 'https://images.pexels.com/photos/1172064/pexels-photo-1172064.jpeg?auto=compress&cs=tinysrgb&w=600',
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
        category: 'color-grading',
        title: 'Cinematic Color Grading',
        description: 'Professional color grading for a Hollywood-style cinematic look',
        image: 'https://images.pexels.com/photos/1327430/pexels-photo-1327430.jpeg?auto=compress&cs=tinysrgb&w=600',
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
        category: 'color-grading',
        title: 'Moody Atmosphere Grading',
        description: 'Dark and moody color grading for dramatic effect',
        image: 'https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg?auto=compress&cs=tinysrgb&w=600',
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
        category: 'anime',
        title: 'Anime AMV Edit',
        description: 'Dynamic anime music videos with perfect beat synchronization',
        image: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=600',
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
        category: 'anime',
        title: 'Anime Scene Compilation',
        description: 'Epic anime moments compiled with dramatic effects',
        image: 'https://images.pexels.com/photos/1194420/pexels-photo-1194420.jpeg?auto=compress&cs=tinysrgb&w=600',
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
        category: 'ads',
        title: 'TV Commercial Spot',
        description: 'High-impact television commercials that capture attention',
        image: 'https://images.pexels.com/photos/1082951/pexels-photo-1082951.jpeg?auto=compress&cs=tinysrgb&w=600',
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
        category: 'ads',
        title: 'Social Media Ad Campaign',
        description: 'Scroll-stopping ads optimized for social media platforms',
        image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600',
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    }
];

// Populate portfolio grid
const portfolioGrid = document.getElementById('portfolioGrid');

function createPortfolioItem(item) {
    const div = document.createElement('div');
    div.className = 'portfolio-item';
    div.setAttribute('data-category', item.category);
    div.innerHTML = `
        <div class="portfolio-image">
            <img src="${item.image}" alt="${item.title}">
            <div class="play-overlay">
                <div class="play-icon"><i class="fas fa-play"></i></div>
            </div>
        </div>
        <div class="portfolio-info">
            <span class="portfolio-category">${item.category.replace('-', ' ')}</span>
            <h3 class="portfolio-title">${item.title}</h3>
            <p class="portfolio-description">${item.description}</p>
        </div>
    `;
    
    // Add click event to open modal
    div.addEventListener('click', () => {
        openModal(item);
    });
    
    return div;
}

// Populate portfolio
portfolioData.forEach(item => {
    portfolioGrid.appendChild(createPortfolioItem(item));
});

// Portfolio filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        portfolioItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.classList.remove('hide');
                // Add animation
                setTimeout(() => {
                    item.style.animation = 'fadeInScale 0.6s ease';
                }, 100);
            } else {
                item.classList.add('hide');
            }
        });
    });
});

// Video Modal
const modal = document.getElementById('videoModal');
const closeModal = document.getElementById('closeModal');
const modalIframe = document.getElementById('modalIframe');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');

function openModal(item) {
    modal.classList.add('active');
    modalIframe.src = item.video;
    modalTitle.textContent = item.title;
    modalDescription.textContent = item.description;
    document.body.style.overflow = 'hidden';
}

function closeModalFunc() {
    modal.classList.remove('active');
    modalIframe.src = '';
    document.body.style.overflow = 'auto';
}

closeModal.addEventListener('click', closeModalFunc);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModalFunc();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModalFunc();
    }
});

// Contact form submission
const contactForm = document.querySelector('.contact-form');
const submitBtn = document.querySelector('.submit-btn');

if (contactForm) {
    submitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const service = document.getElementById('service').value;
        const message = document.getElementById('message').value;
        
        if (!name || !email || !message) {
            alert('Please fill in all required fields');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Here you would typically send the form data to a server
        console.log('Form submitted:', { name, email, phone, service, message });
        
        // Show success message
        alert('Thank you for your message! We will get back to you soon.');
        
        // Reset form
        contactForm.reset();
    });
}

// Newsletter subscription
const newsletterForm = document.querySelector('.newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const email = emailInput.value;
        
        if (!email) {
            alert('Please enter your email');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        console.log('Newsletter subscription:', email);
        alert('Thank you for subscribing to our newsletter!');
        emailInput.value = '';
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all service cards and portfolio items
document.querySelectorAll('.service-card, .info-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - scrolled / 700;
    }
});

console.log('Editkaro.in - Website loaded successfully!');