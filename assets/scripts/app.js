const texts = [
    "For years, I searched my soul mate.",
    "In the pages of every book I read,",
    "In the melody of nostalgic songs I heard,",
    "I imagined my soul mate.",
    "The day I saw you,",
    "I knew, you were the one.",
    "The missing piece of my life.",
    "Such a charm, beautiful girl. ✨",
    "So,.. I'm asking you.",
    "I promise. I protect you,",
    "I stand with you in every storm.",
    "Will you be my princes? 💍",
];

const textElement = document.getElementById("text");

let currentIndex = 0;
function changeText() {
    textElement.textContent = texts[currentIndex];
    textElement.style.opacity = 1;

    setTimeout(() => {
        if (currentIndex < texts.length - 1) {
            textElement.style.opacity = 0;

            setTimeout(() => {
                currentIndex++;
                changeText();
            }, 1000);
        }
    }, 3000);
}

function stars() {
    const count = 500;
    const scene = document.getElementById("text-container");

    let i = 0;

    while (i < count) {
        const star = document.createElement("i");
        const x = Math.floor(Math.random() * window.innerWidth);
        const y = Math.floor(Math.random() * window.innerHeight);
        const duration = Math.random() * 10;
        const size = Math.random() * 2;

        star.style.left = x + "px";
        star.style.top = y + "px";
        star.style.width = 1 + size + "px";
        star.style.height = 1 + size + "px";

        star.style.animationDuration = 5 + duration + "s";
        star.style.animationDelay = duration + "s";

        scene.appendChild(star);

        i++;
    }
}

window.addEventListener(
    "mousemove",
    function (e) {
        var arr = [1, 0.9, 0.8];

        arr.forEach(function (i) {
            var x = (1 - i) * 75;
            var star = document.createElement("i");

            star.style.top =
                e.pageY + Math.round(Math.random() * x - x / 2) + "px";
            star.style.left =
                e.pageX + Math.round(Math.random() * x - x / 2) + "px";

            star.style.width = "2px";
            star.style.height = "2px";

            document.body.appendChild(star);

            window.setTimeout(function () {
                document.body.removeChild(star);
            }, Math.round(Math.random() * i * 600));
        });
    },
    false
);

let typing = false;

document.addEventListener("DOMContentLoaded", () => {
    const textContainer = document.getElementById("text-container");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !typing) {
                    changeText();
                    stars();
                    typing = true;
                }
            });
        },
        {
            root: null,
            threshold: 0.5,
        }
    );

    observer.observe(textContainer);
});
