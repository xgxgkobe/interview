function observe (obj, fn) {
    // const cbs = new Set();

    return new Proxy(obj, {
        set(target, key, val) {
            console.log(111,);
            target[key] = val;
            fn(key, val);
        }
    });
}

const a = {name: 21};

const b = observe(a, function (key, val) {
    console.log(`设置属性${key}的值为${val}`);
});

a.name = 66;