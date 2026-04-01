const container = document.getElementById("ui");

const text = " I Love U ";
const repeatText = text.repeat(30);
const letters = [];

let baseT = 0;
const totalLetters = repeatText.length;
const spacing = (Math.PI * 2) / totalLetters;

for (let i = 0; i < totalLetters; i++) {
    const span = document.createElement("span");
    span.className = "letter";
    span.innerText = repeatText[i];
    container.appendChild(span);
    letters.push(span);
}

function heart(t) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y =
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t);
    return { x, y };
}

function animate() {
    baseT += 0.01;

    letters.forEach((el, i) => {
        const t = baseT + i * spacing;

        const pos = heart(t);
        const next = heart(t + 0.01);

        const scale = 18;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        const x = centerX + pos.x * scale;
        const y = centerY - pos.y * scale;

        const angle = Math.atan2(
            next.y - pos.y,
            next.x - pos.x
        ) * (180 / Math.PI);

        el.style.left = x + "px";
        el.style.top = y + "px";
        el.style.transform = `rotate(${-angle}deg)`;
    });

    requestAnimationFrame(animate);
}

animate();