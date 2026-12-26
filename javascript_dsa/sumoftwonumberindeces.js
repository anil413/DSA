function sumoftwonumberindeces(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] === target) {
                return [i, j];
            }
        }
    }
    return [];
}
function sumoftwonumberindeces1(arr, target) {
    const numIndices = new Map();
    for (let i = 0; i < arr.length; i++) {
        const complement = target - arr[i];
        if (numIndices.has(complement)) {
            return [numIndices.get(complement), i];
        }
        numIndices.set(arr[i], i);
    }


    return [];
}

function sumoftwonumberindeces2(arr, target) {
let left = 0;
let right = arr.length - 1;
while(left < right){
    const sum = arr[left] +arr[right];
    if(sum===target){
        return [left, right];
    }
    if(sum < target){
        left++;
    } else {
        right--;
    }
}
return [];

}
console.log(sumoftwonumberindeces([2, 7, 11, 15], 12));
console.log(sumoftwonumberindeces1([2, 7, 11, 15], 12));
console.log(sumoftwonumberindeces2([2, 7, 11, 15], 12));