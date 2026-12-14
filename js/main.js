
// =================================
// PORTFOLIO INTERACTIONS
// =================================

document.addEventListener("DOMContentLoaded", () => {

    // 1. SCROLL REVEAL ANIMATION

    const revealElements = document.querySelectorAll("[data-reveal]");

    if ("IntersectionObserver" in window) {

        revealElements.forEach((element) => {
            element.classList.add("js-reveal");
        });

        const observer = new IntersectionObserver((entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.05
        });

        revealElements.forEach((element) => {
            observer.observe(element);
        });

    } else {

        revealElements.forEach((element) => {
            element.classList.add("revealed");
        });

    }


    // 2. MOBILE NAVIGATION

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const careerTrigger = document.getElementById("careerDrawerTrigger");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", isOpen);

        });

        navLinks.querySelectorAll("a").forEach((link) => {

            link.addEventListener("click", () => {

                // Keep navigation open when Career Exploration is tapped
                if (link === careerTrigger) {
                    return;
                }

                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

    }


    // 3. CAREER COMPARISON TABS

    const careerTabs = document.querySelectorAll(".comparison-tab");
    const careerPanels = document.querySelectorAll(".comparison-panel");

    careerTabs.forEach((tab) => {

        tab.addEventListener("click", () => {

            const selectedCareer = tab.dataset.career;

            careerTabs.forEach((item) => {
                item.classList.remove("active");
            });

            careerPanels.forEach((panel) => {
                panel.classList.remove("active");
            });

            tab.classList.add("active");

            const selectedPanel = document.getElementById(
                `panel-${selectedCareer}`
            );

            if (selectedPanel) {
                selectedPanel.classList.add("active");
            }

        });

    });


    // 4. CAREER EXPLORATION DRAWER

    const careerDrawer = document.getElementById("careerDrawer");
    const drawerOverlay = document.getElementById("drawerOverlay");

    if (careerTrigger && careerDrawer && drawerOverlay) {

        const isMobile = window.matchMedia("(hover: none)").matches;
        const drawerParent = careerTrigger.closest(".has-drawer");

        let drawerCloseTimer;

        function openCareerDrawer() {

            clearTimeout(drawerCloseTimer);

            careerDrawer.classList.add("active");
            drawerOverlay.classList.add("active");

            careerDrawer.setAttribute("aria-hidden", "false");
            careerTrigger.setAttribute("aria-expanded", "true");

        }

        function closeCareerDrawer() {

            clearTimeout(drawerCloseTimer);

            careerDrawer.classList.remove("active");
            drawerOverlay.classList.remove("active");

            careerDrawer.setAttribute("aria-hidden", "true");
            careerTrigger.setAttribute("aria-expanded", "false");

        }

        function scheduleClose() {

            clearTimeout(drawerCloseTimer);

            drawerCloseTimer = setTimeout(() => {
                closeCareerDrawer();
            }, 250);

        }


        // DESKTOP: Hover interaction

        if (!isMobile && drawerParent) {

            drawerParent.addEventListener("mouseenter", openCareerDrawer);
            drawerParent.addEventListener("mouseleave", scheduleClose);

        }


        // MOBILE: Tap interaction

        if (isMobile) {

            careerTrigger.addEventListener("click", (event) => {

                event.preventDefault();

                if (careerDrawer.classList.contains("active")) {
                    closeCareerDrawer();
                } else {
                    openCareerDrawer();
                }

            });

        }


        // Close when clicking overlay

        drawerOverlay.addEventListener("click", () => {

            closeCareerDrawer();

            if (navLinks) {
                navLinks.classList.remove("open");
            }

            if (menuToggle) {
                menuToggle.setAttribute("aria-expanded", "false");
            }

        });


        // Close after selecting a drawer link

        careerDrawer.querySelectorAll("a").forEach((link) => {

            link.addEventListener("click", () => {

                closeCareerDrawer();

                if (navLinks) {
                    navLinks.classList.remove("open");
                }

                if (menuToggle) {
                    menuToggle.setAttribute("aria-expanded", "false");
                }

            });

        });


        // Close when pressing Escape

        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {
                closeCareerDrawer();
            }

        });

    }

});
