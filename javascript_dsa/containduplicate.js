function containduplicate(arr) {
    for(let i=0;i<arr.length;i++){
        for(let j=i+1;j<arr.length;j++){
            if(arr[i]===arr[j]){
                return true;
            }
        }
    }
    return false;
}
function containduplicate1(arr) {
    let left = 0;
    let right =arr.length-1;
    while(left < right){
        if(arr[left]===arr[right]){return true;}
        left++;
        right--;

    }
    return false;
}
function containduplicate2(arr) {
    const numSet =new Set();
    for(let i= 0;i<arr.length;i++){
        if(numSet.has(arr[i])){
            return true;
        }
        numSet.add(arr[i]);
    }
    return false;
}

console.log(containduplicate([1,3,6,7,9,10,1]));
console.log(containduplicate1([1,3,6,7,9,10,1]));
console.log(containduplicate2([1,3,6,7,9,10,1]));