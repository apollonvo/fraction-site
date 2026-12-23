const upTo = parseInt(document.querySelector('meta[name="upTo"]').content)
    , excercises = parseInt(document.querySelector('meta[name="excercises"]').content);
const data = [];

for (let i = 0; i < excercises; i++) {
    const percent = random(1, upTo)
        , denominator = 100;
    const stepData = [];
    stepData.push(
        `<span class="step">${percent}% = </span>`,
    );
    let a = percent
      , b = denominator;
    let devisor = b;
    let remainder = a % b;
    while (remainder !== 0) {
        a = b;
        b = remainder;
        devisor = b
        remainder = a % b;
    };
    if (devisor !== 1) {
        stepData.push(
        `<span class="step">
          <span class="frac">
            <span class="top">${percent}</span>
            <span class="bottom">${denominator}</span>
          </span> = 
        </span>`,
        `<span class="step">
          <span class="frac">
            <span class="top">${percent / devisor}</span>
            <span class="bottom">${denominator / devisor}</span>
          </span>
        </span>`,
        );
    } else {
        stepData.push(
        `<span class="step">
          <span class="frac">
            <span class="top">${percent}</span>
            <span class="bottom">${denominator}</span>
          </span>
        </span>`,
        );
    };
    data.push(
        stepData
    );
};

function random(from, to) {
    const absoluteRange = Math.abs(from) + Math.abs(to)
    const number = Math.floor((Math.random() * absoluteRange) + from);
    return number;
};

