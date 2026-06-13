// ===== PASSWORD PAGE =====

const inputs = document.querySelectorAll(".otp-input");
const numberButtons = document.querySelectorAll(".number-button");
const form = document.querySelector("form");

if (inputs.length && numberButtons.length && form) {

    let currentIndex = 0;

    numberButtons.forEach(button => {
        button.addEventListener("click", () => {
            const value = button.textContent.trim();

            if (value.toLowerCase() === "delete") {
                if (currentIndex > 0) {
                    currentIndex--;
                    inputs[currentIndex].value = "";
                }
                return;
            }

            if (value.toLowerCase() === "submit") {
                return;
            }

            if (currentIndex < inputs.length) {
                inputs[currentIndex].value = value;
                currentIndex++;
            }
        });
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const password = [...inputs]
            .map(input => input.value)
            .join("");

        if (password === "1310") {

            alert("Selamat datang Celju 💜");

            setTimeout(() => {
                window.location.href = "scrap.html";
            }, 500);

        } else {
            alert("Password salah 😝");
        }
    });
}

// ===== PHOTO RAIN PAGE =====

const container = document.getElementById("rain-container");

if (container) {

    const photos = [
        "image/celju1.jpeg",
        "image/celju2.png",
        "image/celju3.jpeg",
        "image/celju4.jpeg",
        "image/celju5.jpeg",
    ];

    function createPhoto() {

        const photo = document.createElement("div");

        photo.classList.add("polaroid");

        const randomPhoto =
            photos[Math.floor(Math.random() * photos.length)];

        photo.innerHTML = `<img src="${randomPhoto}">`;

        photo.style.left =
            Math.random() * window.innerWidth + "px";

        photo.style.setProperty(
            "--rotate",
            `${Math.random() * 40 - 20}deg`
        );

        photo.style.animationDuration =
            8 + Math.random() * 8 + "s";

        container.appendChild(photo);

        setTimeout(() => {
            photo.remove();
        }, 16000);
    }

    setInterval(createPhoto, 350);
}