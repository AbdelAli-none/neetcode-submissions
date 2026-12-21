class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {
        if (t.length === 0 || t.length > s.length) return "";

        let need = new Map();
        for (const char of t) {
            need.set(char, (need.get(char) || 0) + 1);
        }

        const required = need.size;
        const window = new Map();
        let formed = 0;

        let l = 0;
        let bestLen = Infinity;
        let bestStart = 0;

        for (let r = 0; r < s.length; r++) {
            const char = s[r];

            window.set(char, (window.get(char) || 0) + 1);

            if (need.has(char) && window.get(char) === need.get(char)) {
                formed++;
            }

            while (formed === required) {
                const winLen = r - l + 1;
                if (winLen < bestLen) {
                    bestLen = winLen;
                    bestStart = l;
                }

                const leftChar = s[l];
                window.set(leftChar, window.get(leftChar) - 1);

                if (need.has(leftChar) && window.get(leftChar) < need.get(leftChar)) {
                    formed--;
                }

                l++;
            }
        }

        return bestLen === Infinity ? "" : s.slice(bestStart, bestStart + bestLen);
    }
}
