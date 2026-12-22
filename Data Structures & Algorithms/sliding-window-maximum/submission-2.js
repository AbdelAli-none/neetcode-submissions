class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums, k) {
        const n = nums.length;
        const output = new Array(n - k + 1);
        const q = [];
        let head = 0;
        let l = 0,
            r = 0;

        while (r < n) {
            while (q.length > head && nums[q.at(-1)] < nums[r]) {
                q.pop();
            }
            q.push(r);

            if (head < q.length && l > q[head]) {
                head++;
            }

            if (r + 1 >= k) {
                output[l] = nums[q[head]];
                l++;
            }
            r++;
        }

        return output;
    }
}
