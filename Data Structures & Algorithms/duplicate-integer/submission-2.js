class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let numsset = new Set();

        for (let num of nums) {
            if (numsset.has(num)) {
                return true
            }

            numsset.add(num)
        }

        return false
    }
}
