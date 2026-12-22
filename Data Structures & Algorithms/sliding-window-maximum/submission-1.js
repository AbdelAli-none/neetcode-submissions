class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums, k) {
        if (nums.length === 0 || k <= 0) return [];

        let res = [];
        let deque = [];
        let head = 0;

        for (let r = 0; r < nums.length; r++) {
            while (head < deque.length && deque[head] <= r - k) {
                head++;
            }

            while (head < deque.length && nums[deque[deque.length - 1]] <= nums[r]) {
                deque.pop();
            }

            deque.push(r);

            if (r >= k - 1) {
                res.push(nums[deque[head]]);
            }
        }
        return res;
    }
}
