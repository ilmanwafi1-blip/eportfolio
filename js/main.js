
// =================================
// SCROLL REVEAL ANIMATION
// =================================

document.addEventListener("DOMContentLoaded", () => {

    const revealElements = document.querySelectorAll("[data-reveal]");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("revealed");

                // Stop observing after animation
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach((element) => {
        observer.observe(element);
    });

});
