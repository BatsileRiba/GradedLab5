// Student Number: 221144029

window.onload = function() {

    let blendBtn = document.getElementById("blend-btn");
    blendBtn.onclick = doBlend;

    let applyBtn = document.getElementById("apply-btn");
    applyBtn.onclick = applyStyle;

    let spacingSlider = document.getElementById("spacing-slider");
    spacingSlider.oninput = applyStyle;

    let sizeSlider = document.getElementById("size-slider");
    sizeSlider.oninput = applyStyle;

}

function doBlend() {

    let surname = document.getElementById("surname").value;

    if (surname == "") {
        alert("please type a surname first!!");
        return;
    }

    let fontChoice = document.getElementById("font").value;

    let position = "seq"; 
    if (document.getElementById("random").checked == true) {
        position = "rand";
    }
    if (document.getElementById("reverse").checked == true) {
        position = "rev";
    }

    let outputBox = document.getElementById("output");
    outputBox.innerHTML = "";

    let letters = surname;
    if (position == "rev") {
        let flipped = surname.split("");
        flipped.reverse();
        letters = flipped.join("");
    }

    let i = 0;
    while (i < letters.length) {

        let span = document.createElement("span");
        span.textContent = letters[i];
        span.style.position = "absolute";
        span.style.fontFamily = fontChoice;

        if (position == "seq" || position == "rev") {
            let spot = (i + 1) * 15; 
            span.style.left = spot + "px";
            span.style.top = spot + "px";
        }

        if (position == "rand") {
            let randomX = Math.floor(Math.random() * 300); 
            let randomY = Math.floor(Math.random() * 100); 
            span.style.left = randomX + "px";
            span.style.top = randomY + "px";
        }

        outputBox.appendChild(span);

        i = i + 1;
    }

    applyStyle();

}

function applyStyle() {

    let colorChoice = document.getElementById("color-pick").value;
    let fontSize = document.getElementById("font-size").value;
    let spacing = document.getElementById("spacing-slider").value;
    let letterSize = document.getElementById("size-slider").value;

    let outputBox = document.getElementById("output");
    let allSpans = outputBox.getElementsByTagName("span");

    let i = 0;
    while (i < allSpans.length) {
        allSpans[i].style.color = colorChoice;
        allSpans[i].style.fontSize = fontSize + "px";
        allSpans[i].style.letterSpacing = spacing + "px";
        allSpans[i].style.fontSize = letterSize + "px"; 
        i = i + 1;
    }

}