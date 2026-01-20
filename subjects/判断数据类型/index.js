function onJudgeType (val) {
    const str = Object.prototype.toString.call(val);
    console.log(str);
    return str.slice(8, -1);
}


// console.log(onJudgeType());

let a = [];
Array[Symbol.hasInstance] = function (x) {
    console.log(x);
}
console.log(a instanceof Array);