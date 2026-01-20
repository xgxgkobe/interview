var sortedSquares = function(nums) {
    let left = 0, right = nums.length - 1;
    const res = [];
    while (left <= right) {
        if(nums[left] * nums[left] > nums[right] * nums[right]) {
            console.log(nums[left] * nums[left]);
            res.unshift(nums[left] * nums[left]);
            left ++;
        } else {
            res.unshift(nums[right] * nums[right])
        }
    }
    return res;
};

sortedSquares([-4,-1,0,3,10]);