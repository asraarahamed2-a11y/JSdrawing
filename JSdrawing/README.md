# JSdrawing
Ex.No:07 JAVASCRIPT-BASED DRAWING APPLICATION
Date: 01 - 12 - 2026
AIM
To develop a JavaScript-based drawing application using HTML5 Canvas to draw shapes such as Line, Rectangle, and Circle.

ALGORITHM
Create an HTML page.
Add a <canvas> element to create the drawing area.
Add a drop-down list to select the shape (Line, Rectangle, or Circle).
Obtain the canvas context using getContext("2d").
Capture the starting coordinates when the mouse button is pressed (mousedown).
Capture the ending coordinates when the mouse button is released (mouseup).
Determine the selected shape from the drop-down list.
Draw the selected shape:
Use moveTo() and lineTo() for a line.
Use strokeRect() for a rectangle.
Use arc() for a circle.
Display the drawn shape on the canvas.

PROGRAM
css-program:
body {
    text-align: center;
    font-family: Arial;
    background: #f2f2f2;
}

.toolbar {
    margin: 20px;
}

canvas {
    background: white;
    border: 2px solid black;
    cursor: crosshair;
}

select, button {
    padding: 8px;
    margin: 10px;
}

Js-program:
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const shape = document.getElementById("shape");

let startX, startY;

canvas.addEventListener("mousedown", function(e) {
    startX = e.offsetX;
    startY = e.offsetY;
});

canvas.addEventListener("mouseup", function(e) {
    let endX = e.offsetX;
    let endY = e.offsetY;

    ctx.beginPath();

    if (shape.value === "line") {
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
    }

    else if (shape.value === "rectangle") {
        ctx.strokeRect(startX, startY, endX - startX, endY - startY);
    }

    else if (shape.value === "circle") {
        let radius = Math.sqrt(
            (endX - startX) ** 2 + (endY - startY) ** 2
        );

        ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
        ctx.stroke();
    }
});

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

html-program:
<!DOCTYPE html>
<html>
<head>
    <title>JS Drawing Application</title>
    {% load static %}
    <link rel="stylesheet" href="{% static 'css/style.css' %}">
</head>
<body>

    <h1>JavaScript Drawing Application</h1>

    <div class="toolbar">
        <label>Select Shape:</label>
        <select id="shape">
            <option value="line">Line</option>
            <option value="rectangle">Rectangle</option>
            <option value="circle">Circle</option>
        </select>

        <button onclick="clearCanvas()">Clear</button>
    </div>

    <canvas id="canvas" width="800" height="500"></canvas>

    <script src="{% static 'js/script.js' %}"></script>
</body>
</html>

OUTPUT
![alt text](<Screenshot 2026-12-01 211245.png>)

RESULT
A JavaScript-based drawing application was successfully developed using HTML5 Canvas. The application enables users to draw Lines, Rectangles, and Circles interactively using mouse events.
