# Ex07 Smiley Drawing using HTML5 Canvas
## Date:
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
```
index.html

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Drawing Application</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="container">
        <h1>🎨 Drawing Application</h1>

        <div class="toolbar">
            <label>Shape:</label>
            <select id="shape">
                <option value="freehand">Freehand</option>
                <option value="line">Line</option>
                <option value="circle">Circle</option>
                <option value="rectangle">Rectangle</option>
            </select>

            <label>Color:</label>
            <input type="color" id="color" value="#000000">

            <label>Line Width:</label>
            <input type="range" id="width" min="1" max="20" value="3">

            <button id="erase">Eraser</button>
            <button id="clear">Clear Canvas</button>
        </div>

        <canvas id="canvas" width="800" height="450"></canvas>
    </div>

    <script src="script.js"></script>
</body>
</html>


style.css

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
}

body {
    min-height: 100vh;
    background: linear-gradient(135deg, #667eea, #764ba2);
    padding: 30px;
}

.container {
    max-width: 1000px;
    margin: auto;
    background: white;
    padding: 25px;
    border-radius: 15px;
    box-shadow: 0 8px 25px rgba(0,0,0,0.2);
}

h1 {
    text-align: center;
    color: #333;
    margin-bottom: 25px;
}

.toolbar {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 15px;
    margin-bottom: 20px;
    padding: 15px;
    background: #f1f3f8;
    border-radius: 10px;
}

label {
    font-weight: bold;
    color: #333;
}

select {
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 5px;
}

input[type="color"] {
    width: 45px;
    height: 35px;
    border: none;
    cursor: pointer;
}

input[type="range"] {
    width: 100px;
    cursor: pointer;
}

button {
    padding: 10px 15px;
    border: none;
    border-radius: 6px;
    background: #667eea;
    color: white;
    cursor: pointer;
    font-weight: bold;
}

button:hover {
    background: #4c5ed1;
}

#clear {
    background: #e74c3c;
}

#clear:hover {
    background: #c0392b;
}

#canvas {
    display: block;
    width: 100%;
    height: 450px;
    background: white;
    border: 2px solid #333;
    border-radius: 8px;
    cursor: crosshair;
    touch-action: none;
}


script.js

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


```

## OUTPUT

![alt text](<Screenshot 2026-12-19 004208.png>)
![alt text](<Screenshot 2026-12-19 004248.png>)

## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.

