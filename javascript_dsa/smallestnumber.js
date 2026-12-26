function smallestNumber(numbers) {
    let smallestNumber = numbers[0];
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] < smallestNumber) {
            smallestNumber = numbers[i];
        }
    }
    return smallestNumber;
}

console.log(smallestNumber([3, 1, 4, 1, 5, 9])); // Output: 1