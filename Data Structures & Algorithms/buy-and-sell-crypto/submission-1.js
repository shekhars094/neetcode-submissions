class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        if (!Array.isArray(prices) || prices.length < 2) {
            return 0;
        }

        let current = 0;
        let best = 0;

        for (let i = 1; i < prices.length; i++) {
            const element = prices[i];

            const delta = prices[i] - prices[i - 1];

            current = Math.max(0, current + delta);

            if (current > best) {
                best = current;
            }
        }

        return best;
    }
}
