var spiralOrder = function(matrix) {
    let offset = 1;
    let y = matrix[0].length;
    let x = matrix.length;
    let circle = x > y ? Math.floor(y / 2): Math.floor(x / 2);
    const res = [];
    console.log(circle);
    while (circle) {
        let startX = 0, startY = 0;
        for (; startY < y - offset; startY++) {
            res.push(matrix[startX][startY]);
        }
        for (; startX < x - offset; startX++) {
            res.push(matrix[startX][startY]);
        } 
        for (; startY >= offset; startY--) {
            res.push(matrix[startX][startY]);
        } 
        for (; startX >= offset; startX--) {
            res.push(matrix[startX][startY]);
        } 
        offset ++;
        circle--;
    }
    // if (x % 2 === 1) {
    //     res.push(matrix[Math.floor(x / 2)][Math.floor(y / 2)]);
    // }
    if (x % 2 === 1) {
        offset--;
        console.log(offset, '--' );
        for (let i = offset; i < y; i ++) {
            res.push(matrix[offset][i]);
        }
    }
    return res;
};

// console.log(spiralOrder([[1,2,3],[4,5,6],[7,8,9]]));

var canFinish = function(numCourses, prerequisites) {
    const nums = Array(numCourses).fill(0),
        map = Array(numCourses);
    // 创建依赖图
    for (let i = 0; i < prerequisites.length; i++) {
        const [a, b] = prerequisites[i];
        // 计算入度
        nums[a] ++;
        if (map[b]) {
            map[b].push(a);
        } else {
            map[b] = [a];
        }
    }
    let count = 0, queue = [];
    for (let i = 0; i < nums.length; i++) {
        if(nums[i] === 0) {
            queue.push(i);
        }
    }
    while (queue.length) {
        const i = queue.shift();
        count ++;
        const arr = map[i];
        if (arr) {
            for (const j of arr) {
                nums[j]--
                if (nums[j] === 0) {
                    queue.push(j);
                }
            }
        }
    }
    return count === numCourses;
};

// console.log(canFinish(2, [[5, 5]]));

const arrSort = nums => {
    if (nums.length <= 1) {
        return nums;
    }
    const left = [], right = [],
    mid = Math.floor(nums.length / 2),
    midNum = nums[mid];
    for (let i = 0; i < nums.length; i ++) {
        if (i === mid) {
            continue;
        }
        if (nums[i] < midNum) {
            left.push(nums[i]);
        } else {
            right.push(nums[i]);
        }
    }
    return [...arrSort(left), midNum, ...arrSort(right)];
};

var groupAnagrams = function(strs) {
    const map = {};
    for (let str of strs) {
        const arr = Array.from({length: 26}, () => 0);
        for (let s of str) {
            arr[s.charCodeAt() - 'a'.charCodeAt()] ++;
        }
        if (map[arr]) {
            map[arr].push(str);
        } else {
            map[arr] = [str];
        }
    }
    console.log(map);
    return Object.values(map);
};

// groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
var canPartition = function(nums) {
    const sum = nums.reduce((a, b) => {
        console.log(a, '--', b);
        return a + b;
    }, 0);
    if (sum % 2 !== 0) {
        return false;
    }
    const mid = sum / 2;
    const dp = new Array(mid + 1).fill(0);
    for (let i = 0; i < nums.length; i ++) {
        for (let j = mid; j >= nums[i]; j --) {
            dp[j] = Math.max(dp[j], dp[j - nums[i]] + nums[i]);
        }
    }
    return dp[mid] === mid;
};

console.log(canPartition([1,5,11,5]));
