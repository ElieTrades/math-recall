function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


// Multiplication

function multiplicationQuestion() {

    const a = random(2, 12);
    const b = random(2, 12);

    return {
        text: `${a} × ${b} = ?`,
        answer: String(a * b)
    };

}


// Division

function divisionQuestion() {

    const divisor = random(2, 12);

    const quotient = random(2, 12);

    const dividend = divisor * quotient;

    return {

        text: `${dividend} ÷ ${divisor} = ?`,

        answer: String(quotient)

    };

}


// Fraction ↔ Decimal

function fractionDecimalQuestion() {

    const pairs = [

        ["1/2", "0.5"],
        ["1/4", "0.25"],
        ["3/4", "0.75"],
        ["1/5", "0.2"],
        ["1/8", "0.125"],
        ["3/5", "0.6"],
        ["7/10", "0.7"]

    ];

    const pair = pairs[random(0, pairs.length - 1)];

    if (Math.random() < 0.5) {

        return {

            text: `${pair[0]} = ?`,

            answer: pair[1]

        };

    }

    return {

        text: `${pair[1]} = ?`,

        answer: pair[0]

    };

}


// Fraction ↔ Percentage

function fractionPercentQuestion() {

    const pairs = [

        ["1/2", "50%"],
        ["1/4", "25%"],
        ["3/4", "75%"],
        ["1/5", "20%"],
        ["1/8", "12.5%"],
        ["3/5", "60%"],
        ["7/10", "70%"]

    ];

    const pair = pairs[random(0, pairs.length - 1)];

    if (Math.random() < 0.5) {

        return {

            text: `${pair[0]} = ?`,

            answer: pair[1]

        };

    }

    return {

        text: `${pair[1]} = ?`,

        answer: pair[0]

    };

}


// Decimal ↔ Percentage

function decimalPercentQuestion() {

    const pairs = [

        ["0.5", "50%"],
        ["0.25", "25%"],
        ["0.75", "75%"],
        ["0.2", "20%"],
        ["0.125", "12.5%"],
        ["0.6", "60%"],
        ["0.7", "70%"]

    ];

    const pair = pairs[random(0, pairs.length - 1)];

    if (Math.random() < 0.5) {

        return {

            text: `${pair[0]} = ?`,

            answer: pair[1]

        };

    }

    return {

        text: `${pair[1]} = ?`,

        answer: pair[0]

    };

}