class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let l = 0, r = nums.length - 1;
        while(l <= r) {
            let mid = l + Math.floor((r - l) / 2);
            if(nums[mid] === target) {
                return mid;
            }

            if(nums[l] <= nums[mid]) { // left side sorted
                if(nums[l] <= target && target < nums[mid]) { // nums[l] <= target < nums[mid]
                    r = mid - 1; // bring r to left
                } else {
                    l = mid + 1; // move l to right
                }
            } else { // right side sorted
                if(nums[mid] < target && target <= nums[r]) { // nums[mid] < target <= nums[r]
                    l = mid + 1; // move l to right
                } else {
                    r = mid - 1; // bring r to left
                }
            }
        }
        return -1;
    }
}
