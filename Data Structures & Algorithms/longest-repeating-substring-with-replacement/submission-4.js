class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        let maxLen = 0,
            maxFreq = 0,
            l = 0,
            count = new Map(),
            n = s.length;

        for (let r = 0; r < n; r++) {
            let char = s[r];
            let nextFreq = (count.get(char) || 0) + 1;
            count.set(char, nextFreq);
            maxFreq = Math.max(maxFreq, nextFreq);

            while (r - l + 1 - maxFreq > k) {
                count.set(s[l], count.get(s[l]) - 1);
                l++;
            }
            maxLen = Math.max(maxLen, r - l + 1);
        }
        return maxLen;
    }
}
