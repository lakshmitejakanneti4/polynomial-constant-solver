const fs = require('fs');

const input = JSON.parse(fs.readFileSync('input2.json'));

const { n, k } = input.keys;

let points = [];
for (let key in input) {
    if (key === "keys") continue;
    let x = BigInt(key);
    let { base, value } = input[key];
    let y = parseBigIntFromBase(value, parseInt(base));
    points.push([x, y]);
    if (points.length === k) break;
}
function parseBigIntFromBase(value, base) {
    let result = BigInt(0);
    let b = BigInt(base);
    for (let i = 0; i < value.length; i++) {
        let digit = parseInt(value[i], 36);
        result = result * b + BigInt(digit);
    }
    return result;
}


function lagrangeConstantTerm(points) {
    let result = BigInt(0);

    for (let i = 0; i < points.length; i++) {
        let xi = points[i][0];
        let yi = points[i][1];

        let numerator = BigInt(1);
        let denominator = BigInt(1);

        for (let j = 0; j < points.length; j++) {
            if (i === j) continue;
            let xj = points[j][0];
            numerator *= -xj;
            denominator *= (xi - xj);
        }

        let term = yi * numerator / denominator;
        result += term;
    }

    return result;
}

let constant = lagrangeConstantTerm(points);
console.log("Constant term (C) =", constant.toString());
//79836264049851