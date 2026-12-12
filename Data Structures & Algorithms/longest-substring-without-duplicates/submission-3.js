class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let unique = new Set();
        let l = 0;
        let maxLength = 0;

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
