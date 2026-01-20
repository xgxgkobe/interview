let val = 'accabc'

function delDuplicateItem (str) {
    const arr = [];
    for (let i = 0; i < val.length; i++) {
        const item = str[i];
        if (item !== arr[arr.length - 1]) {
            arr.push(item);
        } else {
            arr.pop();
        }
    }
    return arr.join('');
}

console.log(delDuplicateItem(val));