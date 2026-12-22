class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const frqCounter = new Map();

        for (let num of nums) {
            frqCounter.set(num, (frqCounter.get(num) || 0) + 1);
        }

        const buckets = Array.from({ length: nums.length + 1 }, () => []);

        frqCounter.forEach((freq, num) => {
            buckets[freq].push(num);
        });

        const result = [];
        for (let i = buckets.length - 1; i >= 1; i--) {
            for (const item of buckets[i]) {
                result.push(item);
                if (result.length === k) return result;
            }
        }

        return result;
    }
}
