
/* =========================================
   AL-EZZ RESTAURANT
   Website JavaScript
========================================= */


/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

function closeMobileMenu() {
    if (!menuToggle || !navigation) return;

    navigation.classList.remove("open");

    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
}

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("open");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

}


/* =========================================
   2. CLOSE MENU AFTER CLICKING A LINK
========================================= */

const navigationLinks = document.querySelectorAll(".navigation a");

navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        closeMobileMenu();

    });

});


/* =========================================
   3. CLOSE MENU WHEN CLICKING OUTSIDE
========================================= */

document.addEventListener("click", event => {

    if (!navigation || !menuToggle) return;

    const clickedInsideMenu = navigation.contains(event.target);

    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {

        closeMobileMenu();

    }

});


/* =========================================
   4. CLOSE MENU WITH ESCAPE KEY
========================================= */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeMobileMenu();

    }

});


/* =========================================
   5. FOOD MENU FILTERS
========================================= */

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;

        // Update selected filter button
        filterButtons.forEach(btn => {

            btn.classList.remove("active");

            btn.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");


        // Filter food cards
        menuCards.forEach(card => {

            const cardCategory = card.dataset.category;

            const shouldShow =
                selectedCategory === "all" ||
                selectedCategory === cardCategory;

            card.classList.toggle("hidden", !shouldShow);

        });

    });

});


/* =========================================
   6. BACK TO TOP
========================================= */

const backToTop = document.querySelector(".back-to-top");

if (backToTop) {

    backToTop.addEventListener("click", event => {

        event.preventDefault();

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


/* =========================================
   7. AUTOMATIC FOOTER YEAR
========================================= */

const footerYear = document.querySelector(".footer-year");

if (footerYear) {

    footerYear.textContent = new Date().getFullYear();

}


/* =========================================
   8. ACTIVE NAVIGATION LINK
========================================= */

const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                navigationLinks.forEach(link => {

                    const isActive =
                        link.getAttribute("href") === `#${currentId}`;

                    link.classList.toggle("active", isActive);

                });

            }

        });

    }, {
        rootMargin: "-35% 0px -55% 0px"
    });

    sections.forEach(section => {

        sectionObserver.observe(section);

    });

}


/* =========================================
   9. WEBSITE LOADED MESSAGE
========================================= */

console.log(
    "%c AL-EZZ RESTAURANT ",
    "background: #c6a36b; color: #15130f; font-size: 18px; font-weight: bold; padding: 10px;"
);

console.log("Website loaded successfully!");
