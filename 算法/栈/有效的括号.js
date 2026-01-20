const str = "(){[]}";
const obj = {
    ')': '(',
    ']': '[',
    '}': '{',
}

function isValid(s) {
    const arr = [];
    for (let i = 0; i < s.length; i++) {
        const val = s[i];
        if (['[', '{', '('].includes(val)) {
            arr.push(val);
        } else if (obj[val]) {
            if (obj[val] === arr[arr.length - 1]) {
                arr.pop();
            } else {
                return false;
            }
        }
    }
    return arr.length === 0;
}
console.log(isValid(str));