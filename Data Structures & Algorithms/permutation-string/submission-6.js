class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if (s1.length > s2.length) return false;

        let count = new Map(),
            winFreq = new Map();

        for (let i = 0; i < s1.length; i++) {
            let c1 = s1[i];
            let c2 = s2[i];
            count.set(c1, (count.get(c1) || 0) + 1);
            winFreq.set(c2, (winFreq.get(c2) || 0) + 1);
        }

        const isMatch = () => {
            for (let [key, value] of count) {
                if (winFreq.get(key) !== value) {
                    return false;
                }
            }
            return true;
        };

        if (isMatch()) return true;

        let l = 0,
            r = s1.length - 1;

        while (r + 1 < s2.length) {
            let outgoing = s2[l];
            winFreq.set(outgoing, winFreq.get(outgoing) - 1);
            l++;
            r++;
            let incoming = s2[r];
            winFreq.set(incoming, (winFreq.get(incoming) || 0) + 1);
            if (isMatch()) {
                return true;
            }
        }
        return false;
    }
}
