let From = document.querySelector('meta[name="From"]')
const upTo = parseInt(document.querySelector('meta[name="upTo"]').content)
    , excercises = parseInt(document.querySelector('meta[name="excercises"]').content);
const data = [];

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
                [`<span class="step">${val1} + (−${Math.abs(val2)}) = </span>`,
                `<span class="step">${val1} − ${Math.abs(val2)} = </span>`,
                `<span class="step">${total}</span>`],
            );
        } else if (val1 < 0) {
            val2 = random(1, upTo);
            total = val1 + val2;
            data.push(
                [`<span class="step">(−${Math.abs(val1)}) + ${val2} = </span>`,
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