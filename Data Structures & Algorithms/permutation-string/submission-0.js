class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if (s1.length > s2.length) return false;

        let l = 0,
            r = s1.length - 1,
            count = new Map();

        for (let char of s1) {
            count.set(char, (count.get(char) || 0) + 1);
        }

        while (r < s2.length) {
            let win = s2.slice(l, r + 1);
            let winFreq = new Map();

            for (let char of win) {
                winFreq.set(char, (winFreq.get(char) || 0) + 1);
            }
            let matchedChars = 0;
            for (let [key, value] of count) {
                if (winFreq.get(key) === value) {
                    matchedChars += value;
                }
            }

            if (matchedChars === s1.length) {
                return true;
            }

            l++;
            r++;
        }

        return false;
    }
}
