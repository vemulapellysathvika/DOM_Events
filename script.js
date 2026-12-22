

let btn = document.getElementById("btn");
btn.addEventListener("click", function() {
    console.log("Hello");
});

let btn2 = document.getElementById("btn2");
btn2.addEventListener("dblclick", function() {
    console.log("Double clicked");
});

let btn3 = document.getElementById("btn3");
btn3.addEventListener("mouseover", function() {
    console.log("Mouse over");
});

let btn4 = document.getElementById("btn4");
btn4.addEventListener("mouseleave", function() {
    console.log("Mouse leave");
});

// Keyboard Events

let key = document.getElementById("key");

key.addEventListener("keydown", function() {
    console.log("Key pressed");
});

key.addEventListener("keyup", function() {
    console.log("Key released");
});

// Input Event

let name = document.getElementById("name");

name.addEventListener("input", function() {
    console.log("Typing...");
});

// Focus Event

name.addEventListener("focus", function() {
    console.log("Input focused");
});

// Blur Event

name.addEventListener("blur", function() {
    console.log("Input lost focus");
});

// Change Event

let course = document.getElementById("course");

course.addEventListener("change", function() {
    console.log("Course changed");
});

// Submit Event

let form = document.getElementById("form");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    console.log("Form submitted");
});

// Reset Event

form.addEventListener("reset", function() {
    console.log("Form reset");
});
