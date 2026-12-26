function bigestNumber(arr) {
    let max = arr[0];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}
console.log(bigestNumber([3,4,5,6,7,9,13,4,5,6])); // Output: 13