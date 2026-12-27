class Solution {
    /**
     * @param {number} n
     * @return {number[]}
     */
    countBits(n) {
        const res = Array.from(n);

        for (let i = 0; i < n + 1; i++) {
            let count = 0;
            let num = i;

            while (num !== 0) {
                count += num & 1;
                num >>>= 1;
            }

            res[i] = count;
        }

        return res;
    }
}
