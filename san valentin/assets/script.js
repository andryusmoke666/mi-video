const text = `
Hola ❤️

Solo quería decirte que me haces sonreír
más de lo que imaginas.

Cada conversación contigo
hace mi día mejor.

¿Te gustaría ser mi San Valentín? 😌
`;

let i = 0;

function openLetter() {
    document.querySelector(".envelope").style.display = "none";
    document.getElementById("letter").style.display = "block";

    document.getElementById("music").play();

    typeWriter();
    createHearts();
}

function typeWriter() {
    if (i < text.length) {
        document.getElementById("message").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 40);
    }
}

function surprise() {
    alert("Prometo invitarte chocolate 🍫 y abrazos ❤️");
}

function createHearts() {
    const hearts = document.querySelector(".hearts");

    setInterval(() => {
        const heart = document.createElement("span");
        heart.innerHTML = "❤️";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (Math.random() * 3 + 2) + "s";
        hearts.appendChild(heart);

        setTimeout(() => heart.remove(), 5000);
    }, 300);
}
