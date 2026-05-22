document.addEventListener("DOMContentLoaded", () => {
    
    /* --- STICKY HEADER & NAV SCROLL --- */
    const header = document.querySelector("header");
    const navLinks = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", () => {
        // Sticky class
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

        // Active link class
        let currentSectionId = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href").substring(1) === currentSectionId) {
                link.classList.add("active");
            }
        });
    });

    /* --- MOBILE DRAWER TOGGLE --- */
    const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
    const navLinksContainer = document.querySelector(".nav-links");

    mobileMenuBtn.addEventListener("click", () => {
        navLinksContainer.classList.toggle("drawer-active");
        
        // Change menu icon to X when open
        const isOpen = navLinksContainer.classList.contains("drawer-active");
        if (isOpen) {
            mobileMenuBtn.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
            `;
        } else {
            mobileMenuBtn.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
            `;
        }
    });

    // Close mobile drawer when link clicked
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navLinksContainer.classList.remove("drawer-active");
            mobileMenuBtn.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
            `;
        });
    });

    /* --- TYPEWRITER EFFECT --- */
    const textElement = document.querySelector(".typewriter-text");
    const roles = ["Full-Stack Web Developer", "Mobile UI/UX Engineer", "GATE 2026 CS Qualifier"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            textElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            textElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        // State switching logic
        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at full word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(typeEffect, typingSpeed);
    }
    
    // Start typewriter
    typeEffect();

    /* --- SKILLS TABS TOGGLING --- */
    const tabButtons = document.querySelectorAll(".tab-btn");
    const skillsContents = document.querySelectorAll(".skills-content");

    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const targetCategory = btn.getAttribute("data-category");

            // Deactivate all
            tabButtons.forEach(b => b.classList.remove("active"));
            skillsContents.forEach(c => c.classList.remove("active"));

            // Activate current
            btn.classList.add("active");
            document.getElementById(targetCategory).classList.add("active");
        });
    });

    /* --- SCROLL REVEAL (INTERSECTION OBSERVER) --- */
    const revealElements = document.querySelectorAll(".reveal");
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target); // Stop observing once triggered
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    /* --- CONTACT FORM VALIDATION & MOCK --- */
    const contactForm = document.getElementById("contactForm");
    const formFeedback = document.getElementById("formFeedback");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !message) {
                showFeedback("Please fill out all fields.", "error");
                return;
            }

            // Simple email validation regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFeedback("Please enter a valid email address.", "error");
                return;
            }

            // Success simulation
            const submitBtn = contactForm.querySelector(".submit-btn");
            const originalBtnText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = "Sending...";

            setTimeout(() => {
                showFeedback("Thank you! Your message has been sent successfully.", "success");
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }, 1200);
        });
    }

    function showFeedback(message, type) {
        formFeedback.textContent = message;
        formFeedback.className = "form-feedback"; // reset
        formFeedback.classList.add(type);
        formFeedback.style.display = "block";

        setTimeout(() => {
            formFeedback.style.display = "none";
        }, 5000);
    }
});
