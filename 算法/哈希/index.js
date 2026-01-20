/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
var combinationSum = function(candidates, target) {
    const result = [];
    
    function backtrack(start, currentCombination, currentSum) {
        if (currentSum === target) {
            result.push([...currentCombination]);
            return;
        }
        
        if (currentSum > target) {
            return;
        }
        
        for (let i = start; i < candidates.length; i++) {
            // 选择当前数字
            currentCombination.push(candidates[i]);
            // 注意：这里传入 i 而不是 i+1，因为可以重复选取
            backtrack(i, currentCombination, currentSum + candidates[i]);
            // 撤销选择
            currentCombination.pop();
        }
    }
    
    backtrack(0, [], 0);
    return result;
};

console.log(combinationSum([2,3,6,7], 7));