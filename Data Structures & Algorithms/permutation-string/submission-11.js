class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if (s1.length > s2.length) return false;
        let freq1 = new Array(26).fill(0),
            freq2 = new Array(26).fill(0),
            base = "a".charCodeAt(0);

        for (let i = 0; i < s1.length; i++) {
            freq1[s1.charCodeAt(i) - base]++;
            freq2[s2.charCodeAt(i) - base]++;
        }

        const isMatch = (a, b) => {
            for (let i = 0; i < 26; i++) {
                if (a[i] !== b[i]) {
                    return false;
                }
            }
            return true;
        };

        for (let r = s1.length; r < s2.length; r++) {
            if (isMatch(freq1, freq2)) return true;
            freq2[s2.charCodeAt(r - s1.length) - base]--;
            freq2[s2.charCodeAt(r) - base]++;
        }
        return isMatch(freq1, freq2);
    }
}
