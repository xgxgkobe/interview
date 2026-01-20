const myNew = (Obj, ...args) => {
    const obj = Object.create(Obj.prototype);
    // Obj.apply(obj, ...args);
    const instance = Obj.call(obj, ...args);
    return  typeof instance === 'Object' ? instance : obj;
}

const A = function (name) {
    this.name = name
}
console.log(myNew(A, 'wentong'));