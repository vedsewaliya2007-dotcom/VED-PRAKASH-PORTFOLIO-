// ==========================
// LOADER
// ==========================

window.addEventListener("load", () => {

    const loader =
        document.querySelector(".loader");

    loader.style.opacity = "0";

    setTimeout(() => {

        loader.style.display = "none";

    }, 500);

});


// ==========================
// TYPING ANIMATION
// ==========================

const typingText =
    document.getElementById("typing-text");

const words = [

    "B.Sc. Agriculture Student",

    "AI-Assisted Web Developer",

    "Agriculture Educator",

    "Responsive Website Developer"

];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentWord =
        words[wordIndex];

    if (!isDeleting) {

        typingText.textContent =
            currentWord.substring(
                0,
                charIndex + 1
            );

        charIndex++;

        if (
            charIndex ===
            currentWord.length
        ) {

            isDeleting = true;

            setTimeout(
                typeEffect,
                1500
            );

            return;
        }

    } else {

        typingText.textContent =
            currentWord.substring(
                0,
                charIndex - 1
            );

        charIndex--;

        if (charIndex === 0) {

            isDeleting = false;

            wordIndex++;

            if (
                wordIndex >=
                words.length
            ) {

                wordIndex = 0;
            }
        }
    }

    setTimeout(
        typeEffect,
        isDeleting ? 50 : 100
    );
}

typeEffect();


// ==========================
// DARK / LIGHT MODE
// ==========================

const themeBtn =
    document.getElementById(
        "theme-btn"
    );

const savedTheme =
    localStorage.getItem("theme");

if (savedTheme === "light") {

    document.body.classList.add(
        "light-mode"
    );

    themeBtn.classList.remove(
        "fa-moon"
    );

    themeBtn.classList.add(
        "fa-sun"
    );
}

themeBtn.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "light-mode"
        );

        if (
            document.body.classList.contains(
                "light-mode"
            )
        ) {

            themeBtn.classList.remove(
                "fa-moon"
            );

            themeBtn.classList.add(
                "fa-sun"
            );

            localStorage.setItem(
                "theme",
                "light"
            );

        } else {

            themeBtn.classList.remove(
                "fa-sun"
            );

            themeBtn.classList.add(
                "fa-moon"
            );

            localStorage.setItem(
                "theme",
                "dark"
            );
        }
    }
);


// ==========================
// MOBILE MENU
// ==========================

const menuToggle =
    document.getElementById(
        "menu-toggle"
    );

const navLinks =
    document.querySelector(
        ".nav-links"
    );

menuToggle.addEventListener(
    "click",
    () => {

        navLinks.classList.toggle(
            "active"
        );
    }
);


// ==========================
// AUTO CLOSE MOBILE MENU
// ==========================

document
    .querySelectorAll(
        ".nav-links a"
    )
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                navLinks.classList.remove(
                    "active"
                );
            }
        );

    });


// ==========================
// SMOOTH SCROLL
// ==========================

document
    .querySelectorAll(
        '.nav-links a'
    )
    .forEach(link => {

        link.addEventListener(
            "click",
            e => {

                e.preventDefault();

                const target =
                    document.querySelector(
                        link.getAttribute(
                            "href"
                        )
                    );

                target.scrollIntoView({

                    behavior: "smooth"

                });
            }
        );
    });


// ==========================
// NAVBAR SCROLL EFFECT
// ==========================

const navbar =
    document.querySelector(
        ".navbar"
    );

window.addEventListener(
    "scroll",
    () => {

        if (
            window.scrollY > 50
        ) {

            navbar.style.padding =
                "15px 8%";

        } else {

            navbar.style.padding =
                "20px 8%";
        }
    }
);


// ==========================
// SCROLL REVEAL
// ==========================

const revealElements =
    document.querySelectorAll(

        ".section-title, \
         .skill-card, \
         .project-card, \
         .timeline-item, \
         .certificate-card"

    );

function reveal() {

    revealElements.forEach(

        element => {

            const windowHeight =
                window.innerHeight;

            const revealTop =
                element
                .getBoundingClientRect()
                .top;

            const revealPoint =
                100;

            if (

                revealTop <
                windowHeight -
                revealPoint

            ) {

                element.classList.add(
                    "active"
                );
            }
        }
    );
}

window.addEventListener(
    "scroll",
    reveal
);

reveal();


// ==========================
// CONTACT FORM DEMO
// ==========================

const contactForm =
    document.querySelector(
        ".contact-form"
    );

if (contactForm) {

    contactForm.addEventListener(

        "submit",

        e => {

            e.preventDefault();

            alert(

                "Thank you! Your message has been received. Firebase integration can be added to send messages directly."

            );

            contactForm.reset();

        }
    );
}


// ==========================
// CONSOLE BRANDING
// ==========================

console.log(

    "%cPortfolio Developed by Ved Prakash Verma",

    "color:#22c55e; font-size:18px; font-weight:bold;"

);

console.log(

    "%cB.Sc. Agriculture Student | AI-Assisted Web Developer",

    "color:#facc15; font-size:14px;"

);