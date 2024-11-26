const texts = [
    "I find you in the pages of a book",
    "In every nostalgic song I hear",
    "A melody I long to share with you",
    "A voice that feels so near.",
    "When loneliness wraps its quiet embrace",
    "And life’s weary shadows cloud my space",
    "I know you’re out there, steady and true",
    "Someday, our paths will meet anew",
];

const textElement = document.getElementById("text");

let currentIndex = 0;

function changeText() {
    // Set the current word
    textElement.textContent = texts[currentIndex];

    // Fade in
    textElement.style.opacity = 1;

    // Wait for fade-in to complete, then fade out after 2 seconds
    setTimeout(() => {
        textElement.style.opacity = 0;

        // After fade-out, change the word
        setTimeout(() => {
            currentIndex = (currentIndex + 1) % texts.length; // Cycle through words
            changeText();
        }, 1000); // Matches transition time for opacity
    }, 3000); // Duration text stays visible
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

stars();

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

document.addEventListener("DOMContentLoaded", () => {
    const textContainer = document.getElementById("text-container");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    changeText();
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
