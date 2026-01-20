// instanceof原理，是判断构造函数的原型是否在实例的原型链上

const myInstanceof = (left, right) => {
    // let proto = Object.getPrototypeOf(left)也可以获取__proto__
    let proto = left.__proto__;
    while (true) {
        if (proto === null) return false;
        if (proto === right.prototype) {
            return true 
        } else {
            proto = proto.__proto__;
        }
    }
};

let A = function (name) {
    this.name = name;
}
A.prototype.age =21;
const a = new A('a');

console.log(myInstanceof(a, A));