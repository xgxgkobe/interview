let str = '.../.../a/../b/c/../d/./';

function optimizePath (str) {
    const arrPath = [];
    let path = '';
    const arr = str.split('/');
    arr.forEach((item) => {
        if (item && item == '..') {
            arrPath.pop();
        } else if (item && item !== '.') {
            arrPath.push(item);
        }
    })
    arrPath.length ? path = '/' + arrPath.join('/') : path = '/';
    return path;
}

console.log(optimizePath(str));