class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const seen = new Map();

        for (let i = 0; i < nums.length; i++) {
            const needed = target - nums[i];
            if (seen.has(needed)) return [i, seen.get(needed)];

            seen.set(nums[i], i);
        }

        return [];
    }
}
