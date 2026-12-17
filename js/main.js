
// =================================
// PORTFOLIO INTERACTIONS
// =================================

document.addEventListener("DOMContentLoaded", () => {

    // 1. SCROLL REVEAL ANIMATION

    // =================================
    // 1. SCROLL REVEAL ANIMATION
    // =================================

    const revealElements = document.querySelectorAll("[data-reveal]");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    // Show element when it enters the screen
                    entry.target.classList.add("revealed");

                } else {

                    // Hide element when it leaves the screen
                    entry.target.classList.remove("revealed");

                }

            });

        }, {
            threshold: 0.15
        });

        revealElements.forEach((element) => {

            element.classList.add("js-reveal");
            observer.observe(element);

        });

    } else {

        // Fallback for browsers without IntersectionObserver
        revealElements.forEach((element) => {
            element.classList.add("revealed");
        });

    }

    // 2. MOBILE NAVIGATION

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", isOpen);

        });

        navLinks.querySelectorAll("a").forEach((link) => {

            link.addEventListener("click", () => {

                // Keep navigation open when Career Exploration is tapped
                if (link.closest(".has-drawer")) {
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





    // =================================
    // GLOBAL NAVIGATION DRAWER SYSTEM
    // =================================

    const drawerOverlay = document.getElementById("drawerOverlay");
    const drawerParents = document.querySelectorAll(".has-drawer");

    const isMobile = () => window.innerWidth <= 850;

    // Delay before closing a drawer
    let drawerCloseTimer = null;

    function cancelDrawerClose() {
        clearTimeout(drawerCloseTimer);
    }

    function scheduleDrawerClose() {
        cancelDrawerClose();

        drawerCloseTimer = setTimeout(() => {
            closeAllDrawers();
        }, 500);
    }


    // OPEN DRAWER
    function openDrawer(parent) {
        cancelDrawerClose();

        const trigger = parent.querySelector(":scope > a");
        const drawer = parent.querySelector(".section-drawer");

        if (!trigger || !drawer || !drawerOverlay) {
            console.error("Invalid drawer structure:", parent);
            return;
        }

        // Close other drawers
        closeAllDrawers();

        // Check whether the drawer would exceed the right screen edge
        if (!isMobile()) {

            const parentPosition = parent.getBoundingClientRect();
            const drawerWidth = drawer.offsetWidth;

            const exceedsScreen =
                parentPosition.left + drawerWidth > window.innerWidth - 20;

            parent.classList.toggle("drawer-align-right", exceedsScreen);

        }

        parent.classList.add("drawer-active");
        drawer.classList.add("is-open");

        trigger.setAttribute("aria-expanded", "true");
        drawer.setAttribute("aria-hidden", "false");

        drawerOverlay.classList.add("is-open");

    }


    // CLOSE ALL DRAWERS
    function closeAllDrawers() {

        drawerParents.forEach((parent) => {

            const trigger = parent.querySelector(":scope > a");
            const drawer = parent.querySelector(".section-drawer");

            parent.classList.remove("drawer-active");
            parent.classList.remove("drawer-align-right");

            if (drawer) {
                drawer.classList.remove("is-open");
                drawer.setAttribute("aria-hidden", "true");
            }

            if (trigger) {
                trigger.setAttribute("aria-expanded", "false");
            }

        });

        if (drawerOverlay) {
            drawerOverlay.classList.remove("is-open");
        }

    }


    // REGISTER ALL DRAWERS
    drawerParents.forEach((parent) => {

        const trigger = parent.querySelector(":scope > a");

        if (!trigger || !parent.querySelector(".section-drawer")) {
            console.error("Missing drawer elements:", parent);
            return;
        }

        // DESKTOP: Hover to open
        parent.addEventListener("mouseenter", () => {

            if (!isMobile()) {
                cancelDrawerClose();
                openDrawer(parent);
            }

        });

        parent.addEventListener("mouseleave", () => {

            if (!isMobile()) {
                scheduleDrawerClose();
            }

        });

        // Keep drawer open while cursor is inside it
        const drawer = parent.querySelector(".section-drawer");

        drawer.addEventListener("mouseenter", () => {

            if (!isMobile()) {
                cancelDrawerClose();
            }

        });

        drawer.addEventListener("mouseleave", () => {

            if (!isMobile()) {
                scheduleDrawerClose();
            }

        });

        // MOBILE: Tap to open or close
        trigger.addEventListener("click", (event) => {

            if (isMobile()) {

                event.preventDefault();

                if (parent.classList.contains("drawer-active")) {
                    closeAllDrawers();
                } else {
                    openDrawer(parent);
                }

            }

        });

    });


    // CLOSE WHEN OVERLAY IS CLICKED
    if (drawerOverlay) {
        drawerOverlay.addEventListener("click", closeAllDrawers);
    }


    // CLOSE AFTER SELECTING A DRAWER LINK
    document.querySelectorAll(".section-drawer .drawer-links a")
        .forEach((link) => {

            link.addEventListener("click", () => {

                closeAllDrawers();

                if (isMobile()) {

                    if (navLinks) {
                        navLinks.classList.remove("open");
                    }

                    if (menuToggle) {
                        menuToggle.setAttribute("aria-expanded", "false");
                    }

                }

            });

        });


    // CLOSE WITH ESCAPE
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            closeAllDrawers();
        }

    });


    // RESET DRAWERS WHEN SCREEN SIZE CHANGES
    window.addEventListener("resize", closeAllDrawers);

});

// Participation Photo Gallery
const involvementPhoto = document.getElementById("involvementPhoto");
const involvementTitle = document.getElementById("involvementTitle");
const involvementDescription = document.getElementById("involvementDescription");

if (involvementPhoto) {

    const activities = [
        {
            image: "assets/images/activity-1.webp",
            title: "Festival Kebudayaan Raya Sarong",
            description: "My involvement in organizing faculty activities and promoting sportsmanship, unity and collaboration."
        },
        {
            image: "assets/images/activity-2.webp",
            title: "Top Coders Coding Challenge 2026",
            description: "Achieved third place in the Top Coders Coding Challenge 2026, demonstrating my problem-solving and programming skills."
        },
        {
            image: "assets/images/activity-3.webp",
            title: "SAF Edisi ke-14",
            description: "Represented the Faculty of Informatics and Computing in Sukan Antara Fakulti. I handled all the athletes and make sure their welfare are guaranteed and their needs are fulfilled."
        }
    ];

    let currentActivity = 0;

    involvementPhoto.addEventListener("click", function () {

        currentActivity = (currentActivity + 1) % activities.length;

        const activity = activities[currentActivity];

        involvementPhoto.style.opacity = "0";

        setTimeout(() => {
            involvementPhoto.src = activity.image;
            involvementPhoto.alt = activity.title;
            involvementTitle.textContent = activity.title;
            involvementDescription.textContent = activity.description;
            involvementPhoto.style.opacity = "1";
        }, 200);

    });
}
// Evidence Image Lightbox
const evidenceImages = document.querySelectorAll(".evidence-image img");

if (evidenceImages.length > 0) {
    const lightbox = document.createElement("div");
    lightbox.className = "evidence-lightbox";

    const enlargedImage = document.createElement("img");
    lightbox.appendChild(enlargedImage);

    // Close when clicking outside the image
    lightbox.addEventListener("click", function () {
        lightbox.remove();
        document.body.style.overflow = "";
    });

    // Prevent closing when clicking the enlarged image
    enlargedImage.addEventListener("click", function (event) {
        event.stopPropagation();
    });

    // Open image when clicked
    evidenceImages.forEach(function (image) {
        image.addEventListener("click", function () {
            enlargedImage.src = image.src;
            enlargedImage.alt = image.alt;

            document.body.appendChild(lightbox);
            document.body.style.overflow = "hidden";
        });
    });

    // Close using Escape key
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && lightbox.isConnected) {
            lightbox.remove();
            document.body.style.overflow = "";
        }
    });
}
