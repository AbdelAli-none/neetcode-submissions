class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let l = 1, r = Math.max(...piles);
        let res = r;
        while(l <= r) {
            let mid = l + Math.floor((r - l) / 2);
            let totalHours = 0;
            for(let num of piles) {
                totalHours += Math.ceil(num / mid);
            }
            if(totalHours <= h) {
                res = mid;
                r = mid - 1; // find slower rate
            } else {
                l = mid + 1; // faster because it's greater than h
            }
        }
        return res;
    }
}
