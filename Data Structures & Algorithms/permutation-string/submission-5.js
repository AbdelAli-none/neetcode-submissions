class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if (s1.length > s2.length) return false;

        const frq1 = new Array(26).fill(0);
        const frq2 = new Array(26).fill(0);
        const base = "a".charCodeAt(0);

        const arraysEqual = (a, b) => {
            for (let j = 0; j < 26; j++) {
                if (a[j] !== b[j]) return false;
            }
            return true;
        };

        for (let i = 0; i < s1.length; i++) {
            frq1[s1.charCodeAt(i) - base]++;
            frq2[s2.charCodeAt(i) - base]++;
        }

        for (let i = s1.length; i < s2.length; i++) {
            if (arraysEqual(frq1, frq2)) return true;
            frq2[s2.charCodeAt(i - s1.length) - base]--;
            frq2[s2.charCodeAt(i) - base]++;
        }

        return arraysEqual(frq1, frq2);
    }
}
