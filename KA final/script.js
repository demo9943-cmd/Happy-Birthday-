/* =========================================
   BACKGROUND MUSIC
========================================= */

const music = document.getElementById("bg-music");


/*
   Try to start music automatically.
   Some browsers will block audible autoplay.
*/

function startMusic() {

    if (!music) return;

    music.volume = 0.5;

    const playPromise = music.play();

    if (playPromise !== undefined) {

        playPromise
            .then(() => {

                console.log("Background music started.");

            })
            .catch(() => {

                console.log(
                    "Autoplay blocked. Waiting for user interaction."
                );

            });

    }

}


/*
   Try autoplay when page loads.
*/

window.addEventListener("load", () => {

    startMusic();

});


/*
   If browser blocks autoplay,
   first user interaction starts music.
   No music button is required.
*/

function enableMusicAfterInteraction() {

    if (!music) return;

    music.volume = 0.5;

    music.play()
        .then(() => {

            console.log(
                "Music started after user interaction."
            );

        })
        .catch(() => {

            console.log(
                "Music could not be started."
            );

        });

}


/*
   First click / touch / keyboard interaction
*/

document.addEventListener(
    "click",
    enableMusicAfterInteraction,
    { once: true }
);

document.addEventListener(
    "touchstart",
    enableMusicAfterInteraction,
    { once: true }
);

document.addEventListener(
    "keydown",
    enableMusicAfterInteraction,
    { once: true }
);


/* =========================================
   REVEAL BIRTHDAY LETTER
========================================= */

function revealSurprise() {

    const letter =
        document.getElementById("letter");

    const button =
        document.getElementById("surprise-btn");


    if (!letter || !button) return;


    /*
       Check whether letter is currently open.
    */

    if (letter.classList.contains("show")) {

        // Close letter

        letter.classList.remove("show");

        button.textContent =
            "Open Your Letter 💌";

    }

    else {

        // Open letter

        letter.classList.add("show");

        button.textContent =
            "Close Letter 💌";


        // Create heart explosion

        createHeartExplosion();

    }

}


/* =========================================
   CREATE FLOATING HEART
========================================= */

function createHeart() {

    const container =
        document.getElementById(
            "hearts-container"
        );


    if (!container) return;


    const heart =
        document.createElement("div");


    heart.classList.add("heart");


    /*
       Different floating emojis
    */

    const hearts = [
        "❤️",
        "💖",
        "🌸",
        "✨",
        "💕",
        "💗",
        "💓"
    ];


    heart.innerText =
        hearts[
            Math.floor(
                Math.random() *
                hearts.length
            )
        ];


    /*
       Random horizontal position
    */

    heart.style.left =
        Math.random() * 100 + "vw";


    /*
       Random animation speed
    */

    heart.style.animationDuration =
        Math.random() * 3 + 3 + "s";


    /*
       Random heart size
    */

    heart.style.fontSize =
        Math.random() * 15 + 15 + "px";


    /*
       Random transparency
    */

    heart.style.opacity =
        Math.random() * 0.5 + 0.5;


    container.appendChild(heart);


    /*
       Remove heart after animation
    */

    setTimeout(() => {

        heart.remove();

    }, 6500);

}


/* =========================================
   CONTINUOUS FLOATING HEARTS
========================================= */

setInterval(
    createHeart,
    500
);


/* =========================================
   HEART EXPLOSION
========================================= */

function createHeartExplosion() {

    for (
        let i = 0;
        i < 20;
        i++
    ) {

        setTimeout(() => {

            createHeart();

        }, i * 60);

    }

}


/* =========================================
   INITIAL HEARTS
========================================= */

for (
    let i = 0;
    i < 8;
    i++
) {

    setTimeout(
        createHeart,
        i * 300
    );

}