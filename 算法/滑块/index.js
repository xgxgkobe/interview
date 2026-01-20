function findAnagrams(s, p) {
    const result = [];
    if (s.length < p.length) return result;

    // 定义两个数组，用于记录字符出现的次数
    const pCount = new Array(26).fill(0);
    const sCount = new Array(26).fill(0);

    // 初始化 pCount 数组，记录 p 中每个字符的出现次数
    for (let i = 0; i < p.length; i++) {
        pCount[p.charCodeAt(i) - 'a'.charCodeAt(0)]++;
        sCount[s.charCodeAt(i) - 'a'.charCodeAt(0)]++;
    }
    // console.log(pCount);
    // 如果初始窗口匹配，记录起始索引
    if (pCount.toString() === sCount.toString()) {
        result.push(0);
    }

    // 滑动窗口遍历字符串 s
    for (let i = p.length; i < s.length; i++) {
        // 移除窗口左侧的字符
        sCount[s.charCodeAt(i - p.length) - 'a'.charCodeAt(0)]--;
        // 添加窗口右侧的字符
        sCount[s.charCodeAt(i) - 'a'.charCodeAt(0)]++;

        // 比较当前窗口的字符计数是否与 p 的字符计数匹配
        if (pCount.toString() === sCount.toString()) {
            console.log(pCount);
            console.log(sCount);
            result.push(i - p.length + 1);
        }
    }
    return result;
}

// console.log(findAnagrams("cbababacd", "abc"));
console.log([1,1].toString());
