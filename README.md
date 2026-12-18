# Ex07 Smiley Drawing using HTML5 Canvas
## Date:15-12-2026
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
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Creative Drawing Studio</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <header>
        <h1>🎨 Creative Drawing Studio</h1>
        <p>Unleash your creativity!</p>
    </header>

    <main class="container">

        <section class="toolbar">

            <h2>Drawing Tools</h2>

            <div class="tool-group">
                <label>Select Shape</label>
                <select id="shape">
                    <option value="freehand">Freehand</option>
                    <option value="line">Line</option>
                    <option value="rectangle">Rectangle</option>
                    <option value="circle">Circle</option>
                </select>
            </div>

            <div class="tool-group">
                <label>Drawing Color</label>
                <input type="color" id="color" value="#2563eb">
            </div>

            <div class="tool-group">
                <label>Line Width</label>
                <input type="range" id="lineWidth"
                    min="1" max="30" value="5">
                <span id="widthValue">5 px</span>
            </div>

            <div class="tool-group">
                <button id="eraseBtn">🧽 Eraser</button>
                <button id="clearBtn" class="clear">
                    🗑 Clear Canvas
                </button>
            </div>

        </section>

        <section class="drawing-area">
            <h2>Drawing Canvas</h2>
            <canvas id="canvas"></canvas>
        </section>

    </main>

    <footer>
        <p>Created with HTML, CSS and JavaScript ❤️</p>
    </footer>

    <script src="script.js"></script>
</body>
</html>
```


## OUTPUT

<img width="1600" height="900" alt="image" src="https://github.com/user-attachments/assets/00d5ec0c-1009-45e2-a987-b4021d9ec453" />


## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
