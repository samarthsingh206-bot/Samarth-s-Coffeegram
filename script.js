/*
    Coffeegram Website JavaScript
    Course Modules 6 & 7 Compliant
    Uses: let/const, standard functions, DOM selectors, classList,
          getAttribute/setAttribute, createElement, addEventListener,
          setInterval, setTimeout, and modular arithmetic.
*/

document.addEventListener("DOMContentLoaded", function () {
    /* 1. Sticky Header Scroll Shadow */
    const siteHeader = document.getElementById("site-header");
    if (siteHeader) {
        window.addEventListener("scroll", function () {
            const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
            if (scrollTop > 30) {
                siteHeader.classList.add("scrolled");
            } else {
                siteHeader.classList.remove("scrolled");
            }
        });
    }

    /* 2. Mobile Navigation Toggle */
    const menuToggleBtn = document.getElementById("menu-toggle-btn");
    const navLinks = document.getElementById("nav-links");

    if (menuToggleBtn && navLinks) {
        menuToggleBtn.addEventListener("click", function () {
            navLinks.classList.toggle("open");
            if (navLinks.classList.contains("open")) {
                menuToggleBtn.textContent = "Close";
                menuToggleBtn.setAttribute("aria-expanded", "true");
            } else {
                menuToggleBtn.textContent = "Menu";
                menuToggleBtn.setAttribute("aria-expanded", "false");
            }
        });
    }

    /* 3. Light / Dark Roast Theme Toggle */
    const themeToggleBtn = document.getElementById("theme-toggle-btn");
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", function () {
            document.body.classList.toggle("dark-roast");
            if (document.body.classList.contains("dark-roast")) {
                themeToggleBtn.textContent = "Light Roast";
                themeToggleBtn.setAttribute("aria-pressed", "true");
            } else {
                themeToggleBtn.textContent = "Dark Roast";
                themeToggleBtn.setAttribute("aria-pressed", "false");
            }
        });
    }

    /* 4. Home Page Featured Highlights Slider */
    const sliderContainer = document.getElementById("featured-slider");
    if (sliderContainer) {
        const slides = sliderContainer.getElementsByClassName("slide-item");
        const prevBtn = document.getElementById("slider-prev");
        const nextBtn = document.getElementById("slider-next");
        const dotsBox = document.getElementById("slider-dots");
        let currentSlide = 0;

        function showSlide(targetIndex) {
            currentSlide = (targetIndex + slides.length) % slides.length;
            for (let i = 0; i < slides.length; i++) {
                slides[i].classList.remove("active");
            }
            slides[currentSlide].classList.add("active");

            if (dotsBox) {
                const allDots = dotsBox.children;
                for (let j = 0; j < allDots.length; j++) {
                    allDots[j].classList.remove("active");
                }
                if (allDots[currentSlide]) {
                    allDots[currentSlide].classList.add("active");
                }
            }
        }

        if (dotsBox && slides.length > 0) {
            for (let i = 0; i < slides.length; i++) {
                const dot = document.createElement("button");
                dot.setAttribute("type", "button");
                dot.setAttribute("class", "slider-dot");
                dot.setAttribute("data-slide-index", `${i}`);
                dot.setAttribute("aria-label", `Show slide ${i + 1}`);
                if (i === 0) {
                    dot.classList.add("active");
                }
                dotsBox.appendChild(dot);
            }

            dotsBox.addEventListener("click", function (e) {
                if (e.target && e.target.classList.contains("slider-dot")) {
                    const idx = parseInt(e.target.getAttribute("data-slide-index"), 10);
                    showSlide(idx);
                }
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener("click", function () {
                showSlide(currentSlide - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", function () {
                showSlide(currentSlide + 1);
            });
        }

        if (slides.length > 1) {
            setInterval(function () {
                showSlide(currentSlide + 1);
            }, 5500);
        }
    }

    /* 5. Menu Page Category Filter & Live Search */
    const filterBar = document.getElementById("menu-filter-bar");
    const menuSearchInput = document.getElementById("menu-search-input");
    const menuSearchBtn = document.getElementById("menu-search-btn");
    const menuResetBtn = document.getElementById("menu-reset-btn");
    const menuStatusText = document.getElementById("menu-status-text");

    if (filterBar && menuSearchInput) {
        const categoryBlocks = document.getElementsByClassName("menu-category-block");
        const menuCards = document.getElementsByClassName("menu-card");
        let activeCategory = "all";

        function applyMenuFilters() {
            const rawQuery = menuSearchInput.value.trim().toLowerCase();
            let visibleCount = 0;

            for (let i = 0; i < menuCards.length; i++) {
                const card = menuCards[i];
                const cardCategory = card.getAttribute("data-category");
                const cardText = card.textContent.toLowerCase();

                const matchesCategory = activeCategory === "all" || cardCategory === activeCategory;
                const matchesSearch = rawQuery === "" || cardText.indexOf(rawQuery) !== -1;

                if (matchesCategory && matchesSearch) {
                    card.classList.remove("hidden");
                    visibleCount++;
                } else {
                    card.classList.add("hidden");
                }
            }

            for (let j = 0; j < categoryBlocks.length; j++) {
                const block = categoryBlocks[j];
                const cardsInBlock = block.getElementsByClassName("menu-card");
                let hasVisibleCard = false;

                for (let k = 0; k < cardsInBlock.length; k++) {
                    if (!cardsInBlock[k].classList.contains("hidden")) {
                        hasVisibleCard = true;
                        break;
                    }
                }

                if (hasVisibleCard) {
                    block.classList.remove("hidden");
                } else {
                    block.classList.add("hidden");
                }
            }

            if (menuStatusText) {
                if (visibleCount === 0) {
                    menuStatusText.textContent = "No menu items matched your filter. Click Reset to view all items.";
                } else {
                    menuStatusText.textContent = `Showing ${visibleCount} menu items`;
                }
            }
        }

        filterBar.addEventListener("click", function (e) {
            if (e.target && e.target.classList.contains("filter-btn")) {
                const buttons = filterBar.getElementsByClassName("filter-btn");
                for (let i = 0; i < buttons.length; i++) {
                    buttons[i].classList.remove("active");
                }
                e.target.classList.add("active");
                activeCategory = e.target.getAttribute("data-category");
                applyMenuFilters();
            }
        });

        menuSearchInput.addEventListener("keydown", function () {
            setTimeout(applyMenuFilters, 20);
        });

        if (menuSearchBtn) {
            menuSearchBtn.addEventListener("click", applyMenuFilters);
        }

        if (menuResetBtn) {
            menuResetBtn.addEventListener("click", function () {
                menuSearchInput.value = "";
                activeCategory = "all";
                const buttons = filterBar.getElementsByClassName("filter-btn");
                for (let i = 0; i < buttons.length; i++) {
                    buttons[i].classList.remove("active");
                    if (buttons[i].getAttribute("data-category") === "all") {
                        buttons[i].classList.add("active");
                    }
                }
                applyMenuFilters();
            });
        }

        applyMenuFilters();
    }

    /* 6. Contact Page Inquiry Validation & Live Preview */
    const checkFormBtn = document.getElementById("check-form-btn");
    const feedbackBox = document.getElementById("form-feedback");

    if (checkFormBtn && feedbackBox) {
        checkFormBtn.addEventListener("click", function () {
            const fullName = document.getElementById("visitor-name").value.trim();
            const email = document.getElementById("visitor-email").value.trim();
            const guestCountRaw = document.getElementById("guest-count").value.trim();
            const message = document.getElementById("visitor-message").value.trim();
            const consentBox = document.getElementById("visitor-consent");
            const typeRadios = document.getElementsByName("inquiry_type");

            let selectedType = "General Inquiry";
            for (const radio of typeRadios) {
                if (radio.checked) {
                    selectedType = radio.value;
                    break;
                }
            }

            const errors = [];
            if (fullName.length < 2) {
                errors.push("Please enter your full name (at least 2 characters).");
            }
            if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
                errors.push("Please enter a valid email address.");
            }
            const guests = parseInt(guestCountRaw, 10);
            if (guestCountRaw !== "" && !(guests >= 1 && guests <= 50)) {
                errors.push("People / item count must be between 1 and 50.");
            }
            if (message.length < 10) {
                errors.push("Please write at least 10 characters in your message.");
            }
            if (!consentBox.checked) {
                errors.push("Please tick the confirmation checkbox before sending.");
            }

            feedbackBox.classList.remove("hidden");
            feedbackBox.classList.remove("feedback-error");
            feedbackBox.classList.remove("feedback-success");

            if (errors.length > 0) {
                feedbackBox.classList.add("feedback-error");
                feedbackBox.textContent = `Please fix the following:\n- ${errors[0]}`;
                return;
            }

            feedbackBox.classList.add("feedback-success");
            const countDisplay = guestCountRaw === "" ? "Not specified" : `${guests}`;
            feedbackBox.textContent =
                `Ready to send! Preview:\n` +
                `Name: ${fullName}\n` +
                `Email: ${email}\n` +
                `Topic: ${selectedType} (Count: ${countDisplay})\n` +
                `Message: ${message}\n` +
                `Click "Send via Email" below to open your mail app and submit to hello@coffeegram.in.`;
        });
    }
});
