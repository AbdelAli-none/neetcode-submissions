class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let l = 0,
            max = 0,
            unique = new Set(),
            n = s.length;

        for (let r = 0; r < n; r++) {
            let char = s[r];
            while (unique.has(char)) {
                unique.delete(s[l]);
                l++;
            }
            unique.add(char);
            max = Math.max(max, r - l + 1);
        }
        return max;
    }
}
