const reg = new RegExp(/\$\{([^}]+)\}/g);

function parse(str) {
    return str.replace(reg, (match, key) => {
        console.log(key);
        return obj[key];
    });
}

let obj = {name: '小名', age: '21'};

console.log(parse('${name} is ${age}'));