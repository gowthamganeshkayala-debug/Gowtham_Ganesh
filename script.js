/* =========================
   THEME MANAGEMENT
========================= */

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");


// Load saved theme

const savedTheme = localStorage.getItem("portfolio-theme");


// Apply theme

function applyTheme(theme) {

    document.documentElement.setAttribute("data-theme", theme);

    if (theme === "dark") {

        themeIcon.textContent = "☀";

    } else {

        themeIcon.textContent = "☾";

    }

    localStorage.setItem("portfolio-theme", theme);

}


// Initial theme

const initialTheme = savedTheme || "light";

applyTheme(initialTheme);


// Theme toggle button

themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);

});


/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


// Open and close menu

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});


// Close menu after clicking a link

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if (!prefersReducedMotion) {

    const revealElements = document.querySelectorAll(
        ".section, .hero-content, .hero-image-wrapper, .footer"
    );

    revealElements.forEach(element => {

        element.classList.add("reveal");

    });


    const observer = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach(element => {

        observer.observe(element);

    });

}