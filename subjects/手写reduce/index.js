// arr.reduce((total, cur) => {
//     return total + cur;
// }, 0)

let arr = [1,2,3,4,5,6];


Array.prototype.myReduce = function (callback, initialValue) {
    let result = initialValue;
    for (let i = 0; i < this.length; i++) {
        const val = this[i];
        result = callback(result, val);
    }
    return result;
}

console.log(arr.myReduce((total, cur) => {
    return total + cur;
}, 0));