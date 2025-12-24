function atbash() {
    const input = document.getElementById("inputText").value;
    let result = "";
    let steps = "";

    for (let ch of input) {
        if (ch >= 'A' && ch <= 'Z') {
            let mapped = String.fromCharCode(90 - (ch.charCodeAt(0) - 65));
            result += mapped;
            steps += `${ch} → ${mapped}<br>`;
        } 
        else if (ch >= 'a' && ch <= 'z') {
            let mapped = String.fromCharCode(122 - (ch.charCodeAt(0) - 97));
            result += mapped;
            steps += `${ch} → ${mapped}<br>`;
        } 
        else {
            result += ch;
            steps += `${ch} → ${ch}<br>`;
        }
    }

    document.getElementById("outputText").value = result;
    document.getElementById("steps").innerHTML = steps;
}
// ===== CIPHER BACKGROUND ANIMATION =====
const canvas = document.getElementById("cipherCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const fontSize = 16;
const columns = canvas.width / fontSize;

// Array to track drops
const drops = [];
for (let i = 0; i < columns; i++) {
    drops[i] = Math.random() * canvas.height;
}

function drawCipherRain() {
    // Fade background slightly
    ctx.fillStyle = "rgba(2, 6, 23, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#38bdf8";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        const text = letters.charAt(Math.floor(Math.random() * letters.length));
        ctx.fillText(text, i * fontSize, drops[i]);

        if (drops[i] > canvas.height && Math.random() > 0.97) {
            drops[i] = 0;
        }

        drops[i] += fontSize;
    }
}

setInterval(drawCipherRain, 50);

// Resize handling
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

