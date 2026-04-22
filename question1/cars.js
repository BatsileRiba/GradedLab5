// Student Number: 221144029

let makes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota", "Range Rover", "Lamborghini"];

let cars = [
    {
        name: "Tiguan",
        type: "SUV",
        make: "VW",
        images: ["../assets/tiguan.jpg"] 
    },
    {
        name: "Mustang",
        type: "Sedan",
        make: "Ford",
        images: ["../assets/mustang.jpg"] 
    },
    {
        name: "M5",
        type: "Sedan",
        make: "BMW",
        images: ["../assets/bmw.jpg"]
    },
    {
        name: "Land Cruiser",
        type: "SUV",
        make: "Toyota",
        images: ["../assets/LandCruiser.jpg"]
    },
    {
        name: "S350d",
        type: "Sedan",
        make: "Benz",
        images: ["../assets/benz.jpg"]},

    {
        name: "RSQ8",
        type: "SUV",
        make: "Audi",
        images: ["../assets/audi.jpg"]
    },
    {
        name: "Evoque",
        type: "SUV",
        make: "Range Rover",
        images: ["../assets/RangeRover.jpg"]
    },
    {
        name: "Urus",
        type: "SUV",
        make: "Lamborghini",
        images: ["../assets/tiguan.jpg"]
    }
];

let currentCar = null;
let correctCount = 0;
let totalCount = 0;

function populateMakeList() {

    let selectEl = document.getElementById("make-list");

    let i = 0;
    while (i < makes.length) {
        let option = document.createElement("option");
        option.value = makes[i];
        option.text = makes[i];
        selectEl.appendChild(option);
        i = i + 1; 
    }
}

function getRandomCar() {
    let randomIndex = Math.floor(Math.random() * cars.length);
    let car = cars[randomIndex]; 
    return car;
}

function displayCar(car) {

    let nameEl = document.getElementById("car-name");
    let typeEl = document.getElementById("car-type");
    let imgEl = document.getElementById("car-img");

    nameEl.textContent = car.name;
    typeEl.textContent = car.type;

    if (car.images.length == 1) {
        imgEl.src = car.images[0]; 
    } else {
        imgEl.src = car.images[0]; 
    }

    imgEl.classList.remove("hidden");
}

function enableGuessBtn() {
    let btn = document.getElementById("guess-btn");
    btn.classList.remove("disabled");
    btn.disabled = false; 
}

function disableGuessBtn() {
    let btn = document.getElementById("guess-btn");
    btn.classList.add("disabled");
    btn.disabled = true;
}

function updateScore() {
    document.getElementById("correct").textContent = correctCount;
    document.getElementById("total").textContent = totalCount;
}

function handleGuess() {

    disableGuessBtn();

    let selectedMake = document.getElementById("make-list").value;

    if (selectedMake == currentCar.make) {
        correctCount = correctCount + 1; 
    }

    totalCount = totalCount + 1;

    updateScore(); 

    currentCar = getRandomCar();
    displayCar(currentCar);

    enableGuessBtn();
}

window.onload = function() {

    populateMakeList(); 

    currentCar = getRandomCar();
    displayCar(currentCar);

    enableGuessBtn(); 

    let guessBtn = document.getElementById("guess-btn");
    guessBtn.onclick = handleGuess;

};