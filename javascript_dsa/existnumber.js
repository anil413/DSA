function existNumber(arr, num){
    for(let i=0;i<arr.length;i++){
        if(arr[i]===num){
            return true;
        }
    }
    return false;

}

console.log(existNumber([1,2,5,8,56,5],6));
console.log(existNumber([1,2,5,8,56,5],5));