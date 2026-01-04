const inputSection = document.getElementById('inputSection');
const shapeSelect = document.getElementById('shapeSelect');
const resultDisplay = document.getElementById('result');

// Initialize fields on load
window.onload = updateFields;

function updateFields() {
    const shape = shapeSelect.value;
    let html = "";

    if (shape === "rectangle" || shape === "parallelogram") {
        html = `<input type="number" id="val1" placeholder="Base">
                <input type="number" id="val2" placeholder="Height">`;
    } else if (shape === "square") {
        html = `<input type="number" id="val1" placeholder="Side Length">`;
    } else if (shape === "triangle") {
        html = `<input type="number" id="val1" placeholder="Base">
                <input type="number" id="val2" placeholder="Height">`;
    } else if (shape === "circle") {
        html = `<input type="number" id="val1" placeholder="Radius">`;
    } else if (shape === "rhombus") {
        html = `<input type="number" id="val1" placeholder="Diagonal 1">
                <input type="number" id="val2" placeholder="Diagonal 2">`;
    } else if (shape === "trapezium") {
        html = `<input type="number" id="val1" placeholder="Base a">
                <input type="number" id="val2" placeholder="Base b">
                <input type="number" id="val3" placeholder="Height">`;
    }

    inputSection.innerHTML = html;
    resultDisplay.innerText = "Result: --";
}

function calculateArea() {
    const shape = shapeSelect.value;
    const v1 = parseFloat(document.getElementById('val1')?.value);
    const v2 = parseFloat(document.getElementById('val2')?.value);
    const v3 = parseFloat(document.getElementById('val3')?.value);
    let area = 0;

    if (isNaN(v1)) {
        alert("Please enter valid numbers");
        return;
    }

    switch (shape) {
        case "rectangle":
        case "parallelogram":
            area = v1 * v2;
            break;
        case "square":
            area = v1 * v1;
            break;
        case "triangle":
            area = 0.5 * v1 * v2;
            break;
        case "circle":
            area = Math.PI * Math.pow(v1, 2);
            break;
        case "rhombus":
            area = 0.5 * v1 * v2;
            break;
        case "trapezium":
            area = 0.5 * (v1 + v2) * v3;
            break;
    }

    resultDisplay.innerText = `Result: ${area.toFixed(2)} units²`;
}
