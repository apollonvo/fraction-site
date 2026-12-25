const upTo = parseInt(document.querySelector('meta[name="upTo"]').content)
    , multUpTo = parseInt(document.querySelector('meta[name="multUpTo"]').content)
    , excercises = parseInt(document.querySelector('meta[name="excercises"]').content);
const data = [];

for (let i = 0; i < excercises; i++) {
    let denominator1 = random(2, upTo)
      , numerator1 = random(1, denominator1 - 2);
    denominator1 = denominator1 / gcd(denominator1, numerator1);
    numerator1 = numerator1 / gcd(denominator1, numerator1);

    let denominator2 = random(2, upTo)
      , numerator2 = random(1, denominator2 - 2);
    denominator2 = denominator2 / gcd(denominator2, numerator2)
    numerator2 = numerator2 / gcd(denominator2, numerator2);

    const denominatorsGCD = gcd(denominator1, denominator2);
    const multiplier2 = denominator1 / denominatorsGCD
        , multiplier1 = denominator2 / denominatorsGCD

    const denominator1multiplied = denominator1 * multiplier1
        , numerator1multipied = numerator1 * multiplier1
        , denominator2multiplied = denominator2 * multiplier2
        , numerator2multipied = numerator2 * multiplier2;
        

    const stepData = [];
    stepData.push(
      `<span class="step">
        (− <span class="frac">
          <span class="top">${numerator1}</span>
          <span class="bottom">${denominator1}</span>
        </span>)
          + 
        (− <span class="frac">
          <span class="top">${numerator2}</span>
          <span class="bottom">${denominator2}</span>
        </span>) =
      </span>`,

      `<span class="step">−
        <span class="frac">
          <span class="top">${numerator1}</span>
          <span class="bottom">${denominator1}</span>
        </span>
          − 
        <span class="frac">
          <span class="top">${numerator2}</span>
          <span class="bottom">${denominator2}</span>
        </span> =
      </span>`,
    );

    if (multiplier1 === 1 && multiplier2 === 1) {} else {
      if (multiplier1 === 1) {
        stepData.push(
        `<span class="step">−
          <span class="frac">
            <span class="top">${numerator1}</span>
            <span class="bottom">${denominator1}</span>
          </span>
            − 
          <span class="frac">
            <span class="top">${numerator2} × ${multiplier2}</span>
            <span class="bottom">${denominator2} × ${multiplier2}</span>
          </span> =
        </span>`,
        );
      } else if (multiplier2 === 1) {
        stepData.push(
        `<span class="step">−
          <span class="frac">
            <span class="top">${numerator1} × ${multiplier1}</span>
            <span class="bottom">${denominator1} × ${multiplier1}</span>
          </span>
            − 
          <span class="frac">
            <span class="top">${numerator2}</span>
            <span class="bottom">${denominator2}</span>
          </span> =
        </span>`,
        );
      } else {
        stepData.push(
        `<span class="step">−
          <span class="frac">
            <span class="top">${numerator1} × ${multiplier1}</span>
            <span class="bottom">${denominator1} × ${multiplier1}</span>
          </span>
            − 
          <span class="frac">
            <span class="top">${numerator2} × ${multiplier2}</span>
            <span class="bottom">${denominator2} × ${multiplier2}</span>
          </span> =
        </span>`,
        );
      };

      stepData.push(
        `<span class="step">−
          <span class="frac">
            <span class="top">${numerator1multipied}</span>
            <span class="bottom">${denominator1multiplied}</span>
          </span>
            − 
          <span class="frac">
            <span class="top">${numerator2multipied}</span>
            <span class="bottom">${denominator2multiplied}</span>
          </span> =
        </span>`,
      );
    };

    const resultNumerator = - numerator1multipied - numerator2multipied;
    const finalDevisor = gcd(resultNumerator, denominator2multiplied);
    const finalNumerator = Math.abs(resultNumerator / finalDevisor)
        , finalDenominator = Math.abs(denominator1multiplied / finalDevisor);
    if (resultNumerator === 0) {
      stepData.push(
          `<span class="step">0</span>`,
      );
    } else if (finalNumerator > finalDenominator) {
      if (finalDevisor === 1 || finalDevisor === -1) {
        stepData.push(
          `<span class="step">−
            <span class="frac">
              <span class="top">${finalNumerator}</span>
              <span class="bottom">${finalDenominator}</span>
            </span> =
          </span>`,
          `<span class="step">
            −${Math.floor(finalNumerator / finalDenominator)}<span class="frac">
              <span class="top">${finalNumerator % finalDenominator}</span>
              <span class="bottom">${finalDenominator}</span>
            </span>
          </span>`,
        );
      } else {
        stepData.push(
          `<span class="step">−
            <span class="frac">
              <span class="top">${resultNumerator}</span>
              <span class="bottom">${denominator2multiplied}</span>
            </span> =
          </span>`,
          `<span class="step">−
            <span class="frac">
              <span class="top">${finalNumerator}</span>
              <span class="bottom">${finalDenominator}</span>
            </span> =
          </span>`,
          `<span class="step">
            −${Math.floor(finalNumerator / finalDenominator)}<span class="frac">
              <span class="top">${finalNumerator % finalDenominator}</span>
              <span class="bottom">${finalDenominator}</span>
            </span>
          </span>`,
        );
      };
    } else if (finalNumerator < finalDenominator) {
      if (finalDevisor === 1 || finalDevisor === -1) {
        stepData.push(
          `<span class="step">−
            <span class="frac">
              <span class="top">${Math.abs(resultNumerator)}</span>
              <span class="bottom">${denominator2multiplied}</span>
            </span>
          </span>`,
        );
      } else {
        stepData.push(
          `<span class="step">−
            <span class="frac">
              <span class="top">${Math.abs(resultNumerator)}</span>
              <span class="bottom">${denominator2multiplied}</span>
            </span> =
          </span>`,
          `<span class="step">−
            <span class="frac">
              <span class="top">${Math.abs(resultNumerator / finalDevisor)}</span>
              <span class="bottom">${Math.abs(denominator2multiplied / finalDevisor)}</span>
            </span>
          </span>`,
        );
      };
    } else if (finalNumerator === finalDenominator) {
      stepData.push(
        `<span class="step">−
          <span class="frac">
            <span class="top">${Math.abs(resultNumerator)}</span>
            <span class="bottom">${denominator2multiplied}</span>
          </span> =
        </span>`,
        `<span class="step">−1</span>`,
      );
    };
  data.push(stepData)
};

function random(from, to) {
    const number = Math.floor((Math.random() * to) + from);
    return number;
};

function gcd(a, b) {
  let devisor = b
    , remainder = a % b;
  while (remainder !== 0) {
      a = b;
      b = remainder;
      devisor = b;
      remainder = a % b;
  };

  return devisor
};