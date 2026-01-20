function singleMode (func) {
    let instance;
    return new Proxy(func, {
        construct(target, args) {
            if(!instance) instance = Reflect.construct(func, args);
            return instance;
        }
    }); 
}

function Persion (name) {
    this.name = name;
}

const SingPerson = singleMode(Persion);

const p = new SingPerson(21);

const pp = new SingPerson(66)

console.log(pp);