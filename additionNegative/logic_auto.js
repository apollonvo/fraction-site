const container = document.getElementById("container")
    , forward = document.getElementById("right")
    , backward = document.getElementById("left");
let From = document.querySelector('meta[name="From"]')
const upTo = parseInt(document.querySelector('meta[name="upTo"]').content)
    , excercises = parseInt(document.querySelector('meta[name="excercises"]').content);
const data = [];
let excercise = 0
  , step = -1;

if (From) {
    From = parseInt(document.querySelector('meta[name="From"]').content);
    for (let i = 0; i < excercises; i++) {
        let val1 = random(From, upTo);
        let val2;
        if (val1 === 0) {
            val1--
        }
        if (val1 > 0) {
            val2 = random(From, -1);
            if (val2 === 0) {val2--}
            total = val1 + val2;
            data.push(
                [`<span class="step">(+${val1}) + (−${Math.abs(val2)}) = </span>`,
                `<span class="step">${val1} − ${Math.abs(val2)} = </span>`,
                `<span class="step">${total}</span>`],
            );
        } else if (val1 < 0) {
            val2 = random(1, upTo);
            total = val1 + val2;
            data.push(
                [`<span class="step">(−${Math.abs(val1)}) + (+${val2}) = </span>`,
                `<span class="step">−${Math.abs(val1)} + ${val2} = </span>`,
                `<span class="step">${total}</span>`],
            );
        };
    };
} else {
    for (let i = 0; i < excercises; i++) {
        let val1 = random(1, upTo);
        let val2 = random(1, upTo);
        total = val1 + val2;
        data.push(
            [`<span class="step">(−${val1}) + (−${val2}) = </span>`,
            `<span class="step">−${val1} − ${val2} = </span>`,
            `<span class="step">−${total}</span>`],
        );
    };
};

function random(from, to) {
    const absoluteRange = Math.abs(from) + Math.abs(to)
    const number = Math.floor((Math.random() * absoluteRange) + from);
    return number;
};

window.addEventListener('keydown', (button) => {
    if (button.code === "ArrowRight") {
        stepForward()
    } else if (button.code === "ArrowLeft") {
        stepBackward()
    } else if (button.code === "Backspace") {
        reset()
    };
});

forward.addEventListener('click', stepForward)
backward.addEventListener('click', stepBackward)

stepForward()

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
        event.preventDefault()
    };
};

function reset() {
    document.getElementById("container").innerHTML = "";
    excercise = 0;
    step = -1;
}