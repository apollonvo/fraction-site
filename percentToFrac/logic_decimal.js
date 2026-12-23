const upTo = parseInt(document.querySelector('meta[name="upTo"]').content)
    , excercises = parseInt(document.querySelector('meta[name="excercises"]').content);
const data = [];

for (let i = 0; i < excercises; i++) {
    let percent = random(1, upTo);
    let decimal = percent / 100;
    data.push(
        [`<span class="step">${percent}% = </span>`,
        `<span class="step">${decimal}</span>`],
    );
};

function random(from, to) {
    const number = Math.floor((Math.random() * to) + from);
    return number;
};

