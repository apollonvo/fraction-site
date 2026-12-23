const container = document.getElementById("container")
    , forward = document.getElementById("right")
    , backward = document.getElementById("left");
let excercise = 0
  , step = 0;

window.addEventListener('keydown', (button) => {
    if (button.code === "ArrowRight") {
        stepForward();
    } else if (button.code === "ArrowLeft") {
        stepBackward();
    } else if (button.code === "Backspace") {
        reset();
    };
});


forward.addEventListener('click', stepForward)
backward.addEventListener('click', stepBackward)

container.insertAdjacentHTML("beforeend", data[excercise][step]);

function stepForward() {
    if (step < (data[excercise].length - 1)) {
        step++;
        container.insertAdjacentHTML("beforeend", data[excercise][step]);
    } else if (excercise < (data.length - 1)) {
        excercise++;
        step = 0;
        container.innerHTML = data[excercise][0];
    } else {
        excercise++;
        step = -1;
        container.innerHTML = "<span>Молодець!</span>";
    };
};

function stepBackward() {
    if (document.getElementById("container").lastElementChild) {
        if (step > 0) {
            step--;
            container.lastElementChild.remove();
        } else if (excercise > 0) {
            excercise--;
            step = (data[excercise].length - 1);
            container.innerHTML = data[excercise].join("");
        };
    };
};

function reset() {
    document.getElementById("container").innerHTML = "";
    excercise = 0;
    step = -1;
};