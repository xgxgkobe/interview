
Array.prototype.myFlat = function(deepNumber) {
    let res = this;
    let i = 1;

    while(i <= deepNumber) {
        let arr = [];
        if (!res.find(item => Array.isArray(item)))  {
            return res;
        }
        for (let j = 0; j < res.length; j++) {
            if (Array.isArray(res[j])) {
                arr = arr.concat(res[j]);
            } else {
                arr.push(res[j]);
            }
        }
        res = arr;
        i++;
    }
    return res;
}
const arr = [[1,2], [3, [4, [5]]]];
console.log(arr.myFlat(Infinity));