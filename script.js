/* =========================================
   AOS ANIMATION INITIALIZATION
========================================= */

if (typeof AOS !== "undefined") {

    AOS.init({
        duration: 900,
        once: true,
        offset: 80,
        easing: "ease-out-cubic"
    });

}


/* =========================================
   PREMIUM BACKGROUND HERO SLIDER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".bg-hero-slide");
    const progressItems = document.querySelectorAll(".bg-progress-item");

    const nextBtn = document.querySelector(".bg-next");
    const prevBtn = document.querySelector(".bg-prev");

    const hero = document.querySelector(".premium-bg-hero");

    if (!slides.length) return;

    let currentSlide = 0;
    let autoSlide;

    const slideDuration = 3000;


    /* SHOW SLIDE */

    function showSlide(index) {

        slides.forEach(function (slide) {
            slide.classList.remove("active");
        });

        progressItems.forEach(function (item) {
            item.classList.remove("active");
        });

        slides[index].classList.add("active");

        if (progressItems[index]) {
            progressItems[index].classList.add("active");
        }

        currentSlide = index;

    }


    /* NEXT SLIDE */

    function nextSlide() {

        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        showSlide(currentSlide);

    }


    /* PREVIOUS SLIDE */

    function previousSlide() {

        currentSlide--;

        if (currentSlide < 0) {
            currentSlide = slides.length - 1;
        }

        showSlide(currentSlide);

    }


    /* AUTOMATIC SLIDER */

    function startAutoSlider() {

        clearInterval(autoSlide);

        if (slides.length > 1) {

            autoSlide = setInterval(function () {
                nextSlide();
            }, slideDuration);

        }

    }


    /* NEXT BUTTON */

    if (nextBtn) {

        nextBtn.addEventListener("click", function () {

            nextSlide();
            startAutoSlider();

        });

    }


    /* PREVIOUS BUTTON */

    if (prevBtn) {

        prevBtn.addEventListener("click", function () {

            previousSlide();
            startAutoSlider();

        });

    }


    /* INITIAL SLIDE */

    showSlide(0);

    startAutoSlider();


    /* MOBILE SWIPE */

    let touchStartX = 0;
    let touchStartY = 0;

    if (hero) {

        hero.addEventListener("touchstart", function (e) {

            touchStartX = e.changedTouches[0].screenX;
            touchStartY = e.changedTouches[0].screenY;

        }, { passive: true });


        hero.addEventListener("touchend", function (e) {

            const touchEndX = e.changedTouches[0].screenX;
            const touchEndY = e.changedTouches[0].screenY;

            const differenceX = touchStartX - touchEndX;
            const differenceY = touchStartY - touchEndY;

            if (
                Math.abs(differenceX) > 50 &&
                Math.abs(differenceX) > Math.abs(differenceY)
            ) {

                if (differenceX > 0) {
                    nextSlide();
                } else {
                    previousSlide();
                }

                startAutoSlider();

            }

        }, { passive: true });

    }

});



/* =========================================
   GOPALA KRISHNA INVISIBLE GRILLS
   MAIN HERO SLIDER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const hero = document.getElementById("dksIgHero");

    if (!hero) return;

    const slides = hero.querySelectorAll(".dks-ig-slide");

    const dots = hero.querySelectorAll(".dks-ig-dot");

    const prevBtn = document.getElementById("dksIgPrev");

    const nextBtn = document.getElementById("dksIgNext");

    const counter = document.getElementById("dksIgCurrent");

    const progress = document.getElementById("dksIgProgress");

    const pauseBtn = document.getElementById("dksIgPause");

    if (!slides.length) return;


    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const slideDuration = 4000;

    let currentSlide = 0;

    let slideTimer = null;

    let isPaused = reducedMotion.matches;


    /* ====================================
       RESET PROGRESS BAR
    ===================================== */

    function resetProgress() {

        if (!progress) return;

        progress.classList.remove(
            "dks-ig-progress-running"
        );

        void progress.offsetWidth;

        if (!isPaused && !document.hidden && slides.length > 1) {

            progress.classList.add(
                "dks-ig-progress-running"
            );

        }

    }


    /* ====================================
       DISPLAY SLIDE
    ===================================== */

    function showSlide(index) {

        currentSlide = (
            (index % slides.length) + slides.length
        ) % slides.length;


        slides.forEach(function (slide, i) {

            const active = i === currentSlide;

            slide.classList.toggle(
                "dks-ig-active",
                active
            );

            slide.setAttribute(
                "aria-hidden",
                String(!active)
            );

        });


        dots.forEach(function (dot, i) {

            const active = i === currentSlide;

            dot.classList.toggle(
                "dks-ig-dot-active",
                active
            );

            if (active) {

                dot.setAttribute(
                    "aria-current",
                    "true"
                );

            } else {

                dot.removeAttribute("aria-current");

            }

        });


        /* UPDATE SLIDE COUNTER */

        if (counter) {

            counter.textContent = String(
                currentSlide + 1
            ).padStart(2, "0");

        }


        /* PRELOAD NEXT SLIDE IMAGE */

        const nextIndex = (
            currentSlide + 1
        ) % slides.length;

        preloadSlideImage(nextIndex);

        startAutoplay();

    }


    /* ====================================
       PRELOAD BACKGROUND IMAGE
    ===================================== */

    function preloadSlideImage(index) {

        if (!slides[index]) return;

        const background = slides[index].style
            .getPropertyValue("--dks-ig-bg");

        const match = background.match(
            /url\(['"]?(.*?)['"]?\)/
        );

        if (match && match[1]) {

            const image = new Image();

            image.src = match[1];

        }

    }


    /* ====================================
       NEXT AND PREVIOUS SLIDES
    ===================================== */

    function nextSlide() {

        showSlide(currentSlide + 1);

    }


    function previousSlide() {

        showSlide(currentSlide - 1);

    }


    /* ====================================
       AUTOPLAY - EVERY 4 SECONDS
    ===================================== */

    function startAutoplay() {

        clearTimeout(slideTimer);

        resetProgress();

        if (
            !isPaused &&
            !document.hidden &&
            slides.length > 1
        ) {

            slideTimer = setTimeout(
                nextSlide,
                slideDuration
            );

        }

    }


    /* ====================================
       NAVIGATION ARROWS
    ===================================== */

    if (prevBtn) {

        prevBtn.addEventListener(
            "click",
            previousSlide
        );

    }


    if (nextBtn) {

        nextBtn.addEventListener(
            "click",
            nextSlide
        );

    }


    /* ====================================
       DOT NAVIGATION
    ===================================== */

    dots.forEach(function (dot) {

        dot.addEventListener("click", function () {

            const index = Number(this.dataset.slide);

            if (
                Number.isInteger(index) &&
                index >= 0 &&
                index < slides.length
            ) {

                showSlide(index);

            }

        });

    });


    /* ====================================
       PAUSE AND RESUME
    ===================================== */

    function updatePauseButton() {

        if (!pauseBtn) return;

        pauseBtn.innerHTML = isPaused

            ? '<i class="fa-solid fa-play"></i>'

            : '<i class="fa-solid fa-pause"></i>';


        pauseBtn.setAttribute(

            "aria-label",

            isPaused
                ? "Play slideshow"
                : "Pause slideshow"

        );

    }


    if (pauseBtn) {

        pauseBtn.addEventListener("click", function () {

            isPaused = !isPaused;

            updatePauseButton();

            startAutoplay();

        });

    }


    /* ====================================
       MOBILE SWIPE FUNCTIONALITY
    ===================================== */

    let touchStartX = 0;

    let touchStartY = 0;


    hero.addEventListener("touchstart", function (e) {

        touchStartX = e.changedTouches[0].screenX;

        touchStartY = e.changedTouches[0].screenY;

    }, { passive: true });


    hero.addEventListener("touchend", function (e) {

        const touchEndX = e.changedTouches[0].screenX;

        const touchEndY = e.changedTouches[0].screenY;

        const differenceX = touchStartX - touchEndX;

        const differenceY = touchStartY - touchEndY;


        if (
            Math.abs(differenceX) > 60 &&
            Math.abs(differenceX) > Math.abs(differenceY)
        ) {

            if (differenceX > 0) {

                nextSlide();

            } else {

                previousSlide();

            }

        }

    }, { passive: true });


    /* ====================================
       KEYBOARD NAVIGATION
    ===================================== */

    hero.addEventListener("keydown", function (e) {

        if (e.key === "ArrowLeft") {

            previousSlide();

        }

        if (e.key === "ArrowRight") {

            nextSlide();

        }

    });


    /* ====================================
       PAUSE WHEN BROWSER TAB IS HIDDEN
    ===================================== */

    document.addEventListener(
        "visibilitychange",
        function () {

            startAutoplay();

        }
    );


    /* ====================================
       REDUCED MOTION PREFERENCE
    ===================================== */

    reducedMotion.addEventListener("change", function (e) {

        isPaused = e.matches;

        updatePauseButton();

        startAutoplay();

    });


    /* ====================================
       INITIALIZE SLIDER
    ===================================== */

    updatePauseButton();

    showSlide(0);

});



/* =========================================
   GOPALA KRISHNA INVISIBLE GRILLS
   WHATSAPP ENQUIRY FORM
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("kasiWhatsAppForm");

    if (!form) return;


    form.addEventListener("submit", function (e) {

        e.preventDefault();


        /* CUSTOMER DETAILS */

        const name = document
            .getElementById("kasiCustomerName")
            .value.trim();

        const phone = document
            .getElementById("kasiCustomerPhone")
            .value.trim();

        const city = document
            .getElementById("kasiCustomerCity")
            .value;

        const area = document
            .getElementById("kasiCustomerArea")
            .value.trim();

        const service = document
            .getElementById("kasiCustomerService")
            .value;

        const requirements = document
            .getElementById("kasiCustomerMessage")
            .value.trim();


        /* BUSINESS WHATSAPP NUMBER */

        const whatsappNumber = "919900009488";


        /* WHATSAPP MESSAGE */

        const message =
`Hi, I am interested in Gopala Krishna Invisible Grills. Please share your service details.

*Customer Name:* ${name}

*Mobile Number:* ${phone}

*City:* ${city}

*Area / Locality:* ${area}

*Required Service:* ${service}

*Requirements:* ${requirements || "Not specified"}

Please share the quotation and installation details.`;


        /* WHATSAPP REDIRECTION */

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;


        window.location.href = whatsappURL;

    });

});