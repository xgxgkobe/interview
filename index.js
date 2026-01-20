function cartesian(arrays) {
    const res = [];
    const dfs = (item, index) => {
        if (item.length === arrays.length) {
            res.push(item.slice(0));
            return;
        }
        for (let i = index; i < arrays.length; i ++) {
            const arr = arrays[i];
            for (let j = 0; j < arr.length; j ++) {
                item.push(arr[j]);
                dfs(item, i + 1);
                item.pop();
            }
        }
    }
    dfs([], 0);
    return res;
}
const spcs = [['大', '小'], ['S', 'M'], ['红', '黑']]; 

console.log(cartesian(spcs));