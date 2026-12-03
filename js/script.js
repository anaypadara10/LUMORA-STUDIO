
// ==========================================
// LUMORA STUDIO - INTERACTIONS & ANIMATIONS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // 1. PAGE LOADER
    const loader = document.querySelector(".page-loader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader?.classList.add("loaded");
        }, 500);
    });

    // Fallback in case images load slowly
    setTimeout(() => {
        loader?.classList.add("loaded");
    }, 2500);


    // 2. MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle?.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    navLinks?.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle?.classList.remove("active");
            menuToggle?.setAttribute("aria-expanded", "false");
        });
    });


    // 3. SCROLL REVEAL ANIMATIONS
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }


    // 4. STAGGERED GALLERY ANIMATIONS
    document.querySelectorAll(".gallery-card").forEach((card, index) => {
        card.style.transitionDelay = `${index * 120}ms`;
    });


    // 5. NAVBAR SCROLL EFFECT
    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {
        if (!navbar) return;

        navbar.classList.toggle("scrolled", window.scrollY > 40);
    }, { passive: true });


    // 6. CURRENT PAGE NAVIGATION
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-links a").forEach(link => {
        const linkPage = link.getAttribute("href");

        link.classList.toggle("active", linkPage === currentPage);
    });

});
