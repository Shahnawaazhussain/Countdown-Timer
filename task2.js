function getUnique(arr1, arr2) {
    return [...new Set([...arr1, ...arr2])];
}

let a = [11, 22, 33, 44];
let b = [33, 44, 55, 66];

let result = getUnique(a, b);
console.log(result);