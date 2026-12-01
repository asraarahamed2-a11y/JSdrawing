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