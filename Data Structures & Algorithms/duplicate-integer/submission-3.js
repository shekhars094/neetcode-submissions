class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let uniqueNums = new Set();

        for (const num of nums) {
            if (uniqueNums.has(num)) {
                return true;
            }
            uniqueNums.add(num);
        }

        return false;
    }
}
