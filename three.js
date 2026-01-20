const sum = (a, b, c) => {
    console.log(a + b + c);
}

const cb = curring(sum);
// cb(1)(2)(3)();

function curring(sum) {
    const params = [];
    return function com (...args) {
        if (args.length === 0) {
            return sum(...params);
        } else {
            params.push(...args);
            return com;
        }
    }
}


var twoSum = function(nums, target) {
    const hash = new Map();
    for (let i = 0; i < nums.length; i++) {
        if (hash.has(target - nums[i]) !== false) {
            console.log(hash.has(target - nums[i]));
            return [hash.get(target - nums[i]), i]
        }
        hash.set(nums[i], i);
    }
    return [];
};


// console.log(twoSum([2,7,11,15], 9));

var removeDuplicates = function(nums) {
    const n = nums.length;
    if (n <= 2) {
        return n;
    }
    let slow = 2, fast = 2;
    while (fast < n) {
        if (nums[slow - 2] != nums[fast]) {
            nums[slow] = nums[fast];
            ++slow;
        }
        ++fast;
    }
    console.log(nums);
    return slow;
};

// console.log(removeDuplicates([1,2,3,4,5,6,7]));

const getMax = (weight, values, size) => {
    const len = weight.length;
    const dp = Array.from({length: len}, () => new Array(size).fill(0));
    for (let i = weight[0]; i <= size; i ++) {
        dp[0][i] = values[0];
    }
    console.log(dp);
    for (let i = 1; i < len; i++) {
        for (j = 0; j <= size; j ++) {
            if (j < weight[i]) {
                dp[i][j] = dp[i - 1][j]
            } else {
            dp[i][j] = Math.max(dp[i - 1][j], dp[i - 1][j - weight[i]] + values[i]);
            }
        }
    }
    return dp[len - 1][size];
};

// console.log(getMax([1,2,5], [1,2,5], 4));

var coinChange = function(coins, amount) {
    const len = coins.length;
    const dp = new Array(amount + 1).fill(Infinity);
    dp[0] = 0;
    for (let i = 0; i < len; i++) {
        for (let j = coins[i]; j <= amount; j ++) {
            dp[j] = Math.min(dp[j - coins[i]] + 1, dp[j]);
            console.log(dp[j]);
        }
    }
    console.log(dp);
    return dp[amount] === Infinity ? -1 : dp[amount];
}
// console.log(coinChange([3,5,6], 4));
// [1,2,3,0,0,0], 3, [2, 5, 6], 3)
var merge = function(nums1, m, nums2, n) {
   let l1 = m - 1, l2 = n -1, count = m+n - 1;
   while (count >= 0) {
    if (l1 === -1) {
        nums1[count] = nums2[l2--];
    } else if (l2 === -1) {
        nums1[count] = nums1[l1];
        l1 --;
    } else if (nums1[l1] > nums2[l2]) {
        nums1[count] = nums1[l1];
        l1--;
    } else {
        nums1[count] = nums2[l2];
        l2--;
    }
    count --;
   }
   return nums1;
};
// console.log(merge([1,2,3,0,0,0], 3, [2, 5, 6], 3));

/**
 * @param {string} s
 * @return {string}
 */
var longestPalindrome = function(s) {
    const len = s.length;
    let res = 0;
    let t = '';
    if (len === 1) {
        return s;
    }
    const dp = Array.from({length: s.length}, () => Array.from({length: s.length}).fill(false));
    for (let i = len - 1; i >= 0; i--) {
        for (let j = i; j < len; j ++) {
            console.log(i, '--', j);
            if (s[i] !== s[j]) {
                continue;
            }
            if (j - i <= 1) {
                dp[i][j] = true;
            } else if (dp[i + 1][j - 1]){
                dp[i][j] = true;
            }
            if (dp[i][j]) {
                res = Math.max(res, j - 1);
                t = s.substring(i, j+1);
            }
        }
    }
    return t
};

// console.log(longestPalindrome('cbbd'));
function ListNode(val, next) {
    this.val = (val===undefined ? 0 : val)
    this.next = (next===undefined ? null : next)
}

const a = new ListNode(1, null);
a.next = new ListNode(2, null);
a.next.next = new ListNode(3, null);
a.next.next.next = new ListNode(4, null);
a.next.next.next.next = new ListNode(5, null);

var reverseKGroup = function(head, k) {
    let dummy = new ListNode(0, head);
    // 始终指向要反转链表的上一个节点
    let pre = dummy;
    // 要反转节点的最后一个节点
    let end = dummy;
    // 通过while循环
    while (end.next) {
        for (let i = 0; i < k; i++) {
            end = end.next;
            if (end === null) {
                return dummy.next;
            }
        }
        // 记录一下待反转节点的第一个节点
        let next = end.next;
        // 断开end节点
        end.next = null;
        // 反转节点的第一个节点
        let start = pre.next;
        // 断开pre;
        pre.next = null;
        pre.next = revserse(start);
        // 此时的开头节点就只向了末尾位置
        start.next = next;

        pre = start;
        end = start;
    }
    return dummy.next;
};

function revserse (head) {
    let pre = null;
    while (head) {
        const temp = head.next;
        head.next = pre;
        pre = head;
        head = temp;
    }
    return pre;
}
// reverseKGroup(a, 2)
console.log(reverseKGroup(a, 2));