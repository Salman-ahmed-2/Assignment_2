document.addEventListener("DOMContentLoaded", () => {

    animateWords();
    mouseGlow();
    rippleEffect();
    floatingParticles();
    hoverEffects();

});

// ===============================
// WORD ANIMATION
// ===============================

function animateWords() {

    const words = document.querySelectorAll(".word");

    words.forEach(word => {

        const delay = Number(word.dataset.delay || 0);

        setTimeout(() => {

            word.style.animation =
                "wordAppear .8s ease-out forwards";

        }, delay);

    });

}

// ===============================
// MOUSE GLOW
// ===============================

function mouseGlow() {

    const glow = document.getElementById("mouse-gradient");

    document.addEventListener("mousemove", e => {

        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
        glow.style.opacity = "1";

    });

    document.addEventListener("mouseleave", () => {

        glow.style.opacity = "0";

    });

}

// ===============================
// RIPPLE EFFECT
// ===============================

function rippleEffect() {

    document.addEventListener("click", e => {

        const ripple = document.createElement("div");

        ripple.className = "ripple";

        ripple.style.left = e.clientX + "px";
        ripple.style.top = e.clientY + "px";

        document.body.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 1000);

    });

}

// ===============================
// FLOATING PARTICLES
// ===============================

function floatingParticles() {

    const particles = document.querySelectorAll(".floating");

    let started = false;

    function startAnimation() {

        if (started) return;

        started = true;

        particles.forEach((particle, index) => {

            const delay =
                parseFloat(
                    particle.style.animationDelay || 0
                ) * 1000;

            setTimeout(() => {

                particle.style.animationPlayState =
                    "running";

                particle.style.opacity = "";

            }, delay + index * 100);

        });

    }

    window.addEventListener("scroll", startAnimation);

}

// ===============================
// WORD HOVER EFFECT
// ===============================

function hoverEffects() {

    const words = document.querySelectorAll(".word");

    words.forEach(word => {

        word.addEventListener("mouseenter", () => {

            word.style.textShadow =
                "0 0 20px rgba(255,255,255,.6)";

        });

        word.addEventListener("mouseleave", () => {

            word.style.textShadow = "none";

        });

    });

}

// ===============================
// OPTIONAL PARALLAX EFFECT
// ===============================

window.addEventListener("mousemove", e => {

    const x =
        (e.clientX / window.innerWidth - 0.5) * 10;

    const y =
        (e.clientY / window.innerHeight - 0.5) * 10;

    document.querySelectorAll(".floating").forEach(el => {

        el.style.transform =
            `translate(${x}px, ${y}px)`;

    });

});

// ===============================
// Fade Footer Dots
// ===============================

const footerDots =
    document.querySelectorAll(".footer-dots span");

footerDots.forEach((dot, index) => {

    dot.animate(

        [
            { opacity: .3, transform: "scale(1)" },
            { opacity: 1, transform: "scale(1.8)" },
            { opacity: .3, transform: "scale(1)" }

        ],

        {

            duration: 1800,

            iterations: Infinity,

            delay: index * 250

        }

    );

});

// ===============================
// Smooth Intro Fade
// ===============================

window.addEventListener("load", () => {

    document.body.animate(

        [

            {

                opacity: 0

            },

            {

                opacity: 1

            }

        ],

        {

            duration: 1200,

            fill: "forwards"

        }

    );

});

// ===============================
// Random Floating Twinkle
// ===============================

setInterval(() => {

    const particles =
        document.querySelectorAll(".floating");

    const random =
        particles[
            Math.floor(Math.random() * particles.length)
        ];

    random.animate(

        [

            {

                opacity: .2,

                transform: "scale(1)"

            },

            {

                opacity: 1,

                transform: "scale(3)"

            },

            {

                opacity: .2,

                transform: "scale(1)"

            }

        ],

        {

            duration: 1500

        }

    );

}, 2000);

// ===============================
// Resize Handling
// ===============================

window.addEventListener("resize", () => {

    document.querySelectorAll(".floating")
        .forEach(el => {

            el.style.animationPlayState = "running";

        });

});