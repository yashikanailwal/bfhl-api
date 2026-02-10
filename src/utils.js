function fibonacci(n) {
    const arr = [];

    for (let i = 0; i < n; i++) {
        if (i === 0) arr.push(0);
        else if (i === 1) arr.push(1);
        else arr.push(arr[i - 1] + arr[i - 2]);
    }

    return arr;
}

function isPrime(num) {
    if (typeof num !== "number" || num <= 1) return false;

    for (let i = 2; i * i <= num; i++) {
        if (num % i === 0) return false;
    }

    return true;
}

function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function lcm(a, b) {
    return (a * b) / gcd(a, b);
}

function findHCF(arr) {
    let result = arr[0];

    for (let i = 1; i < arr.length; i++) {
        result = gcd(result, arr[i]);
    }

    return result;
}

function findLCM(arr) {
    let result = arr[0];

    for (let i = 1; i < arr.length; i++) {
        result = lcm(result, arr[i]);
    }

    return result;
}

function validArray(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return false;

    const MAX_SIZE = 10000;
    if (arr.length > MAX_SIZE) return false;

    for (let item of arr) {
        if (
            typeof item !== "number" ||
            !Number.isInteger(item) ||
            !Number.isFinite(item) ||
            item <= 0
        ) {
            return false;
        }
    }

    return true;
}

module.exports = {
    fibonacci,
    isPrime,
    findHCF,
    findLCM,
    validArray,
};
