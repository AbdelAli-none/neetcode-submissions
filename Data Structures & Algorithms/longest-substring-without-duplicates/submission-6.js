class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let l = 0,
            maxLength = 0,
            unique = new Set();

        for (let r = 0; r < s.length; r++) {
            let char = s[r];
            while (unique.has(char)) {
                unique.delete(s[l]);
                l++;
            }
            unique.add(char);
            maxLength = Math.max(maxLength, r - l + 1);
        }
        return maxLength;
    }
}
