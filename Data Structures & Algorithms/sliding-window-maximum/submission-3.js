class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums, k) {
        let n = nums.length,
            q = [],
            head = 0,
            l = 0,
            r = 0,
            output = new Array(n - k + 1);

        while (r < n) {
            while (q.length > head && nums[q.at(-1)] < nums[r]) {
                q.pop();
            }

            q.push(r);

            if (q.length > head && l > q[head]) {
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
