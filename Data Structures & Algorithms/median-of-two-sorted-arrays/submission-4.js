class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number}
     */
    findMedianSortedArrays(nums1, nums2) {
        if (nums1.length > nums2.length) {
            [nums1, nums2] = [nums2, nums1];
        }
        const m = nums1.length,
            n = nums2.length,
            total = m + n,
            half = Math.floor((total + 1) / 2);

        let l = 0, r = m;
        while(l <= r) {
            let i = l + Math.floor((r - l) / 2); // number of items from nums1
            let j = half - i; // number of items from nums2

            const A_left = i === 0 ? -Infinity: nums1[i - 1];
            const A_right = i === m ? Infinity: nums1[i];
            const B_left = j === 0 ? -Infinity: nums2[j - 1];
            const B_right = j === n ? Infinity: nums2[j];

            if(A_left <= B_right && B_left <= A_right) {
                if(total % 2 === 1) {
                    return Math.max(A_left, B_left);
                }
                return (Math.max(A_left, B_left) + Math.min(A_right, B_right)) / 2;
            } else if(A_left > B_right) {
                r = i - 1; // reduce grabed items from nums1
            } else {
                l = i + 1; // grabbing more items from nums1
            }
        }
    }
}
