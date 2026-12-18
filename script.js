const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const shape = document.getElementById("shape");
const color = document.getElementById("color");
const width = document.getElementById("width");
const clear = document.getElementById("clear");
const erase = document.getElementById("erase");

let drawing = false;
let startX, startY;
let snapshot;
let isErasing = false;

function getPosition(e) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (e.clientX - rect.left) * canvas.width / rect.width,
        y: (e.clientY - rect.top) * canvas.height / rect.height
    };
}

canvas.addEventListener("pointerdown", (e) => {
    drawing = true;

    const pos = getPosition(e);
    startX = pos.x;
    startY = pos.y;

    snapshot = ctx.getImageData(
        0, 0, canvas.width, canvas.height
    );

    ctx.beginPath();
    ctx.moveTo(startX, startY);
    canvas.setPointerCapture(e.pointerId);
});

canvas.addEventListener("pointermove", (e) => {
    if (!drawing) return;

    const pos = getPosition(e);
    const currentShape = shape.value;

    ctx.putImageData(snapshot, 0, 0);

    ctx.strokeStyle = isErasing ? "#ffffff" : color.value;
    ctx.lineWidth = width.value;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (currentShape === "freehand" || isErasing) {
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();

        startX = pos.x;
        startY = pos.y;

        snapshot = ctx.getImageData(
            0, 0, canvas.width, canvas.height
        );
    }

    else if (currentShape === "line") {
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
    }

    else if (currentShape === "rectangle") {
        ctx.strokeRect(
            startX,
            startY,
            pos.x - startX,
            pos.y - startY
        );
    }

    else if (currentShape === "circle") {
        const radius = Math.sqrt(
            Math.pow(pos.x - startX, 2) +
            Math.pow(pos.y - startY, 2)
        );

        ctx.beginPath();
        ctx.arc(startX, startY, radius, 0, Math.PI * 2);
        ctx.stroke();
    }
});

function stopDrawing() {
    drawing = false;
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);

clear.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});

erase.addEventListener("click", () => {
    isErasing = !isErasing;

    erase.textContent = isErasing ? "Drawing Mode" : "Eraser";
});