// ============================================
// FORTUMARS - INTERACTIVE JAVASCRIPT
// ============================================

// === Service Information Database ===
const serviceData = {
    hrm: {
        title: "Human Resource Management (HRM)",
        description: "Transform your HR operations with our comprehensive HRM solution. Streamline recruitment, onboarding, payroll, performance management, and employee engagement all in one powerful platform.",
        features: [
            "Employee Database Management - Centralized employee information system",
            "Recruitment & Onboarding - Automated hiring workflows and digital onboarding",
            "Payroll Processing - Automated salary calculations, tax compliance, and payslips",
            "Leave & Attendance - Digital leave requests and biometric attendance integration",
            "Performance Management - 360-degree feedback and KPI tracking",
            "Training & Development - Learning paths and skill assessment tools",
            "Employee Self-Service Portal - Empowering employees with direct access",
            "Analytics & Reports - Data-driven insights for better HR decisions"
        ],
        benefits: "Reduce HR administrative time by 60%, improve employee satisfaction by 45%, and ensure 100% compliance with labor regulations.",
        icon: "hrm"
    },
    lms: {
        title: "Learning Management System (LMS)",
        description: "Revolutionize your organization's learning and development with our cutting-edge LMS platform. Create, deliver, and track training programs efficiently.",
        features: [
            "Course Creation & Management - Intuitive course builder with multimedia support",
            "Content Library - Centralized repository for all learning materials",
            "Interactive Learning - Quizzes, assignments, and gamification features",
            "Virtual Classrooms - Live sessions with video conferencing integration",
            "Progress Tracking - Real-time monitoring of learner progress and completion",
            "Certification Management - Automated certificate generation and tracking",
            "Mobile Learning - Learn anywhere, anytime on any device",
            "Advanced Analytics - Comprehensive reporting on learning effectiveness",
            "Integration Capabilities - Seamless integration with HRMS and other systems"
        ],
        benefits: "Increase training efficiency by 70%, reduce training costs by 50%, and improve knowledge retention by 65%.",
        icon: "lms"
    },
    erp: {
        title: "Enterprise Resource Planning (ERP)",
        description: "Unify your entire business operations with our comprehensive ERP solution. Integrate finance, supply chain, manufacturing, and operations in one seamless platform.",
        features: [
            "Financial Management - Accounting, budgeting, and financial reporting",
            "Supply Chain Management - Procurement, inventory, and logistics optimization",
            "Manufacturing Management - Production planning and quality control",
            "Sales & Distribution - Order management and customer fulfillment",
            "Project Management - Resource allocation and project tracking",
            "Business Intelligence - Real-time dashboards and predictive analytics",
            "Multi-location Support - Manage operations across multiple locations",
            "Compliance & Audit - Regulatory compliance and audit trail management",
            "Integration Hub - Connect with existing systems and third-party apps"
        ],
        benefits: "Reduce operational costs by 30%, improve productivity by 50%, and gain real-time visibility across your entire organization.",
        icon: "erp"
    },
    crm: {
        title: "Customer Relationship Management (CRM)",
        description: "Build stronger customer relationships and drive sales growth with our intelligent CRM platform. Manage leads, track opportunities, and deliver exceptional customer experiences.",
        features: [
            "Lead & Contact Management - 360-degree customer view and interaction history",
            "Sales Pipeline Management - Visual pipeline with drag-and-drop functionality",
            "Marketing Automation - Email campaigns, lead nurturing, and segmentation",
            "Customer Support - Ticketing system and case management",
            "Sales Forecasting - AI-powered predictions and revenue insights",
            "Mobile CRM - Access customer data on-the-go",
            "Integration - Connect with email, calendar, and communication tools",
            "Custom Workflows - Automate repetitive tasks and approvals",
            "Reporting & Analytics - Customizable dashboards and reports"
        ],
        benefits: "Increase sales revenue by 40%, improve customer retention by 35%, and reduce sales cycle time by 25%.",
        icon: "crm"
    },
    "hr-it": {
        title: "HR IT Requirement Solutions",
        description: "Bridge the gap between your business needs and top IT talent. Our comprehensive talent acquisition and staffing services help you build high-performing tech teams.",
        features: [
            "IT Talent Sourcing - Access to pre-vetted IT professionals across all technologies",
            "Contract Staffing - Flexible hiring for project-based requirements",
            "Permanent Placement - End-to-end recruitment for full-time positions",
            "Team Augmentation - Scale your teams quickly with skilled professionals",
            "Technical Assessment - Rigorous evaluation of technical competencies",
            "Onboarding Support - Smooth integration of new hires into your team",
            "Talent Management - Ongoing performance tracking and support",
            "Market Insights - Salary benchmarking and hiring trends analysis"
        ],
        benefits: "Reduce time-to-hire by 50%, improve quality of hire by 60%, and save up to 40% on recruitment costs.",
        icon: "hr-it"
    },
    "digital-marketing": {
        title: "Digital Marketing Services",
        description: "Accelerate your online growth with data-driven digital marketing strategies. From SEO to social media, we help you reach and engage your target audience effectively.",
        features: [
            "Search Engine Optimization (SEO) - Improve organic search rankings and visibility",
            "Pay-Per-Click Advertising (PPC) - Targeted ad campaigns on Google and social media",
            "Social Media Marketing - Build and engage communities across all platforms",
            "Content Marketing - Strategic content creation and distribution",
            "Email Marketing - Automated campaigns with personalization",
            "Conversion Rate Optimization - Improve website performance and conversions",
            "Analytics & Reporting - Track ROI and campaign performance",
            "Marketing Automation - Streamline and automate marketing workflows",
            "Influencer Marketing - Leverage influencer partnerships for brand growth"
        ],
        benefits: "Increase website traffic by 200%, improve lead generation by 150%, and achieve 5x return on marketing investment.",
        icon: "digital-marketing"
    },
    branding: {
        title: "Branding & Identity Services",
        description: "Create a memorable brand that resonates with your audience. Our comprehensive branding services help you stand out in a crowded marketplace.",
        features: [
            "Brand Strategy - Define your brand positioning and value proposition",
            "Logo & Visual Identity - Professional logo design and brand guidelines",
            "Brand Messaging - Compelling taglines and brand storytelling",
            "Website Design - Responsive, user-friendly website development",
            "Marketing Collateral - Business cards, brochures, and presentation design",
            "Social Media Branding - Consistent visual identity across all platforms",
            "Packaging Design - Product packaging that sells",
            "Brand Guidelines - Comprehensive documentation for consistent brand use",
            "Rebranding Services - Refresh and modernize existing brands"
        ],
        benefits: "Increase brand recognition by 80%, improve customer trust by 60%, and differentiate from competitors effectively.",
        icon: "branding"
    },
    training: {
        title: "IT Training & Internship Programs",
        description: "Empower your career or team with industry-relevant IT training and hands-on internship opportunities. Learn from experts and gain practical experience.",
        features: [
            "Technical Training - Full-stack development, cloud computing, data science, and more",
            "Certification Programs - Industry-recognized certifications and exam preparation",
            "Hands-on Projects - Real-world projects and case studies",
            "Mentorship Programs - One-on-one guidance from industry experts",
            "Internship Opportunities - 3-6 month internships with leading companies",
            "Job Placement Support - Resume building, interview prep, and job referrals",
            "Flexible Learning - Online, offline, and hybrid training options",
            "Corporate Training - Customized training programs for organizations",
            "Continuous Learning - Access to updated content and emerging technologies"
        ],
        benefits: "85% placement rate, average salary increase of 120% post-training, and 1000+ students successfully trained and placed.",
        icon: "training"
    }
};

// === DOM Elements ===
const navbar = document.getElementById('navbar');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.getElementById('navLinks');
const serviceCards = document.querySelectorAll('.service-card');
const serviceModal = document.getElementById('serviceModal');
const bookingModal = document.getElementById('bookingModal');
const signinModal = document.getElementById('signinModal');

// === Mobile Menu Toggle ===
mobileMenuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
    });
});

// === Navbar Scroll Effect ===
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// === Animated Counter for Stats ===
function animateCounter(element) {
    const target = parseFloat(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60 FPS
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            // Handle decimal numbers
            if (target % 1 !== 0) {
                element.textContent = current.toFixed(1);
            } else {
                element.textContent = Math.floor(current);
            }
            requestAnimationFrame(updateCounter);
        } else {
            if (target % 1 !== 0) {
                element.textContent = target.toFixed(1);
            } else {
                element.textContent = target;
            }
        }
    };

    updateCounter();
}

// Intersection Observer for counters
const statNumbers = document.querySelectorAll('.stat-number');
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            statsObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

statNumbers.forEach(stat => {
    statsObserver.observe(stat);
});

// === Service Cards Click Handler ===
serviceCards.forEach(card => {
    const learnMoreBtn = card.querySelector('.service-learn-more');
    learnMoreBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const serviceType = card.getAttribute('data-service');
        showServiceDetails(serviceType);
    });
    
    // Also allow clicking the entire card
    card.addEventListener('click', () => {
        const serviceType = card.getAttribute('data-service');
        showServiceDetails(serviceType);
    });
});

// === Show Service Details in Modal ===
function showServiceDetails(serviceType) {
    const service = serviceData[serviceType];
    if (!service) return;

    const detailsHTML = `
        <div class="service-detail-content">
            <h2>${service.title}</h2>
            <p>${service.description}</p>
            
            <h3 style="margin-top: 2rem; margin-bottom: 1rem; color: var(--primary-color);">Key Features</h3>
            <ul>
                ${service.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            
            <div style="background: rgba(255, 107, 53, 0.1); padding: 1.5rem; border-radius: 15px; margin-top: 2rem; border-left: 4px solid var(--primary-color);">
                <h4 style="margin-bottom: 0.5rem; color: var(--primary-color);">Benefits</h4>
                <p style="margin: 0;">${service.benefits}</p>
            </div>
            
            <div class="service-cta">
                <button class="btn btn-primary" onclick="openBookingModal(); closeModal();">Book This Service</button>
            </div>
        </div>
    `;

    document.getElementById('serviceDetails').innerHTML = detailsHTML;
    serviceModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// === Modal Functions ===
function closeModal() {
    serviceModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function openBookingModal() {
    bookingModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
    bookingModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function openSignInModal() {
    // First close booking modal if open
    closeBookingModal();
    
    signinModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeSignInModal() {
    signinModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function openSignUpModal() {
    // For now, just show an alert
    // In production, you would create a separate sign-up modal
    alert('Sign up functionality will redirect to your registration page. This is a demo.');
}

// Sign in link click handler
document.querySelector('.btn-signin').addEventListener('click', (e) => {
    e.preventDefault();
    openSignInModal();
});

// === Form Handlers ===
function handleBookingSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = {};
    formData.forEach((value, key) => {
        data[key] = value;
    });
    
    // Show success message
    alert(`Thank you, ${data.fullName}! Your consultation request has been submitted. We'll contact you at ${data.email} within 24 hours.`);
    
    // Reset form
    event.target.reset();
    closeBookingModal();
    
    // In production, you would send this data to your backend
    console.log('Booking Data:', data);
}

function handleSignIn(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Show success message
    alert(`Welcome back! Signing in as ${email}...`);
    
    // Reset form
    event.target.reset();
    closeSignInModal();
    
    // In production, you would authenticate with your backend
    console.log('Sign In Data:', { email, password: '***' });
}

// === Smooth Scroll Function ===
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const navbarHeight = navbar.offsetHeight;
        const sectionTop = section.offsetTop - navbarHeight;
        
        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });
    }
}

// === Section Animation on Scroll ===
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.service-card, .client-stat-card, .testimonial-card, .visual-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
};

// === Close modals on Escape key ===
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
        closeBookingModal();
        closeSignInModal();
    }
});

// === Initialize Animations ===
window.addEventListener('load', () => {
    animateOnScroll();
});

// === Parallax Effect for Hero Background ===
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    
    if (heroBackground) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// === Form Input Validation and Enhancement ===
document.querySelectorAll('input[type="tel"]').forEach(input => {
    input.addEventListener('input', (e) => {
        // Basic phone number formatting
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value.length <= 3) {
                value = `(${value}`;
            } else if (value.length <= 6) {
                value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
            } else {
                value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
            }
        }
        e.target.value = value;
    });
});

// === Dynamic Year in Footer ===
const footerYear = document.querySelector('.footer-bottom p');
if (footerYear) {
    const currentYear = new Date().getFullYear();
    footerYear.textContent = `© ${currentYear} FortuMars. All rights reserved.`;
}

// === Loading State for Forms ===
function setLoadingState(button, isLoading) {
    if (isLoading) {
        button.disabled = true;
        button.innerHTML = '<span class="loading">Processing...</span>';
    } else {
        button.disabled = false;
        button.textContent = button.getAttribute('data-original-text') || 'Submit';
    }
}

// === Service Card Hover Effect with Mouse Position ===
serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// === Testimonial Auto-Rotate (Optional) ===
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');

function rotateTestimonials() {
    testimonials.forEach((testimonial, index) => {
        if (index === currentTestimonial) {
            testimonial.style.transform = 'scale(1.05)';
            testimonial.style.boxShadow = 'var(--shadow-lg)';
        } else {
            testimonial.style.transform = 'scale(1)';
            testimonial.style.boxShadow = 'none';
        }
    });
    
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
}

// Rotate testimonials every 5 seconds
// setInterval(rotateTestimonials, 5000);

// === Accessibility Enhancements ===
// Add focus visible states
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// === Performance Optimization - Lazy Load Images ===
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// === Console Easter Egg ===
console.log('%c🚀 FortuMars - Innovation Hub', 'color: #FF6B35; font-size: 20px; font-weight: bold;');
console.log('%cInterested in our services? Visit our website or contact us!', 'color: #F7B801; font-size: 14px;');
console.log('%cBuilt with 💙 by FortuMars Development Team', 'color: #004E89; font-size: 12px;');

// === Export functions for global use ===
window.scrollToSection = scrollToSection;
window.openBookingModal = openBookingModal;
window.closeBookingModal = closeBookingModal;
window.closeModal = closeModal;
window.openSignInModal = openSignInModal;
window.closeSignInModal = closeSignInModal;
window.openSignUpModal = openSignUpModal;
window.handleBookingSubmit = handleBookingSubmit;
window.handleSignIn = handleSignIn;
