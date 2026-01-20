// 示例 1:输入: nums =[1,2,3,4]输出:[24,12,8,6]
function mul (nums) {
    const n = nums.length, res = [];
    let left = 1;
    for (let i = 0; i < n; i++) {
        res.push(left);
        left = left * nums[i];
    }
    let right = 1;
    for (let i = n - 1; i >= 0; i--) {
        res[i] = right * res[i];
        right *= nums[i];
    }
    console.log(res);
}

console.log(mul([2, 3, 4, 5]));