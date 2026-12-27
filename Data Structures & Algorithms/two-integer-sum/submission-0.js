class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */

    twoSum(nums, target) {
        let numberIndex = {};

        for (let i = 0; i < nums.length; i++){
            numberIndex[nums[i]] = i;
        }

        for (let i = 0; i < nums.length; i++){
            let difference =  target - nums[i];
            if (numberIndex[difference] && numberIndex[difference] !== i) {
                return [i, numberIndex[difference]]
            } else {
                continue;
            }
        }
    }
}








