/* ==============================
   BIRTHDAY DOMINIC
   MIDNIGHT BLACK × BLUE
============================== */

const openBtn = document.getElementById("openBtn");
const opening = document.getElementById("opening");
const mainContent = document.getElementById("mainContent");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

const memoryBtn = document.getElementById("memoryBtn");


/* ==============================
   OPEN WEBSITE
============================== */

openBtn.addEventListener("click", async () => {

    /* PLAY MUSIC */

    try {
        await music.play();

        musicBtn.innerHTML = "⏸ Pause Music";

    } catch (error) {
        console.log("Music playback requires interaction.");
        musicBtn.innerHTML = "🎵 Play Music";
    }


    /* BLUE PARTICLES FALLING */

    for(let i = 0; i < 80; i++){

        const item = document.createElement("div");

        const icons = [
            "💙",
            "✨",
            "⭐",
            "✦",
            "♡",
            "❄️"
        ];

        item.innerHTML =
        icons[Math.floor(Math.random() * icons.length)];

        item.classList.add("falling");

        item.style.left =
        Math.random() * 100 + "vw";

        item.style.fontSize =
        (Math.random() * 20 + 15) + "px";

        item.style.animationDuration =
        (Math.random() * 3 + 2) + "s";

        item.style.animationDelay =
        Math.random() * 1.5 + "s";

        document.body.appendChild(item);

        setTimeout(() => {
            item.remove();
        }, 6000);

    }


    /* OPENING TRANSITION */

    setTimeout(() => {

        opening.style.opacity = "0";
        opening.style.transition = "1s ease";

        setTimeout(() => {

            opening.style.display = "none";

            mainContent.style.display = "block";

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }, 1000);

    }, 1800);

});


/* ==============================
   MEMORY BUTTON
============================== */

memoryBtn.addEventListener("click", () => {

    document.getElementById("memories").scrollIntoView({
        behavior: "smooth"
    });

});


/* ==============================
   MUSIC BUTTON
============================== */

musicBtn.addEventListener("click", async () => {

    if (music.paused) {

        try {

            await music.play();

            musicBtn.innerHTML = "⏸ Pause Music";

        } catch(error) {

            console.log("Unable to play music.");

        }

    } else {

        music.pause();

        musicBtn.innerHTML = "🎵 Play Music";

    }

});


/* ==============================
   AUTO PHOTO SLIDER
============================== */

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;

function showSlide(index) {

    if (!slides.length) return;

    slides.forEach((slide) => {
        slide.classList.remove("active");
    });

    dots.forEach((dot) => {
        dot.classList.remove("active");
    });

    slides[index].classList.add("active");

    if (dots[index]) {
        dots[index].classList.add("active");
    }

}

function nextSlide() {

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide(currentSlide);

}

setInterval(nextSlide, 3000);


/* ==============================
   CLICK PHOTO DOTS
============================== */

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        currentSlide = index;

        showSlide(currentSlide);

    });

});


/* ==============================
   FLOATING BLUE HEARTS
============================== */

const heartsContainer = document.querySelector(".hearts");

function createHeart() {

    if (!heartsContainer) return;

    const heart = document.createElement("div");

    heart.classList.add("heart");

    const icons = [
        "💙",
        "♡",
        "✦",
        "✨",
        "⋆",
        "⭐"
    ];

    heart.innerHTML =
    icons[Math.floor(Math.random() * icons.length)];

    heart.style.left =
    Math.random() * 100 + "%";

    heart.style.fontSize =
    Math.random() * 18 + 14 + "px";

    heart.style.animationDuration =
    Math.random() * 5 + 8 + "s";

    heart.style.opacity =
    Math.random() * 0.5 + 0.3;

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 14000);

}

setInterval(createHeart, 700);


/* ==============================
   INITIAL SETTINGS
============================== */

showSlide(0);

if (musicBtn && music) {

    musicBtn.innerHTML = music.paused
        ? "🎵 Play Music"
        : "⏸ Pause Music";

}
