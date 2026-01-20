// call和aplly核心原理其实都是运用谁调用this就指向谁的原理
Function.prototype.myCall = function(context, ...args) {
    context.fn = this;
    const res = context.fn(...args);
    delete context.fn;
    return res;
}

const helloWord = function (name) {
    return `${name}你好，我叫${this.otherName}`
};

const obj = {otherName: '伊娃'};

console.log(helloWord.call(obj, '小明'));
console.log(helloWord.myCall(obj, '小包'));

