const canvas = document.getElementById("canvas");
const  ctx = canvas.getContext("2d");
const draw_button = document.getElementById("draw");
const erase_button = document.getElementById("erase");
const undo_button = document.getElementById("undo");
const clean_button = document.getElementById("clean");
const brush_size = document.getElementById("brush_size");
const color_picker = document.getElementById("color_picker");
const stamp_button = document.getElementById("stamp");

let drawing = false;
let mode = "draw";
let size = brush_size.value;
let color = color_picker.value;
let undo_stack = [];

undo_stack.push(ctx.getImageData(0, 0, canvas.width, canvas.height));

ctx.lineCap = "round";
ctx.lineJoin = "round";

draw_button.addEventListener("click", function() {
    mode = "draw";
});

erase_button.addEventListener("click", function() {
    mode = "erase";
});

clean_button.addEventListener("click", function() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    undo_stack.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
});

undo_button.addEventListener("click", function() {
    if (undo_stack.length > 1) {
        undo_stack.pop();

        ctx.putImageData(undo_stack[undo_stack.length - 1], 0, 0);
    }
});

brush_size.addEventListener("input", function() {
    size = brush_size.value;
});

color_picker.addEventListener("input", function() {
    color = color_picker.value;
});

stamp_button.addEventListener("click", function() {
    mode = "stamp";
});

canvas.addEventListener("mousedown", function(event) {
    if (mode === "stamp") {
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = color;
        ctx.font = "40px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("❄", event.offsetX, event.offsetY);

        undo_stack.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
        return;
    }

    drawing = true;

    ctx.lineWidth = size;
    if (mode === "draw") {
        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
    } else {
        ctx.globalCompositeOperation = "destination-out";
    }

    ctx.beginPath();
    ctx.arc(event.offsetX, event.offsetY, size / 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(event.offsetX, event.offsetY);
});

canvas.addEventListener("mousemove", function(event) {
    if (drawing) {
        ctx.lineTo(event.offsetX, event.offsetY);

        ctx.lineWidth = size;

        if (mode === "draw") {
            ctx.globalCompositeOperation = "source-over";
            ctx.strokeStyle = color;
            
        } else {
            ctx.globalCompositeOperation = "destination-out";
        }
        ctx.stroke();
    }
});

canvas.addEventListener("mouseup", function() {
    if (drawing) {
        drawing = false;

        ctx.closePath();

        undo_stack.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    }
});

canvas.addEventListener("mouseleave", function() {
    if (drawing) {
        drawing = false;

        ctx.closePath();

        undo_stack.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    }
});