// AND CONDITION
const LightAnd = document.querySelector(".light-and");
const Button_And_A = document.querySelector(".button-and-a");
const Button_And_B = document.querySelector(".button-and-b");

function updateAndLight() {
    const andA = Button_And_A.classList.contains("active");
    const andB = Button_And_B.classList.contains("active");
    LightAnd.classList.toggle("active", andA && andB);
}
Button_And_A.addEventListener("click", function() {
    Button_And_A.classList.toggle("active");
    updateAndLight();
});

Button_And_B.addEventListener("click", function() {
    Button_And_B.classList.toggle("active");
    updateAndLight();
});

// OR CONDITION
const LightOr = document.querySelector(".light-or");
const Button_Or_A = document.querySelector(".button-or-a");
const Button_Or_B = document.querySelector(".button-or-b");

function updateOrLight() {
    const orA = Button_Or_A.classList.contains("active");
    const orB = Button_Or_B.classList.contains("active");
    LightOr.classList.toggle("active", orA || orB);
}

Button_Or_A.addEventListener("click", function() {
    Button_Or_A.classList.toggle("active");
    updateOrLight();
});

Button_Or_B.addEventListener("click", function() {
    Button_Or_B.classList.toggle("active");
    updateOrLight();
});