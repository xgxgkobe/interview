// 滑动窗口
// 输入：nums = [1,3,-1,10,5,3,6,7], k = 3
// 输出：[3,3,5,5,6,7]

var maxSlidingWindow = function(nums, k) {
    class MyQueue {
        constructor() {
            this.queue = [];
        }
        enqueue (val) {
            let end = this.queue[this.queue.length - 1];
            while (end !== undefined && end < val) {
                this.queue.pop();
                end = this.queue[this.queue.length - 1];
            }
            this.queue.push(val);
        }
        dequeue(val) {
            if (val === this.queue[0]) {
                this.queue.shift();
            }
        }
        getMax() {
            return this.queue[0];
        }
    }
    const queue = new MyQueue(), res = [];
    let i = 0, j = 0;
    for (j; j < k; j ++) {
        queue.enqueue(nums[j]);
    }
    res.push(queue.getMax());
    while (j < nums.length) {
        queue.enqueue(nums[j]);
        queue.dequeue(nums[i]);
        res.push(queue.getMax());
        j++;
        i++;
    }
    return res;
}
console.log(maxSlidingWindow([1,3,-1,-3,5,3,6,7], 3));
