class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let l = 1;
        let r = Math.max(...piles);
        let res = r;

        while(l <= r) {
            let mid = Math.floor((l + r) / 2);
            let totalHours = 0;
            for(let num of piles) {
                totalHours += Math.ceil(num / mid);
            }
            if(totalHours <= h) {
                res = mid;
                r = mid - 1;
            } else {
                l = mid + 1;
            }
        }

        return res;
    }
}
